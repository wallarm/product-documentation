[new-ic]:                                 https://github.com/nginx/kubernetes-ingress
[IC-config-options]:                      ../admin-en/configure-kubernetes-en.md
[IC-existingsecret]:                      ../admin-en/configure-kubernetes-en.md#configwallarmapiexistingsecretenabled
[applications]:                           ../user-guides/settings/applications.md
[ptrav-attack]:                           ../attacks-vulns-list.md#path-traversal
[ip-lists-docs]:                          ../user-guides/ip-lists/overview.md
[best-practices-for-high-availability]:   ../admin-en/configuration-guides/wallarm-ingress-controller/best-practices/high-availability-considerations.md
[best-practices-for-ingress-monitoring]:  ../admin-en/nginx-node-metrics.md
[deployment-platform-docs]:               ../installation/supported-deployment-options.md
[chaining-doc]:                           ../admin-en/chaining-wallarm-and-other-ingress-controllers.md
[node-token-types]:                       ../user-guides/nodes/nodes.md#api-and-node-tokens-for-node-creation
[nginx-ing-image]:                        ../images/waf-installation/kubernetes/nginx-ingress-controller.png
[nginx-ing-create-node-img]:              ../images/user-guides/nodes/create-wallarm-node-name-specified.png
[attacks-in-ui-image]:                    ../images/admin-guides/test-attacks-quickstart.png
[migration-doc]:                          ../updating-migrating/ingress-controller.md


# Deploying F5 NGINX Ingress Controller with Integrated Wallarm Services

These instructions provide you with the steps to deploy the Wallarm NGINX-based Ingress controller to your K8s cluster. The solution is deployed from the Wallarm Helm chart.

The solution is based on the [F5 NGINX Ingress Controller][new-ic] with integrated Wallarm services. It uses the NGINX Ingress Controller image version 5.5.4. The Wallarm controller image is built on NGINX mainline 1.31.x and uses Alpine Linux 3.24 as the base image.

!!! info "Migrating from Community-based solution"
    If you currently have the Wallarm NGINX Ingress Controller based on the Community NGINX Ingress Controller, refer to the [migration guide][migration-doc] for instructions on migrating to this F5-based solution.

## Traffic flow

Traffic flow with Wallarm Ingress Controller:

![Solution architecture][nginx-ing-image]

## Use cases

Among all supported [Wallarm deployment options][deployment-platform-docs], this solution is the recommended one for the following **use cases**:

* There is no Ingress controller and security layer routing traffic to Ingress resources compatible with [F5 NGINX Ingress Controller][new-ic]
* You are currently using F5 NGINX Ingress Controller and are in search of a security solution that offers both the standard controller functionality and enhanced security features. In this case, you can switch to the Wallarm-NGINX Ingress Controller detailed in these instructions. Migrate your existing configuration to a new deployment to complete the replacement.

    For simultaneous use of both the existing Ingress controller and the Wallarm controller, refer to the [Ingress Controller chaining guide][chaining-doc] for configuration details.

* You are currently using the Community Ingress NGINX controller (with or without Wallarm) and want to ensure continued support and integrated security capabilities. Since the upstream Community Ingress NGINX project has been retired, we recommend migrating to the F5-based Wallarm Ingress Controller.

    See the [migration guide][migration-doc] for detailed instructions.

## Requirements

--8<-- "../include/waf/installation/requirements-nginx-ingress-controller-latest-7.x.md"

## Known restrictions

* Operation without the Postanalytics module is not supported. 
* Scaling down the Postanalytics module may result in a partial loss of attack data.

## Deployment

### Step 1: Generate a filtering node token

Generate a [Node API token][node-token-types]:

