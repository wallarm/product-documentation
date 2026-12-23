[attacks-in-ui-image]:              ../../images/admin-guides/test-attacks-quickstart.png
[custom-blocking-page-docs]:        ../../admin-en/configuration-guides/configure-block-page-and-code.md
[ptrav-attack-docs]:                ../../attacks-vulns-list.md#path-traversal
[multitenancy-overview]:            ../multi-tenant/overview.md
[applications-docs]:                ../../user-guides/settings/applications.md
[available-filtration-modes]:       ../../admin-en/configure-wallarm-mode.md#available-filtration-modes

# Wallarm Connector for Kong Ingress Controller

To secure APIs managed by [Kong Ingress Controller](https://docs.konghq.com/kubernetes-ingress-controller/latest/), Wallarm provides a connector that integrates seamlessly into your Kubernetes environment. By deploying the Wallarm filtering node and connecting it to Kong via a custom Lua plugin, incoming traffic is analyzed in real-time, allowing Wallarm to mitigate malicious requests before they reach your services.

The Wallarm connector for Kong Ingress Controller supports only [synchronous](overview.md#how-it-works) mode:

![Kong with Wallarm plugin](../../images/waf-installation/gateways/kong/traffic-flow-inline.png)

## Use cases

This solution is recommended for securing APIs managed by the Kong Ingress Controller running the Kong API Gateway.

## Limitations

This setup allows fine-tuning Wallarm only via the Wallarm Console UI. Some Wallarm features that require file-based configuration are not supported in this implementation, such as:

* [Application configuration][applications-docs]
* [Custom blocking page and code setup][custom-blocking-page-docs]

## Requirements

To proceed with the deployment, ensure that the following requirements are met:

* Kong Ingress Controller deployed and managing your API traffic in Kubernetes cluster
* Kong Ingress Controller version 3.4-3.9
* [Helm v3](https://helm.sh/) package manager
* Access to `https://us1.api.wallarm.com` (US Wallarm Cloud) or `https://api.wallarm.com` (EU Wallarm Cloud)
* Access to `https://charts.wallarm.com` to add the Wallarm Helm chart
* Access to the Wallarm repositories on Docker Hub `https://hub.docker.com/r/wallarm`
* Access to the IP addresses and their corresponding hostnames (if any) listed below. This is needed for downloading updates to attack detection rules, as well as retrieving precise IPs for your [allowlisted, denylisted, or graylisted](../../user-guides/ip-lists/overview.md) countries, regions, or data centers

    --8<-- "../include/wallarm-cloud-ips.md"
* **Administrator** access to Wallarm Console for [US Cloud](https://us1.my.wallarm.com/) or [EU Cloud](https://my.wallarm.com/)
* A **trusted** SSL/TLS certificate is required for the Node instance domain. Self-signed certificates are not yet supported.

## Deployment

To secure APIs managed by Kong Ingress Controller, follow these steps:

1. Deploy the Wallarm filtering node service in your Kubernetes cluster.
1. Deploy the Wallarm Lua plugin from the Wallarm public storage to route incoming traffic from the Kong Ingress Controller to the Wallarm filtering node for analysis.

### 1. Deploy a Wallarm Native Node

To deploy the Wallarm node as a separate service in your Kubernetes cluster, follow the [instructions](../native-node/helm-chart.md).

### 2. Obtain and deploy the Wallarm Lua plugin

1. Create a ConfigMap with the plugin code. The `wallarm-kong-lua.yaml` file with the latest plugin version is published in the Wallarm public storage:

    ```
    kubectl apply -n <KONG_NS> \
      -f https://storage.googleapis.com/meganode_storage/connector/Kong/latest/wallarm-kong-lua.yaml
    ```

    `<KONG_NS>` is the namespace where your Kong Ingress Controller is deployed.
1. Update your `values.yaml` file for Kong Ingress Controller to load the Wallarm Lua plugin:

    ```yaml
    gateway:
      plugins:
        configMaps:
        - name: kong-lua
          pluginName: kong-lua
    ```
1. Update Kong Ingress Controller:

    ```
    helm upgrade --install <KONG_RELEASE_NAME> kong/ingress -n <KONG_NS> --values values.yaml
    ```
1. Activate the Wallarm Lua plugin by creating a `KongClusterPlugin` resource and specifying the Wallarm node service address:

    ```yaml
    echo '
    apiVersion: configuration.konghq.com/v1
    kind: KongClusterPlugin
    metadata:
      name: kong-lua
      annotations:
        kubernetes.io/ingress.class: kong
    config:
      wallarm_node_address: "http://native-processing.wallarm-node.svc.cluster.local:5000"
    plugin: kong-lua
    ' | kubectl apply -f -
    ```

    `wallarm-node` is the namespace where the Wallarm node service is deployed.
1. Add the following annotations to your Ingress or Gateway API route to enable the plugin for selected services:

    ```
    konghq.com/plugins: kong-lua
    kubernetes.io/ingress.class: kong
    ```

## Configuration options

In the `config` section of the `KongClusterPlugin` resource, you can customize the following optional parameters:

| Parameter | Description | Default |
| --------- | ----------- | ------- |
| `timeout_ms` | The maximum time (in milliseconds) the plugin waits for a response from the Wallarm Node. If the timeout is exceeded, the request is forwarded without Wallarm decision and the error is logged. | `1000` |
| `inspect_response` (connector 1.1.0 and Node 0.22.0) | Enables inspection of application responses by the Wallarm Node. When enabled, the connector sends response metadata (such as HTTP status code and headers) to Wallarm and correlates the response with the corresponding request. This allows Wallarm to analyze response-side behavior and detect attacks that can only be identified after the backend response is generated. | `true` (enabled) |
| `inspect_response_body` (connector 1.1.0 and Node 0.22.0) | Enables sending the response body to the Wallarm node for inspection. Requires `inspect_response` to be enabled. When enabled, Wallarm receives and analyzes the full response payload in addition to response metadata. This provides deeper analysis capabilities, such as detecting reflected attacks, sensitive data exposure, and application logic issues. When disabled, only response metadata is sent. | `true` (enabled) |

## Testing

To test the functionality of the deployed connector, follow these steps:

1. Verify that the Wallarm pods are up and running:

    ```
    kubectl -n wallarm-node get pods
    ```

    `wallarm-node` is the namespace where the Wallarm node service is deployed.

    Each pod status should be **STATUS: Running** or **READY: N/N**. For example:

    ```
    NAME                                READY   STATUS    RESTARTS   AGE
    native-aggregation-5fb5d5444b-6c8n8   3/3     Running   0          51m
    native-processing-7c487bbdc6-4j6mz    3/3     Running   0          51m
    ```
1. Retrieve the Kong Gateway IP (which is usually configured as a `LoadBalancer` service):

    ```
    export PROXY_IP=$(kubectl get svc --namespace <KONG_NS> <KONG_RELEASE_NAME>-gateway-proxy -o jsonpath='{.status.loadBalancer.ingress[0].ip}')
    ```
1. Send the request with the test [Path Traversal][ptrav-attack-docs] attack to the balancer:

    ```
    curl -H "Host: kong-lua-test.wallarm" $PROXY_IP/etc/passwd
    ```

    Since the node operates in the [monitoring mode][available-filtration-modes] by default, the Wallarm node will not block the attack but will register it.
1. Open Wallarm Console → **Attacks** section in the [US Cloud](https://us1.my.wallarm.com/attacks) or [EU Cloud](https://my.wallarm.com/attacks) and make sure the attack is displayed in the list.

    ![Attacks in the interface][attacks-in-ui-image]

## Upgrading the Wallarm Lua plugin

To upgrade the deployed Wallarm Lua plugin to a [newer version](code-bundle-inventory.md#kong-ingress-controller):

1. Update the ConfigMap with the latest plugin code from the Wallarm public storage:

    ```
    kubectl apply -n <KONG_NS> \
      -f https://storage.googleapis.com/meganode_storage/connector/Kong/latest/wallarm-kong-lua.yaml
    ```

    `<KONG_NS>` is the namespace where your Kong Ingress Controller is deployed.
1. Restart the Kong gateway so that it loads the updated plugin code:

    ```
    kubectl rollout restart deployment/<KONG_RELEASE_NAME>-gateway -n <KONG_NS>
    ```

Plugin upgrades may require a Wallarm node upgrade, especially for major version updates. See the [Wallarm Native Node changelog](../../updating-migrating/native-node/node-artifact-versions.md) for release updates and upgrade instructions. Regular node updates are recommended to avoid deprecation and simplify future upgrades.
