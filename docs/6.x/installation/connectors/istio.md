[attacks-in-ui-image]:              ../../images/admin-guides/test-attacks-quickstart.png
[custom-blocking-page-docs]:        ../../admin-en/configuration-guides/configure-block-page-and-code.md
[ptrav-attack-docs]:                ../../attacks-vulns-list.md#path-traversal
[multitenancy-overview]:            ../multi-tenant/overview.md
[applications-docs]:                ../../user-guides/settings/applications.md
[available-filtration-modes]:       ../../admin-en/configure-wallarm-mode.md#available-filtration-modes

[attacks-in-ui-image]:              ../../images/admin-guides/test-attacks-quickstart.png
[custom-blocking-page-docs]:        ../../admin-en/configuration-guides/configure-block-page-and-code.md
[ptrav-attack-docs]:                ../../attacks-vulns-list.md#path-traversal
[multitenancy-overview]:            ../multi-tenant/overview.md
[applications-docs]:                ../../user-guides/settings/applications.md
[available-filtration-modes]:       ../../admin-en/configure-wallarm-mode.md#available-filtration-modes
[helm-chart-native-node]:           ../native-node/helm-chart.md
[custom-blocking-page]:             ../../admin-en/configuration-guides/configure-block-page-and-code.md
[rate-limiting]:                    ../../user-guides/rules/rate-limiting.md
[multi-tenancy]:                    ../multi-tenant/overview.md

# Wallarm Filter for Istio Ingress

