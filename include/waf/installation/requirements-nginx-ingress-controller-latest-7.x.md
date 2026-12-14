* Kubernetes platform version 1.29-1.36
* [Helm](https://helm.sh/) version 3.10+
* Ability to create, modify, and delete resources in the target Kubernetes namespace and the cluster-scoped resources that the Helm chart installs: CustomResourceDefinitions, a ClusterRole and ClusterRoleBinding, and an IngressClass
* Compatibility of your services with the Wallarm Ingress Controller based on the [F5 NGINX Ingress Controller](https://github.com/nginx/kubernetes-ingress) [version 5.5.4](https://docs.nginx.com/nginx-ingress-controller/technical-specifications/)
* Access to the account with the **Administrator** role in Wallarm Console for the [US Cloud](https://us1.my.wallarm.com/) or [EU Cloud](https://my.wallarm.com/)
* Access to the Wallarm API host for your Cloud: `https://us1.api.wallarm.com` or `https://api.wallarm.com`
* Access to `https://charts.wallarm.com` to add the Wallarm Helm charts. Ensure the access is not blocked by a firewall
* Access to Docker Hub (`https://registry-1.docker.io`, `https://auth.docker.io` and `https://production.cloudfront.docker.com`, see the [Docker allowlist](https://docs.docker.com/desktop/setup/allow-list/)) to download the Wallarm Docker images. Make sure the access is not blocked by a firewall
* Access to the IP addresses and their corresponding hostnames (if any) listed below. This is needed for downloading updates to attack detection rules and [API specifications][api-spec-enforcement-docs], as well as retrieving precise IPs for your [allowlisted, denylisted, or graylisted][ip-lists-docs] countries, regions, or data centers

    --8<-- "../include/wallarm-cloud-ips.md"