1. Open Wallarm Console → **Settings** → **API tokens** in the [US Cloud](https://us1.my.wallarm.com/settings/api-tokens) or [EU Cloud](https://my.wallarm.com/settings/api-tokens).
1. Find or create API token with the `Node deployment/Deployment` usage type.
1. Copy this token.

![Creation of a Wallarm node][nginx-ing-create-node-img]

### Step 2: Install the Wallarm Ingress Controller

1. Create a Kubernetes namespace to deploy the Helm chart with the Wallarm Ingress Controller:

    ```bash
    kubectl create namespace <KUBERNETES_NAMESPACE>
    ```

1. Add the [Wallarm chart repository](https://charts.wallarm.com/):
    
    ```
    helm repo add wallarm https://charts.wallarm.com
    helm repo update wallarm
    ```

1. Create the `values.yaml` file with the [Wallarm configuration][IC-config-options]. Example of the file with the minimum configuration is below.

    When using an API token, specify a node group name in the `nodeGroup` parameter. Your node will be assigned to this group, shown in Wallarm Console → **Configuration** → **Nodes**. The default group name is `defaultIngressGroup`.

    === "US Cloud"
        ```yaml
        config:
          wallarm:
            enabled: true
            api:
              host: "us1.api.wallarm.com"
              token: "<API_TOKEN>"
              # nodeGroup: defaultIngressGroup
        ```
    === "EU Cloud"
        ```yaml
        config:
          wallarm:
            enabled: true
            api:
              host: "api.wallarm.com" 
              token: "<API_TOKEN>"
              # nodeGroup: defaultIngressGroup
        ```
    
    `<API_TOKEN>` is the API token generated for Wallarm Node deployment.
   
    You can also store the Wallarm API token in [Kubernetes secrets][IC-existingsecret] and pull it to the Helm chart.

    The chart creates an IngressClass named `nginx` (the `controller.ingressClass.name` parameter). If your cluster already has an IngressClass with this name, for example, created by another Ingress controller, set a different name in `values.yaml`:

    ```yaml
    controller:
      ingressClass:
        name: <INGRESS_CLASS_NAME>
    ```

    !!! info "Deployment from your own registries"    
        You can overwrite elements of the `values.yaml` file to install the Wallarm Ingress Controller from the images stored [in your own registries](#deployment-from-your-own-registries).

1. Install the Wallarm packages:

    ```bash
    helm install --version 7.2.0 <RELEASE_NAME> wallarm/wallarm-ingress -n <KUBERNETES_NAMESPACE> -f <PATH_TO_VALUES>
    ```

    * `<RELEASE_NAME>` is the name for the Helm release of the Ingress controller chart
    * `<KUBERNETES_NAMESPACE>` is the Kubernetes namespace you have created for the Helm chart with the Wallarm Ingress Controller
    * `<PATH_TO_VALUES>` is the path to the `values.yaml` file

### Step 3: Enable traffic analysis for your Ingress

The Wallarm Ingress Controller serves only the Ingress resources of its IngressClass. Assign your Ingress to this class and enable traffic analysis for it:

```bash
kubectl patch ingress <YOUR_INGRESS_NAME> -n <YOUR_INGRESS_NAMESPACE> --type merge -p '{"spec":{"ingressClassName":"<INGRESS_CLASS_NAME>"}}'
kubectl annotate ingress <YOUR_INGRESS_NAME> -n <YOUR_INGRESS_NAMESPACE> nginx.org/wallarm-mode=monitoring
kubectl annotate ingress <YOUR_INGRESS_NAME> -n <YOUR_INGRESS_NAMESPACE> nginx.org/wallarm-application="<APPLICATION_ID>"
```
* `<YOUR_INGRESS_NAME>` is the name of your Ingress
* `<YOUR_INGRESS_NAMESPACE>` is the namespace of your Ingress
* `<INGRESS_CLASS_NAME>` is the IngressClass of the Wallarm Ingress Controller: `nginx` by default, or the value of `controller.ingressClass.name`. If your Ingress has the deprecated `kubernetes.io/ingress.class` annotation, it takes precedence over `spec.ingressClassName`: remove it or set it to the same class
* `<APPLICATION_ID>` is a positive number that is unique to each of [your applications or application groups][applications]. This will allow you to obtain separate statistics and to distinguish between attacks aimed at the corresponding applications

!!! info "Ingress served by another controller"
    After the class change, the Ingress is served only by the Wallarm Ingress Controller and is reachable through its Service. To move Ingress resources from a running Community Ingress NGINX controller without downtime, see the [migration guide][migration-doc].

### Step 4: Test the Wallarm Ingress Controller operation

1. Verify that the Wallarm Ingress Controller pods are running:

    ```bash
    kubectl get pods -n <KUBERNETES_NAMESPACE> -l app.kubernetes.io/name=wallarm-ingress
    ```

    The Wallarm pod status should be **STATUS: Running** and **READY: N/N**:

    ```
    NAME                                                                  READY   STATUS    RESTARTS   AGE
    <RELEASE_NAME>-wallarm-ingress-controller-<POD_SUFFIX>                2/2     Running   0          8m7s
    <RELEASE_NAME>-wallarm-ingress-wallarm-postanalytics-<POD_SUFFIX>     1/1     Running   0          8m7s
    ```

    If `<RELEASE_NAME>` already contains `wallarm-ingress`, the pod names start with `<RELEASE_NAME>` only, for example, `<RELEASE_NAME>-controller-<POD_SUFFIX>`.
2. Send the test [Path Traversal][ptrav-attack] attack to the Ingress Controller Service, using a host and path that your Ingress routes:

    ```bash
    curl -H "Host: <INGRESS_HOST>" http://<INGRESS_CONTROLLER_IP>/etc/passwd
    ```

    * `<INGRESS_HOST>` is a host from `spec.rules[].host` of your Ingress.
    * `<INGRESS_CONTROLLER_IP>` is the external address of the Wallarm Ingress Controller Service.

    If your Ingress has TLS configured, send the request over HTTPS so that the host is also passed in SNI: `curl --connect-to <INGRESS_HOST>:443:<INGRESS_CONTROLLER_IP>:443 https://<INGRESS_HOST>/etc/passwd`.

    In the `monitoring` mode set in Step 3, the request is not blocked, and the attack is displayed in Wallarm Console → **Attacks**. If the filtering node is working in the `block` mode, the code `403 Forbidden` is returned in the response to the request.

    ![Attacks in the interface][attacks-in-ui-image]

## ARM64 deployment

The F5 NGINX Ingress Controller supports ARM64 processors. Originally designed for x86 architectures, the controller requires updated Helm chart parameters for deployment on ARM64 nodes.

In ARM64 settings, Kubernetes nodes often carry an `arm64` label. To assist the Kubernetes scheduler in allocating the Wallarm workload to the appropriate node type, reference this label using `nodeSelector`, `tolerations`, or affinity rules in the Wallarm Helm chart configuration.

Below is the Wallarm Helm chart example for Google Kubernetes Engine (GKE), which uses the `kubernetes.io/arch: arm64` label for relevant nodes. This template is modifiable for compatibility with other cloud setups, respecting their ARM64 labeling conventions.

=== "nodeSelector"
    ```yaml
    # Set `nodeSelector` for both the controller and Postanalytics components:
    controller:
      nodeSelector:
        kubernetes.io/arch: arm64

    postanalytics:
      nodeSelector:
        kubernetes.io/arch: arm64
    ```
=== "tolerations"
    ```yaml
    # Set `tolerations` for both the controller and Postanalytics components:
    controller:
      tolerations:
        - key: kubernetes.io/arch
          operator: Equal
          value: arm64
          effect: NoSchedule

    postanalytics:
      tolerations:
        - key: kubernetes.io/arch
          operator: Equal
          value: arm64
          effect: NoSchedule
    ```

## Deployment from your own registries

If you cannot pull Docker images from the Wallarm public repository (e.g., due to company security policies restricting external resources), you can instead:

1. Clone these images to your private registry.
1. Install Wallarm NGINX-based Ingress controller using them.

The following Docker images are used by the Helm chart for NGINX-based Ingress Controller deployment:

* [wallarm/ingress-controller](https://hub.docker.com/r/wallarm/ingress-controller)
* [wallarm/node-helpers](https://hub.docker.com/r/wallarm/node-helpers)

To install Wallarm NGINX-based Ingress controller using images stored in your registry, overwrite the `values.yaml` file of Wallarm Ingress Controller Helm chart:

```yaml
config:
  images:
    controller:
      repository: <YOUR_REGISTRY>
      tag: <IMAGE_TAG>
      pullPolicy: IfNotPresent
    helper:
      repository: <YOUR_REGISTRY>
      tag: <IMAGE_TAG>
      pullPolicy: IfNotPresent
```

Then run installation using your modified `values.yaml`.

## Security Context Constraints (SCC) in OpenShift

When deploying the F5 NGINX Ingress Controller on OpenShift, it is necessary to define a custom Security Context Constraint (SCC) to suit the security requirements of the platform. The default constraints may be insufficient for the Wallarm solution, potentially leading to errors.

Below is the recommended custom SCC for the Wallarm NGINX Ingress Controller.

!!! warning "Important"
    Apply the SCC **before** deploying the controller.

1. Create the `wallarm-scc.yaml` file with the following SCC:

    ```yaml
    ---
    allowHostDirVolumePlugin: false
    allowHostIPC: false
    allowHostNetwork: false
    allowHostPID: false
    allowHostPorts: false
    allowPrivilegeEscalation: false
    allowPrivilegedContainer: false
    allowedCapabilities:
      - NET_BIND_SERVICE
    apiVersion: security.openshift.io/v1
    defaultAddCapabilities: null
    fsGroup:
      type: MustRunAs
    groups: []
    kind: SecurityContextConstraints
    metadata:
      name: wallarm-ingress-controller
      annotations:
        kubernetes.io/description: wallarm-ingress-controller provides features similar to restricted-v2 SCC but pins user id to 101 and is a little more restrictive for volumes
    priority: null
    readOnlyRootFilesystem: false
    requiredDropCapabilities:
      - ALL
    runAsUser:
      type: MustRunAs
      uid: 101
    seLinuxContext:
      type: MustRunAs
    seccompProfiles:
      - runtime/default
    supplementalGroups:
      type: RunAsAny
    users: []
    volumes:
      - configMap
      - secret
      - emptyDir
      - projected
    ```

1. Apply this policy to a cluster:

    ```
    kubectl apply -f wallarm-scc.yaml
    ```
1. Create a Kubernetes namespace where the NGINX Ingress controller will be deployed:

    ```bash
    kubectl create namespace <KUBERNETES_NAMESPACE>
    ```
1. Deploy the Wallarm Ingress Controller Helm chart into `wallarm-ingress` namespace.
1. Determine the ServiceAccount name used by the controller workloads:

    * If the controller is deployed as a `Deployment`:

    ```bash
    kubectl -n <KUBERNETES_NAMESPACE> get deployment -l app.kubernetes.io/component=controller \
      -o jsonpath='{.items[0].spec.template.spec.serviceAccountName}{"\n"}'
    ```

    * If the controller is deployed as a `DaemonSet`:

    ```bash
    kubectl -n <KUBERNETES_NAMESPACE> get daemonset -l app.kubernetes.io/component=controller \
      -o jsonpath='{.items[0].spec.template.spec.serviceAccountName}{"\n"}'
    ```
1. Grant the SCC to that `ServiceAccount`, e.g.:

    ```bash
    oc adm policy add-scc-to-user wallarm-ingress-controller \
      -z <SERVICE_ACCOUNT_NAME> -n <KUBERNETES_NAMESPACE>
    ```

1. Verify the SCC is applied by checking the SCC annotation on a controller pod:

    ```bash
    POD=$(kubectl -n <KUBERNETES_NAMESPACE> get pods -l app.kubernetes.io/component=controller -o name | head -n 1 | cut -d/ -f2)
    kubectl -n <KUBERNETES_NAMESPACE> get pod "${POD}" -o jsonpath='{.metadata.annotations.openshift\.io\/scc}{"\n"}'
    ```

The expected output is `wallarm-ingress-controller`.

## Upgrading the controller

`helm upgrade` does not update Custom Resource Definitions (CRDs). To use the settings added in the new version, such as the `connectionLimit` policy, apply the CRDs of the new chart version before you upgrade the release:

1. Update the Wallarm chart repository and download the new chart:

    ```bash
    helm repo update wallarm
    helm pull wallarm/wallarm-ingress --version 7.2.0 --untar
    ```

1. Apply the CRDs:

    ```bash
    kubectl apply -f wallarm-ingress/crds/
    ```

    You can ignore the warnings about the missing `kubectl.kubernetes.io/last-applied-configuration` annotation. `kubectl` adds it automatically.

1. Upgrade the release:

    ```bash
    helm upgrade <RELEASE_NAME> wallarm/wallarm-ingress --version 7.2.0 -n <KUBERNETES_NAMESPACE> -f <PATH_TO_VALUES>
    ```

## Monitoring

The Wallarm services in the controller pod expose Prometheus metrics — traffic and attack counters, Postanalytics (**wstore**), **wcli**, and process metrics — on a single aggregated endpoint served by the `wd` (Wallarm Daemon) service (`http://127.0.0.1:9445/metrics` by default).

The metrics service is enabled by default; to scrape it with the Prometheus Operator, enable a `ServiceMonitor` through the `controller.wallarm.wd.metrics.*` [Helm values](configure-kubernetes-en.md#controllerwallarmwdmetricsenabled).

For the list of available metrics and how to read them, see [Monitoring the NGINX Node Metrics and Health](nginx-node-metrics.md).

<!-- 
## Configuration

After installing and verifying the Wallarm Ingress Controller, you can apply advanced configurations, such as:

* [Proper reporting of end user public IP address][best-practices-for-public-ip]
* [Managing IP address blocking][ip-lists-docs]
* [High availability considerations][best-practices-for-high-availability]
* [Ingress Controller monitoring][best-practices-for-ingress-monitoring]

For a full list of advanced configuration parameters and step-by-step instructions, see the [configuration guide][IC-config-options].
-->