This guide describes how to secure your APIs managed by Istio using the Wallarm Connector for [Istio Ingress](https://istio.io/latest/docs/tasks/traffic-management/ingress/).

To use Wallarm with Istio, you need to **deploy a Wallarm Node** (either externally or within your cluster) and **apply a gRPC-based External Processing filter** (`ext_proc`) in Envoy to forward traffic to the Node for analysis.

!!! info "Sidecar support"
    This guide uses the Ingress Gateway as the main example, but the same approach also works for Istio sidecars. In both cases, you use Envoy's External Processing (`ext_proc`) filter. To apply the same `EnvoyFilter` patterns to sidecar proxies, target the appropriate context (e.g., `SIDECAR_INBOUND` or `SIDECAR_OUTBOUND`) instead of `GATEWAY` when configuring the filter. [See the full Sidecar example](#sidecar-filter-selected-domains-intra-cluster-external-traffic).

The Wallarm connector for Istio ingress supports both [synchronous](overview.md#how-it-works) and [asynchronous (out‑of‑band)](../oob/overview.md) traffic analysis:

=== "Synchronous traffic flow"
    ![Istio with synchronous traffic flow to the Wallarm Node](../../images/waf-installation/gateways/istio/traffic-flow-sync.png)
=== "Asynchronous traffic flow"
    ![Istio with asynchronous traffic flow to the Wallarm Node](../../images/waf-installation/gateways/istio/traffic-flow-async.png)

## Use cases

This connector is the optimal choice when you need protection for workloads managed by Istio and Envoy.

## Limitations

* Envoy must trust the SSL/TLS certificate of the Wallarm Node. Use a certificate issued by a public CA, or a private or self-signed certificate whose CA certificate you set in the `trusted_ca` parameter of the Wallarm cluster.
* [Custom blocking page and blocking code][custom-blocking-page] configurations are not yet supported.
    
    All [blocked](../../admin-en/configure-wallarm-mode.md) malicious traffic is returned with status code `403` and the default block page.
* [Rate limiting][rate-limiting] by Wallarm rules is not supported.
    
    Rate limiting cannot be enforced on the Wallarm side for this connector. If you need rate limiting, use the features built into your API gateway or cloud platform.

## Requirements

Before deploying the connector, make sure that:

* You have a Kubernetes cluster with Istio installed
* Envoy v1.30.0+ is used, or Envoy v1.31.0+ (Istio 1.23+) for asynchronous (out‑of‑band) analysis: Envoy [supports `observability_mode`](https://www.envoyproxy.io/docs/envoy/latest/version_history/v1.31/v1.31.0) starting from v1.31.0
* Applications are deployed and reachable through an Istio Gateway and VirtualService
* Access to the **Administrator** account in Wallarm Console for the [US Cloud](https://us1.my.wallarm.com/) or [EU Cloud](https://my.wallarm.com/)
* A Wallarm Native Node v0.13.0+ is used
* A trusted TLS certificate and private key are available for the domain used by the Node

## Deployment

### 1. Deploy a Wallarm Node

The Wallarm node is a core component of the Wallarm platform that you need to deploy. It inspects incoming traffic, detects malicious activities, and can be configured to mitigate threats.

Choose an artifact for a self-hosted node deployment and follow the instructions attached for the `envoy-external-filter` mode:

* [All-in-one installer](../native-node/all-in-one.md) for Linux infrastructures on bare metal or VMs
* [Docker image](../native-node/docker-image.md) for environments that use containerized deployments
* [AWS AMI](../native-node/aws-ami.md) for AWS infrastructures
* [Helm chart](../native-node/helm-chart.md) for infrastructures utilizing Kubernetes

### 2. Configure Istio (Envoy) to forward traffic to the Wallarm Node

Add the Wallarm filter to your Istio IngressGateway using the External Processing (`ext_proc`) filter.

You can either create a new `EnvoyFilter` in the `istio-system` namespace (**recommended**) or modify your existing one.

If you already have a gateway `EnvoyFilter`, merge the `HTTP_FILTER` and `CLUSTER` patches into it.

!!! warning "Use a unique name for the Wallarm filter"
    Name the Wallarm `ext_proc` filter `wallarm.ext_proc`, as in the examples below. Do not use the default name `envoy.filters.http.ext_proc`, and do not give the same name to any other filter.

!!! info "Sidecar usage"
    The examples below target the **Istio Ingress Gateway** (`context: GATEWAY`). The same filter and cluster configuration can be applied to **Istio sidecars** by using an `EnvoyFilter` with `context: SIDECAR_INBOUND` (and optionally `SIDECAR_OUTBOUND`). This ensures that traffic to and from workloads in the mesh is also sent to the Wallarm Node for analysis.

#### If your Wallarm Node is publicly reachable

=== "Synchronous analysis"
    ```yaml hl_lines="9 28-29 31 48-49 58"
    apiVersion: networking.istio.io/v1alpha3
    kind: EnvoyFilter
    metadata:
      name: wallarm-filter
      namespace: istio-system
    spec:
      workloadSelector:
        labels:
          istio: ingressgateway
      configPatches:
        - applyTo: HTTP_FILTER
          match:
            context: GATEWAY
            listener:
              filterChain:
                filter:
                  name: "envoy.filters.network.http_connection_manager"
          patch:
            operation: INSERT_BEFORE
            value:
              name: wallarm.ext_proc
              typed_config:
                "@type": type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
                grpc_service:
                  envoy_grpc:
                    cluster_name: wallarm_cluster
                processing_mode:
                  request_body_mode: STREAMED
                  response_body_mode: STREAMED
                request_attributes: ["request.id", "request.time", "source.address"]
                failure_mode_allow: <TRUE/FALSE>
        - applyTo: CLUSTER
          match:
            context: GATEWAY
          patch:
            operation: ADD
            value:
              name: wallarm_cluster
              connect_timeout: 30s
              type: STRICT_DNS
              load_assignment:
                cluster_name: wallarm_cluster
                endpoints:
                - lb_endpoints:
                  - endpoint:
                      address:
                        socket_address:
                          address: <WALLARM_NODE_FQDN>
                          port_value: 5080
              http2_protocol_options: {}
              transport_socket:
                name: envoy.transport_sockets.tls
                typed_config:
                  "@type": type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
                  common_tls_context:
                    validation_context:
                      match_subject_alt_names:
                        - exact: <WALLARM_NODE_FQDN>
                      trusted_ca:
                        filename: /etc/ssl/certs/ca-certificates.crt
    ```
=== "Asynchronous (out-of-band) analysis"
    ```yaml hl_lines="9 28-29 31-32 49-50 59"
    apiVersion: networking.istio.io/v1alpha3
    kind: EnvoyFilter
    metadata:
      name: wallarm-filter
      namespace: istio-system
    spec:
      workloadSelector:
        labels:
          istio: ingressgateway
      configPatches:
        - applyTo: HTTP_FILTER
          match:
            context: GATEWAY
            listener:
              filterChain:
                filter:
                  name: "envoy.filters.network.http_connection_manager"
          patch:
            operation: INSERT_BEFORE
            value:
              name: wallarm.ext_proc
              typed_config:
                "@type": type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
                grpc_service:
                  envoy_grpc:
                    cluster_name: wallarm_cluster
                processing_mode:
                  request_body_mode: STREAMED
                  response_body_mode: STREAMED
                request_attributes: ["request.id", "request.time", "source.address"]
                failure_mode_allow: <TRUE/FALSE>
                observability_mode: true # Enables asynchronous (out-of-band) analysis
        - applyTo: CLUSTER
          match:
            context: GATEWAY
          patch:
            operation: ADD
            value:
              name: wallarm_cluster
              connect_timeout: 30s
              type: STRICT_DNS
              load_assignment:
                cluster_name: wallarm_cluster
                endpoints:
                - lb_endpoints:
                  - endpoint:
                      address:
                        socket_address:
                          address: <WALLARM_NODE_FQDN>
                          port_value: 5080
              http2_protocol_options: {}
              transport_socket:
                name: envoy.transport_sockets.tls
                typed_config:
                  "@type": type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
                  common_tls_context:
                    validation_context:
                      match_subject_alt_names:
                        - exact: <WALLARM_NODE_FQDN>
                      trusted_ca:
                        filename: /etc/ssl/certs/ca-certificates.crt
    ```

* `workloadSelector` — limits the filter to the ingress gateway pods. Without it, an `EnvoyFilter` in the Istio root namespace (`istio-system` by default) [applies](https://istio.io/latest/docs/reference/config/networking/envoy-filter/) to every gateway in the mesh, egress and east-west gateways included.

    Set the labels of your ingress gateway pods, for example `istio: ingressgateway` for a gateway installed with `istioctl`, or `istio: ingress` for the `istio-ingress` gateway from the [Istio Helm installation guide](https://istio.io/latest/docs/setup/install/helm/). To view the labels, run `kubectl get pods -n <GATEWAY_NAMESPACE> --show-labels`.
* `request_body_mode: STREAMED` and `response_body_mode: STREAMED` — may cause Envoy to use chunked transfer encoding for the backend. Ensure that your backend supports chunked decoding; otherwise, requests may fail.
    
    Use `BUFFERED` or `BUFFERED_PARTIAL`, or ensure backend compatibility with chunked encoding if needed.
* `failure_mode_allow` — defines the behavior if the Wallarm Node is unreachable:

    * `true`: fail-open (traffic continues without analysis)
    * `false`: fail-closed (traffic rejected with `500`)
* `<WALLARM_NODE_FQDN>` — your Wallarm Node FQDN, without protocol or trailing slash.
* `port_value: 5080` — change if the Wallarm Node listens on another port. A Node deployed with the [Helm chart][helm-chart-native-node] listens on port `5000` by default ([`processing.service.port`](../native-node/helm-chart-conf.md#processingserviceport)).
* The `connect_timeout` parameter defines how long Envoy waits to establish a connection with the Wallarm Node before considering it failed.
    
    The example value of `30s` works for most environments. However, under heavy load or network congestion, a long timeout may delay fail-open behavior and cause traffic to stall. In such cases, consider reducing the timeout — for example, to `10s` (the Istio default for TCP connections).

Apply the configuration:

```
kubectl apply -f <ENVOYFILTER_FILE_NAME>.yaml
```

#### If your Wallarm Node is internal (`ClusterIP`)

!!! info "Several Node instances"
    With a `ClusterIP` service, Envoy sees all Node instances as one endpoint, so instances added during scaling may receive little or no traffic. If you run several instances or use autoscaling, see [Load balancing across Node instances](#load-balancing-across-node-instances).

=== "Synchronous analysis"
    ```yaml hl_lines="11 26 31-32 52-53 62"
    apiVersion: v1
    items:
    - apiVersion: networking.istio.io/v1alpha3
      kind: EnvoyFilter
      metadata:
        name: wallarm-filter
        namespace: istio-system
      spec:
        workloadSelector:
          labels:
            istio: ingressgateway
        configPatches:
        - applyTo: HTTP_FILTER
          match:
            context: GATEWAY
            listener:
              filterChain:
                filter:
                  name: envoy.filters.network.http_connection_manager
          patch:
            operation: INSERT_BEFORE
            value:
              name: wallarm.ext_proc
              typed_config:
                '@type': type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
                failure_mode_allow: <TRUE/FALSE>
                grpc_service:
                  envoy_grpc:
                    cluster_name: wallarm_cluster
                processing_mode:
                  request_body_mode: STREAMED
                  response_body_mode: STREAMED
                request_attributes:
                - request.id
                - request.time
                - source.address
        - applyTo: CLUSTER
          match:
            context: GATEWAY
          patch:
            operation: ADD
            value:
              connect_timeout: 30s
              http2_protocol_options: {}
              load_assignment:
                cluster_name: wallarm_cluster
                endpoints:
                - lb_endpoints:
                  - endpoint:
                      address:
                        socket_address:
                          address: <HOST.DOMAIN.COM>
                          port_value: 5000
              name: wallarm_cluster
              transport_socket:
                name: envoy.transport_sockets.tls
                typed_config:
                  '@type': type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
                  common_tls_context:
                    validation_context:
                      match_subject_alt_names:
                      - exact: <HOST.DOMAIN.COM>
                      trusted_ca:
                        filename: /etc/ssl/certs/ca-certificates.crt
              type: STRICT_DNS
    ```
=== "Asynchronous (out-of-band) analysis"
    ```yaml hl_lines="11 26-27 32-33 53-54 63"
    apiVersion: v1
    items:
    - apiVersion: networking.istio.io/v1alpha3
      kind: EnvoyFilter
      metadata:
        name: wallarm-filter
        namespace: istio-system
      spec:
        workloadSelector:
          labels:
            istio: ingressgateway
        configPatches:
        - applyTo: HTTP_FILTER
          match:
            context: GATEWAY
            listener:
              filterChain:
                filter:
                  name: envoy.filters.network.http_connection_manager
          patch:
            operation: INSERT_BEFORE
            value:
              name: wallarm.ext_proc
              typed_config:
                '@type': type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
                failure_mode_allow: <TRUE/FALSE>
                observability_mode: true # Enables asynchronous (out-of-band) analysis
                grpc_service:
                  envoy_grpc:
                    cluster_name: wallarm_cluster
                processing_mode:
                  request_body_mode: STREAMED
                  response_body_mode: STREAMED
                request_attributes:
                - request.id
                - request.time
                - source.address
        - applyTo: CLUSTER
          match:
            context: GATEWAY
          patch:
            operation: ADD
            value:
              connect_timeout: 30s
              http2_protocol_options: {}
              load_assignment:
                cluster_name: wallarm_cluster
                endpoints:
                - lb_endpoints:
                  - endpoint:
                      address:
                        socket_address:
                          address: <HOST.DOMAIN.COM>
                          port_value: 5000
              name: wallarm_cluster
              transport_socket:
                name: envoy.transport_sockets.tls
                typed_config:
                  '@type': type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
                  common_tls_context:
                    validation_context:
                      match_subject_alt_names:
                      - exact: <HOST.DOMAIN.COM>
                      trusted_ca:
                        filename: /etc/ssl/certs/ca-certificates.crt
              type: STRICT_DNS
    ```

* `workloadSelector` — limits the filter to the ingress gateway pods. Without it, an `EnvoyFilter` in the Istio root namespace (`istio-system` by default) [applies](https://istio.io/latest/docs/reference/config/networking/envoy-filter/) to every gateway in the mesh, egress and east-west gateways included.

    Set the labels of your ingress gateway pods, for example `istio: ingressgateway` for a gateway installed with `istioctl`, or `istio: ingress` for the `istio-ingress` gateway from the [Istio Helm installation guide](https://istio.io/latest/docs/setup/install/helm/). To view the labels, run `kubectl get pods -n <GATEWAY_NAMESPACE> --show-labels`.
* `failure_mode_allow` — defines the behavior if the Wallarm Node is unreachable:

    * `true`: fail-open (traffic continues without analysis)
    * `false`: fail-closed (traffic rejected with `500`)
* `request_body_mode: STREAMED` and `response_body_mode: STREAMED` — may cause Envoy to use chunked transfer encoding for the backend. Ensure that your backend supports chunked decoding; otherwise, requests may fail.
    
    Use `BUFFERED` or `BUFFERED_PARTIAL`, or ensure backend compatibility with chunked encoding if needed.
* `<HOST.DOMAIN.COM>` — the fully qualified domain name (FQDN) of your Wallarm Node, without protocol or trailing slash.
    
    This must be the same domain for which the SSL/TLS certificate was issued and which resolves internally to the Node’s service (e.g., through a CoreDNS rewrite).

    If the Helm chart issues the Node certificate (the `certManager` or `certgen` option), the certificate covers only the in-cluster names of the Node service, such as `native-processing.<NAMESPACE>.svc`. In this case, use this name as `<HOST.DOMAIN.COM>`. It needs no DNS rewrite.
* `port_value: 5000` — the default port of the Node service that the [Helm chart][helm-chart-native-node] creates ([`processing.service.port`](../native-node/helm-chart-conf.md#processingserviceport)). Change it if you set another port.
* `trusted_ca` — the CA certificates that Envoy uses to verify the Node certificate. `/etc/ssl/certs/ca-certificates.crt` contains public CAs only.

    If a private CA signs the Node certificate, for example the CA that the Helm chart creates, mount the CA certificate into the gateway pods and set `filename` to its path. For a gateway installed with Helm, use the `volumes` and `volumeMounts` values of the Istio gateway chart. For gateway installation options, see the Istio documentation on [installing gateways](https://istio.io/latest/docs/setup/additional-setup/gateway/).
* The `connect_timeout` parameter defines how long Envoy waits to establish a connection with the Wallarm Node before considering it failed.
    
    The example value of `30s` works for most environments. However, under heavy load or network congestion, a long timeout may delay fail-open behavior and cause traffic to stall. In such cases, consider reducing the timeout — for example, to `10s` (the Istio default for TCP connections).

Apply the configuration:

```
kubectl apply -f <ENVOYFILTER_FILE_NAME>.yaml
```

### 3. Optional: AWS kOps proxy protocol support

For AWS kOps clusters, enable proper `X-Forwarded-For` propagation:

```
kubectl patch svc istio-ingressgateway -n istio-system \
  --type=merge \
  -p '{"metadata":{"annotations":{"service.beta.kubernetes.io/aws-load-balancer-proxy-protocol":"*"}}}'

kubectl edit configmap -n istio-system istio
```

Then add:

```yaml
data:
  mesh: |-
    defaultConfig:
      gatewayTopology:
        proxyProtocol: {}
```

## Testing

To test the functionality of the deployed filter, follow these steps:

1. Send the request with the test [Path Traversal][ptrav-attack-docs] attack:

    ```
    curl https://<YOUR_APP_DOMAIN>/etc/passwd
    ```
1. Open Wallarm Console → **Attacks** section in the [US Cloud](https://us1.my.wallarm.com/attacks) or [EU Cloud](https://my.wallarm.com/attacks) and make sure the attack is displayed in the list.

    ![Attacks in the interface][attacks-in-ui-image]

    If the Wallarm node mode is set to [blocking](../../admin-en/configure-wallarm-mode.md) and the connector analyzes traffic synchronously, the request will also be blocked.

## Advanced configuration options

In addition to the basic `EnvoyFilter` examples described above (which apply Wallarm filtering to all Istio Ingress Gateway traffic), you can use the following alternative configurations to handle more specific use cases:

* Limit Wallarm inspection to selected domains or namespaces
* Mirror intra-cluster traffic in addition to external ingress traffic
* Exclude certain routes or services from inspection
* Apply Wallarm filtering at the [sidecar (per-pod) level](#sidecar-filter-selected-domains-intra-cluster-external-traffic) by using `context: SIDECAR_INBOUND`/`SIDECAR_OUTBOUND` in the `EnvoyFilter` match, instead of only at the Ingress Gateway.

### Filter only selected domains (external traffic only)

If you prefer to manage a single `EnvoyFilter` in the `istio-system` namespace and prevent other namespaces from disabling inspection, use this configuration.

It mirrors only specific domains defined by their SNI values:

```yaml
apiVersion: networking.istio.io/v1alpha3
kind: EnvoyFilter
metadata:
  annotations:
  name: wallarm-filter
  namespace: istio-system
spec:
  configPatches:
######
## COPY AND PASTE THIS SECTION FOR EVERY DOMAIN YOU WANT TO INSPECT
## MODIFY ONLY THE match.listener.filterChain.sni VALUE
######
  - applyTo: HTTP_FILTER
    match:
      context: GATEWAY
      listener:
        filterChain:
          sni: <APP_DOMAIN>
          filter:
            name: envoy.filters.network.http_connection_manager
    patch:
      operation: INSERT_BEFORE
      value:
        name: wallarm.ext_proc
        typed_config:
          '@type': type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
          failure_mode_allow: false
          grpc_service:
            envoy_grpc:
              cluster_name: wallarm_cluster
          processing_mode:
            request_body_mode: STREAMED
            response_body_mode: STREAMED
          request_attributes:
          - request.id
          - request.time
          - source.address
########
## END COPY/PASTE SECTION
########

########
## PASTE ANY OTHER DOMAINS TO INSPECT HERE BEFORE THE CLUSTER CONFIG
########

  - applyTo: CLUSTER
    match:
      context: GATEWAY
    patch:
      operation: ADD
      value:
        connect_timeout: 30s
        http2_protocol_options: {}
        load_assignment:
          cluster_name: wallarm_cluster
          endpoints:
          - lb_endpoints:
            - endpoint:
                address:
                  socket_address:
                    address: <WALLARM_NODE_FQDN>
                    port_value: <PORT>
        name: wallarm_cluster
        transport_socket:
          name: envoy.transport_sockets.tls
          typed_config:
            '@type': type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
            common_tls_context:
              validation_context:
                match_subject_alt_names:
                - exact: <WALLARM_NODE_FQDN>
                trusted_ca:
                  filename: /etc/ssl/certs/ca-certificates.crt
        type: STRICT_DNS
```

### Sidecar: filter selected domains (intra-cluster + external traffic)

You can also deploy an `EnvoyFilter` inside each application namespace to inspect not only ingress but also service-to-service (sidecar) traffic.

This setup supports Istio's internal mTLS and client-side mTLS:

```yaml hl_lines="13 37"
# NOTE THE spec.configPatches.applyTo.match.context ARE FOR SIDECAR NOT GATEWAY
# IF YOU ALSO WANT TO INSPECT OUTBOUND REQUESTS THE APP MAKES, ADD ANOTHER
# "- applyTo: HTTP_FILTER" WITH "context: SIDECAR_OUTBOUND"

apiVersion: networking.istio.io/v1alpha3
kind: EnvoyFilter
metadata:
  name: wallarm-filter
spec:
  configPatches:
  - applyTo: HTTP_FILTER
    match:
      context: SIDECAR_INBOUND
      listener:
        filterChain:
          filter:
            name: envoy.filters.network.http_connection_manager
    patch:
      operation: INSERT_BEFORE
      value:
        name: wallarm.ext_proc
        typed_config:
          '@type': type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
          failure_mode_allow: false
          grpc_service:
            envoy_grpc:
              cluster_name: wallarm_cluster
          processing_mode:
            request_body_mode: STREAMED
            response_body_mode: STREAMED
          request_attributes:
          - request.id
          - request.time
          - source.address
  - applyTo: CLUSTER
    match:
      context: SIDECAR_OUTBOUND
    patch:
      operation: ADD
      value:
        connect_timeout: 30s
        http2_protocol_options: {}
        load_assignment:
          cluster_name: wallarm_cluster
          endpoints:
          - lb_endpoints:
            - endpoint:
                address:
                  socket_address:
                    address: <WALLARM_NODE_FQDN>
                    port_value: <PORT>
        name: wallarm_cluster
        transport_socket:
          name: envoy.transport_sockets.tls
          typed_config:
            '@type': type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
            common_tls_context:
              validation_context:
                match_subject_alt_names:
                - exact: <WALLARM_NODE_FQDN>
                trusted_ca:
                  filename: /etc/ssl/certs/ca-certificates.crt
        type: STRICT_DNS
```

### Excluding specific domains or routes

If you have a complex routing setup and experience duplicated or unwanted mirrored traffic, you can exclude selected routes from inspection.

This method uses `ExtProcPerRoute` configuration and is based on the `route.name` label in your `VirtualService` objects:

1. Make sure that each `VirtualService` has a `spec.http[0].name` field specified — this name will be referenced when configuring exclusions:

    ```yaml
    apiVersion: networking.istio.io/v1
    kind: VirtualService
    metadata:
      name: httpbin-vs
      namespace: httpbin
    spec:
      gateways:
      - <GATEWAY>
      hosts:
      - <HOST>
      http:
      - match:
        - uri:
            prefix: /
        name: <ROUTE_NAME> ## <---- ENSURE NAME IS DEFINED FOR ALL VS OBJECTS
        route:
        - destination:
            host: httpbin
            port:
              number: 80
    ```
1. Deploy a single `EnvoyFilter` in the `istio-system` namespace to mirror all ingress traffic and exclude selected routes based on their names.

    In the following example, all traffic is mirrored except for `httpbin2` and `httpbin4`, which are explicitly excluded. The keys under `typed_per_filter_config` must match the name of the Wallarm filter, `wallarm.ext_proc`:

    ```yaml
    apiVersion: networking.istio.io/v1alpha3
    kind: EnvoyFilter
    metadata:
      name: wallarm-route
      namespace: istio-system
    spec:
      workloadSelector:
        labels:
          istio: ingressgateway
      configPatches:

      # === 1. Apply the Wallarm ext_proc filter to all inbound traffic ===
      - applyTo: HTTP_FILTER
        match:
          context: GATEWAY
          listener:
            filterChain:
              filter:
                name: envoy.filters.network.http_connection_manager
        patch:
          operation: INSERT_BEFORE
          value:
            name: wallarm.ext_proc
            typed_config:
              '@type': type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
              failure_mode_allow: false
              grpc_service:
                envoy_grpc:
                  cluster_name: wallarm_cluster
              processing_mode:
                request_body_mode: STREAMED
                response_body_mode: STREAMED
              request_attributes:
              - request.id
              - request.time
              - source.address

      # === 2. Define the Wallarm Node cluster for traffic mirroring ===
      - applyTo: CLUSTER
        match:
          context: GATEWAY
        patch:
          operation: ADD
          value:
            name: wallarm_cluster
            connect_timeout: 30s
            type: STRICT_DNS
            load_assignment:
              cluster_name: wallarm_cluster
              endpoints:
              - lb_endpoints:
                - endpoint:
                    address:
                      socket_address:
                        address: <WALLARM_NODE_FQDN>
                        port_value: <PORT>
            http2_protocol_options: {}
            transport_socket:
              name: envoy.transport_sockets.tls
              typed_config:
                '@type': type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
                common_tls_context:
                  validation_context:
                    match_subject_alt_names:
                    - exact: <WALLARM_NODE_FQDN>
                    trusted_ca:
                      filename: /etc/ssl/certs/ca-certificates.crt

      # === 3. Exclude specific routes from mirroring ===
      # Example: Exclude httpbin2
      - applyTo: HTTP_ROUTE
        match:
          context: GATEWAY
          routeConfiguration:
            vhost:
              name: httpbin2.example.com:443
              route:
                name: httpbin2-route
        patch:
          operation: MERGE
          value:
            typed_per_filter_config:
              wallarm.ext_proc:
                '@type': type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExtProcPerRoute
                disabled: true

      # Example: Exclude httpbin4
      - applyTo: HTTP_ROUTE
        match:
          context: GATEWAY
          routeConfiguration:
            vhost:
              name: httpbin4.example.com:443
              route:
                name: httpbin4-route
        patch:
          operation: MERGE
          value:
            typed_per_filter_config:
              wallarm.ext_proc:
                '@type': type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExtProcPerRoute
                disabled: true
    ```

## Manual setup (standalone Envoy)

If you are running Envoy outside Istio, insert the filter and cluster directly in your `envoy.yaml`:

1. In your `envoy.yaml` → `http_filters` section, configure the external processing filter for sending requests and responses to the external Wallarm Node for analysis:

    ```yaml
    ...

    http_filters:
    - name: wallarm.ext_proc
      typed_config:
        "@type": type.googleapis.com/envoy.extensions.filters.http.ext_proc.v3.ExternalProcessor
        grpc_service:
          envoy_grpc:
            cluster_name: wallarm_cluster
        processing_mode:
          request_body_mode: STREAMED
          response_body_mode: STREAMED
        request_attributes: ["request.id", "request.time", "source.address"]
    ```
1. In your `envoy.yaml` → `clusters` section, configure the Wallarm cluster used to forward data to the Wallarm Node:

    ```yaml
    clusters:
    - ...
    - name: wallarm_cluster
      connect_timeout: 30s
      type: STRICT_DNS
      load_assignment:
        cluster_name: wallarm_cluster
        endpoints: # Wallarm Node endpoint
        - lb_endpoints:
          - endpoint:
              address:
                socket_address:
                  address: <WALLARM_NODE_FQDN>
                  port_value: 5080
      http2_protocol_options: {} # must be set for enabling http2
      transport_socket:
        name: envoy.transport_sockets.tls
        typed_config:
          "@type": type.googleapis.com/envoy.extensions.transport_sockets.tls.v3.UpstreamTlsContext
          common_tls_context:
            validation_context:
              trusted_ca:
                filename: /path/to/node-ca.pem
    ```

## Scaling and tuning for high concurrency

Under heavy traffic — especially with a high number of concurrent HTTP/2 streams — the throughput between Envoy and the Wallarm Node can be limited by Envoy's default circuit breaker settings and by operating system limits on open files.

Symptoms of hitting these limits include the `wallarm_gonode_envoy_external_filter_grpc_streams_current` metric plateauing at a fixed value (around 1024 by default) while the following error counters keep rising:

```
wallarm_gonode_envoy_external_filter_errors_total{type="FailedToSendResponse"}
wallarm_gonode_http_inspector_errors_total{type="FlowIsMissing"}
```

### Envoy circuit breakers

By default, Envoy applies conservative [circuit breaker](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/circuit_breaking) thresholds to every upstream cluster, including the Wallarm cluster. The default cap of 1024 maximum concurrent connections to the upstream may throttle the number of parallel requests that can be sent to the Wallarm Node.

If the Node is expected to process a higher number of concurrent connections, raise the thresholds on the Wallarm cluster:

```yaml
clusters:
- name: wallarm_cluster
  circuit_breakers:
    thresholds:
    - priority: DEFAULT
      max_connections: 100000
      max_pending_requests: 100000
      max_requests: 100000
  # ... rest of the cluster configuration
```

Tune the values to match your expected peak load. The same `circuit_breakers` block applies when the cluster is defined inside an `EnvoyFilter` for Istio.

### Operating system file limits

Each TCP connection between Envoy and the Wallarm Node consumes a file descriptor (note that with HTTP/2 a single TCP connection can carry many multiplexed gRPC streams). On Linux, the default `nofile` (maximum number of open files) limit may be reached before the circuit breaker thresholds, causing new connections to be dropped.

Check the current limits on the Wallarm Node host (or container) and raise them if required:

```
ulimit -n
```

For containerized deployments, set `LimitNOFILE` in the systemd unit, or configure the appropriate pod/container resource limits in your orchestrator.

### Load balancing across Node instances

Envoy sends each request to the Wallarm Node as a separate gRPC stream and keeps the underlying HTTP/2 connections open. If the Node address in `wallarm_cluster` resolves to a single IP address, such as a `ClusterIP` service or a Layer 4 load balancer, Envoy treats all Node instances as one endpoint. The open connections stay on the same instances, so instances added during scaling may receive little or no traffic.

To view the endpoints that Envoy uses in Istio, run:

```
istioctl proxy-config endpoints <INGRESS_POD> -n istio-system --cluster wallarm_cluster
```

If the command returns one endpoint while several Node instances are running, use one of the options below.

#### Node in the same Kubernetes cluster

We recommend pointing `wallarm_cluster` to a headless service. With `type: STRICT_DNS`, Envoy then discovers the IP address of every ready Node pod and balances requests between the pods. Envoy detects new pods when it refreshes DNS, every 5 seconds by default.

The [Native Node Helm chart](../native-node/helm-chart.md) creates the `processing-discovery` headless service if `processing.replicaCount` is greater than 1 or `processing.autoscaling.enabled` is `true`. Set its address and the port of the Node pods, `18443`, in the cluster configuration:

```yaml
name: wallarm_cluster
type: STRICT_DNS
lb_policy: LEAST_REQUEST
load_assignment:
  cluster_name: wallarm_cluster
  endpoints:
  - lb_endpoints:
    - endpoint:
        address:
          socket_address:
            address: processing-discovery.<NODE_NAMESPACE>.svc.cluster.local
            port_value: 18443
# ... rest of the cluster configuration
```

The port of the `native-processing` service does not apply to the headless service. Do not change `match_subject_alt_names`: it must still match the domain in the Node certificate.

#### Node behind a load balancer or `ClusterIP` service

If Envoy cannot reach the Node pods directly, limit the lifetime of its connections to the Node. In the cluster configuration, replace `http2_protocol_options: {}` with the following block:

```yaml
typed_extension_protocol_options:
  envoy.extensions.upstreams.http.v3.HttpProtocolOptions:
    "@type": type.googleapis.com/envoy.extensions.upstreams.http.v3.HttpProtocolOptions
    common_http_protocol_options:
      max_connection_duration: 300s
    explicit_http_config:
      http2_protocol_options: {} # must be set for enabling http2
```

When a connection reaches `max_connection_duration`, Envoy completes the active requests on it and sends new requests over a new connection, which can reach another Node instance. Traffic spreads gradually and less evenly than with a headless service. Tune the value to how quickly new instances must start receiving traffic.

### Behavior under saturation

When the Node cannot accept more traffic, Envoy's handling of the request depends on the [`failure_mode_allow`](#manual-setup-standalone-envoy) setting of the `ext_proc` filter:

* `failure_mode_allow: true` (used in the examples in this guide) — traffic passes through to the upstream service without Wallarm analysis.
* `failure_mode_allow: false` — Envoy rejects the request.

## Upgrading the filter

To upgrade the filter:

1. If your `EnvoyFilter` names the Wallarm filter `envoy.filters.http.ext_proc`, as earlier versions of this guide did, rename it to `wallarm.ext_proc` (see [step 2](#2-configure-istio-envoy-to-forward-traffic-to-the-wallarm-node)). Also rename the `typed_per_filter_config` keys that refer to the Wallarm filter, for example in [route exclusions](#excluding-specific-domains-or-routes).
1. Re-apply your `EnvoyFilter` if schema changes are introduced or the filter was renamed:

    ```
    kubectl apply -f <UPDATED_ENVOYFILTER_FILE_NAME>.yaml
    kubectl rollout restart deploy/<GATEWAY_DEPLOYMENT> -n <GATEWAY_NAMESPACE>
    ```

    `<GATEWAY_DEPLOYMENT>` and `<GATEWAY_NAMESPACE>` are the Deployment and namespace of your ingress gateway, for example `istio-ingressgateway` in `istio-system` for a gateway installed with `istioctl`, or `istio-ingress` in `istio-ingress` for a gateway installed with the [Istio Helm installation guide](https://istio.io/latest/docs/setup/install/helm/).
1. Verify the new configuration:

    ```
    istioctl proxy-config listeners -n <GATEWAY_NAMESPACE> <INGRESS_POD> -o json | grep wallarm.ext_proc
    ```

    If the command prints nothing, the Wallarm filter is not applied to this gateway.

Filter upgrades may require a Wallarm node upgrade, especially for major version updates. See the [Native Node changelog](../../updating-migrating/native-node/node-artifact-versions.md) for the self-hosted Node release notes. Regular node updates are recommended to avoid deprecation and simplify future upgrades.
