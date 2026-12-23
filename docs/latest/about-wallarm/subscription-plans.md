# Wallarm Subscription Plans

[Wallarm AI Control Platform](overview.md) covers AI security and API security across cloud-native and multi-cloud environments through four products — Wallarm API Security, Wallarm Infrastructure Discovery, Wallarm AI Hypervisor, and Wallarm API Security Testing. Each product has its own subscription model. This page describes the plans available across all four. Choose the set of functionality that best suits your needs.

## Core subscription plans

**Cloud Native WAAP** - WAAP (Web Application & API Protection) subscription provides web applications and APIs with protection against common threats such as SQLi, XSS, brute force, etc. It supports all API protocols but does not cover some specific API threats.

**WAAP + Advanced API Security**. This bundle enhances general WAAP capabilities with comprehensive API Security tools to cover all OWASP API Top-10 threats.

**Free Trial**. Every new account starts with a [free trial](../quickstart/free-trial.md): 30 days or 500,000 requests, whichever comes first, counted from the first request to a Wallarm Node. The trial includes the features listed in the **Free Trial** column.

| Feature | WAAP | WAAP + API Security | Free Trial |
| ------- | ----------------- | --------------------- | ---------- |
| **Real-time protection** | | |  |
| [DDoS protection (L7)](../admin-en/configuration-guides/protecting-against-ddos.md) | Yes | Yes | Yes |
| [Geo/source filtering](../user-guides/ip-lists/overview.md) | Yes | Yes | Yes |
| [IP reputation feeds](../user-guides/ip-lists/overview.md#malicious-ip-feeds) | Yes | Yes | Yes |
| [Attack stamps (SQLi, XSS, SSRF, etc.)](../attacks-vulns-list.md#attack-types) | Yes | Yes | Yes |
| [Customer defined signatures](../user-guides/rules/regex-rule.md) | Yes | Yes | Yes |
| [Virtual patching](../user-guides/rules/vpatch-rule.md) | Yes | Yes | Yes |
| [Brute force protection](../admin-en/configuration-guides/protecting-against-bruteforce.md) | Yes | Yes | Yes |
| [Forced browsing protection](../admin-en/configuration-guides/protecting-against-forcedbrowsing.md) | Yes | Yes | Yes |
| [Distributed rate limiting](../user-guides/rules/rate-limiting.md) | Yes | Yes | Yes |
| [BOLA protection](../admin-en/configuration-guides/protecting-against-bola-trigger.md) | Manual triggers | Mitigation control | Mitigation control |
| [API Abuse Prevention (bot management)](../api-abuse-prevention/overview.md) | No | Yes | No |
| [Credential Stuffing Detection](../about-wallarm/credential-stuffing.md) | No | Yes | Yes |
| [API Specification Enforcement](../api-specification-enforcement/overview.md) | No | Yes | Yes |
| [GraphQL security policies](../api-protection/graphql-rule.md) | No | Yes | Yes |
| [Enumeration attack protection](../api-protection/enumeration-attack-protection.md) | No | Yes | Yes |
| [Mitigation controls](../about-wallarm/mitigation-controls-overview.md) | No | Yes | Yes |
| [MCP mitigation controls](../agentic-ai/mcp-mitigation-controls.md) | No | Yes | Yes |
| **API protocol support** | | | |
| Legacy (SOAP, XML-RPC, WebDAV, WebForm) | Yes | Yes | Yes |
| Mainstream (REST, GraphQL) | Yes | Yes | Yes |
| Modern and streaming (gRPC, WebSocket) | Yes | Yes | Yes |
| **Security posture** | | | |
| [API Attack Surface Management (AASM)](../api-attack-surface/overview.md) | No | Yes | Yes, if enabled at sign-up |
| [Vulnerability assessment](../user-guides/vulnerabilities.md) | Yes | Yes | Yes |
| [API Sessions](../api-sessions/overview.md) | No | Yes | Yes |
| [MCP Sessions](../api-sessions/mcp-sessions.md) | No | Yes | Yes |
| [API Discovery](../api-discovery/overview.md) | No | Yes | Yes |
| [MCP server discovery](../api-discovery/exploring.md#mcp-servers) | No | Yes | Yes |
| [Sensitive data detection](../api-discovery/overview.md#sensitive-data-detection) | No | Yes | Yes |
| [Rogue API Detection (shadow, zombie)](../api-discovery/rogue-api.md) | No | Yes | Yes |
| [BI Dashboards](../user-guides/dashboards/bi-dashboards.md) | No | Yes | Yes |
| **Additional options** | | | |
| [Self-hosted Node deployment](../installation/supported-deployment-options.md) | All | All | All |
| [Security Edge](../installation/security-edge/overview.md) | No | No | Yes (1 region) |
| [Integrations](../user-guides/settings/integrations/integrations-intro.md) | All | All | All |
| [Number of users](../user-guides/settings/users.md) | Unlimited | Unlimited | Unlimited, from the sign-up email domain |
| [SSO authentication](../admin-en/configuration-guides/sso/intro.md) | Yes | Yes | Yes |
| [Role-based access control (RBAC)](../user-guides/settings/users.md#user-roles) | Yes | Yes | Yes |
| [Multi-tenant](../installation/multi-tenant/overview.md) | Yes (by request) | Yes (by request) | No |
| Period of event storage | 6 months | 6 months | 3 months |
| Support | Standard/<br>Advanced/<br>Platinum | Standard/<br>Advanced/<br>Platinum | Self-support |

To activate the subscription plan, contact [sales@wallarm.com](mailto:sales@wallarm.com).

## Wallarm Infrastructure Discovery

Wallarm Infrastructure Discovery is available on **AWS only**. It provides cross-account AWS asset discovery, surfaces shadow AI within minutes of deployment, and makes findings from native AWS security services (Security Hub, GuardDuty, Inspector, Macie, IAM Access Analyzer) actionable on a single relationship graph.

Infrastructure Discovery is procured through the [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-kvqg6s3jjelv6). The listing describes all available plans and is the entry point for self-service signup.

## Wallarm AI Hypervisor

Wallarm AI Hypervisor is available on **AWS only** and deploys on Amazon EKS. It instruments AI workloads at runtime with no application code changes, enforces policy inline at the connection level, and produces continuous compliance evidence — coverage heatmap, AI software bill of materials (AI-SBOM), session audit logs, and sensitive data flow records.

AI Hypervisor follows a **separate onboarding flow** with the Wallarm team. There is no self-service signup or in-Console activation — AI Hypervisor is managed on a separate domain and is not configured through Wallarm Console.

To get access, contact [sales@wallarm.com](mailto:sales@wallarm.com). Sales will scope your deployment (EKS clusters, model providers, compliance framework targets such as EU AI Act or SOC 2) and provision access.

See the [AI Hypervisor overview](../ai-hypervisor/overview.md) for product details.

## API Attack Surface

The **API Attack Surface** subscription plan provides a comprehensive view of publicly exposed APIs and related information with **zero deployment** and minimal configuration.

The subscription plan provides the [API Attack Surface Management (AASM)](../api-attack-surface/overview.md) product which includes:

* [API Attack Surface Discovery](../api-attack-surface/api-surface.md)
* [Security Issues Detection](../api-attack-surface/security-issues.md)

To activate the subscription plan, do one of the following:

* If you do not have a Wallarm account yet, [sign up](../quickstart/getting-started.md#wallarm-account) to Wallarm and enable AASM during account creation. Scanning of your email's domain starts immediately, and you can add more domains afterwards.
* If you already have a Wallarm account, contact [sales@wallarm.com](mailto:sales@wallarm.com).

!!! info "Relations to other plans"

    This subscription plan:

    * Is included in [Advanced API Security](#core-subscription-plans) plan
    * Can be added to [Cloud Native WAAP](#core-subscription-plans) plan
    * Can be used alone (no other plans or filtering node required)

## Security Edge (Paid Plan)

!!! info "Relations to other plans"

    This subscription plan:

    * Can be added to [Cloud Native WAAP](#core-subscription-plans) or [Advanced API Security](#core-subscription-plans) plan
    * Cannot be used alone

The Security Edge subscription plan allows you to deploy the Wallarm node on the managed environment, eliminating the need for onsite installation and management.

With Wallarm handling node hosting and maintenance, you can focus on your core infrastructure while benefiting from robust traffic filtering, attack detection, and secure communication - all backed by Wallarm.

Available Security Edge deployments include:

* [Security Edge Inline](../installation/security-edge/inline/overview.md)
* [Security Edge Connectors](../installation/security-edge/se-connector.md)

To inquire about this subscription, please contact [sales@wallarm.com](mailto:sales@wallarm.com).
