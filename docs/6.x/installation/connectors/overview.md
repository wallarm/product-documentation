# Deploying Wallarm as a Connector

API deployment can be done in various ways, including utilizing external tools such as Azion Edge, Akamai Edge, MuleSoft, Apigee, and CloudFront. If you are looking for a way to secure these APIs with Wallarm, we offer a solution in the form of "connectors" specifically designed for such cases.

## How it works

Wallarm's connector solution integrates with third-party platforms, such as API gateways or edge platforms, to filter and analyze traffic. The solution operates with two main components:

* The **Wallarm node**, hosted either by [Wallarm](../security-edge/se-connector.md) or the client, performs traffic analysis and security checks.
* A **Wallarm-provided code bundle or policy** which is injected into the third-party platform to route traffic for analysis to the Wallarm node.

A connector is never an [in-line](../inline/overview.md) deployment: the Wallarm node is not in the traffic path. The Wallarm code or policy on the platform sends requests to the node in one of two traffic analysis modes:

* **Synchronous**: the platform sends each request to the node and waits for its verdict before it passes the request on. If the node is in the [blocking mode](../../admin-en/configure-wallarm-mode.md), the platform can block malicious requests.
* **Asynchronous ([out-of-band](../oob/overview.md))**: the platform sends the node a copy of each request and does not wait for a reply. Requests are never blocked.

=== "Synchronous traffic flow"

    If Wallarm is configured to [block](../../admin-en/configure-wallarm-mode.md) malicious activity:

    ![image](../../images/waf-installation/general-traffic-flow-for-connectors-inline.png)
=== "Out-of-band traffic flow"
    ![image](../../images/waf-installation/general-traffic-flow-for-connectors-oob.png)

## Supported platforms

Wallarm offers connectors for the following platforms:

| Connector | Supported traffic flow mode | Connector hosting |
| --- | ---- | ---- |
| [MuleSoft Mule Gateway](mulesoft.md) | Synchronous | Security Edge, self-hosted |
| [MuleSoft Flex Gateway](mulesoft-flex.md) | Synchronous, out-of-band | Security Edge, self-hosted |
| [Apigee](apigee.md) | Synchronous, out-of-band | Security Edge, self-hosted |
| [Akamai](akamai-edgeworkers.md) | Synchronous, out-of-band |Security Edge, self-hosted |
| [Azion Edge](azion-edge.md) | Synchronous |Self-hosted |
| [Amazon CloudFront](aws-lambda.md) | Synchronous, out-of-band | Security Edge, self-hosted |
| [Amazon API Gateway](aws-api-gateway.md) | Log-based, [API Discovery](../../api-discovery/overview.md) only | Security Edge, self-hosted |
| [Cloudflare](cloudflare.md) | Synchronous, out-of-band | Security Edge, self-hosted |
| [Standalone Kong API Gateway](standalone-kong-api-gateway.md) | Synchronous, out-of-band | Security Edge, self-hosted |
| [Kong Ingress Controller](kong-ingress-controller.md) | Synchronous | Self-hosted |
| [Istio Ingress](istio.md) | Synchronous, out-of-band | Self-hosted |
| [Gloo Gateway](gloo.md) | Synchronous | Self-hosted |
| [Traefik](traefik.md) | Synchronous, out-of-band | Self-hosted |
| [Broadcom Layer7 API Gateways](layer7-api-gateway.md) | Synchronous | Self-hosted |
| [Fastly](fastly.md) | Synchronous, out-of-band | Security Edge, self-hosted |
| [IBM DataPower](ibm-api-connect.md) | Synchronous, out-of-band (policy version 1.0.2+) | Security Edge, self-hosted |
| [Azure API Management](azure-api-management.md) | Synchronous, out-of-band | Security Edge, self-hosted |
| [SAP API Management](sap-api-management.md) | Synchronous, out-of-band | Self-hosted |

If you couldn't find the connector you are looking for, please feel free to contact our [Sales team](mailto:sales@wallarm.com) to discuss your requirements and explore potential solutions.
