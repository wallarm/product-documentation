# Data Privacy in Security Edge <a href="../../../about-wallarm/subscription-plans/#security-edge-paid-plan"><img src="../../../images/security-edge-tag.svg" class="non-zoomable" style="border: none;"></a>

With [Security Edge](overview.md), Wallarm hosts and runs the Wallarm Node for you. This page explains in plain terms what happens to your data: where it travels, where it is stored and for how long, who can see it, how it is protected, and which privacy laws apply.

The page covers both [Security Edge Inline](inline/overview.md) and [Security Edge Connectors](se-connector.md). If you host the Wallarm Node yourself, see [Control over Export to Cloud](../../admin-en/export-to-cloud.md) instead.

## At a glance

| Question | Short answer |
| --- | --- |
| Where is my traffic inspected? | In the cloud regions you select when you set up Security Edge, for example, Zurich. |
| Is my traffic stored? | The Edge Node does not keep copies of your requests or responses. It keeps a short log entry for each request, without the request body, for 14 days. |
| What leaves the region? | Security data: details of attacks, traffic statistics, and the list of your API endpoints. It goes to the Wallarm Cloud you signed up for, EU or US. Request logs and TLS keys are kept in the United States. See [where your data is stored](#where-your-data-is-processed-and-stored). |
| Who can see my data? | Your team in Wallarm Console, and a limited group of Wallarm engineers who run the service. Actions taken by Wallarm support appear in your audit log. |
| Is my data encrypted? | Yes. Connections between the parts of the service use TLS encryption, and data stored in the Wallarm Cloud is encrypted at rest. |
| What is Wallarm's role under privacy law? | You are the controller of your data. Wallarm is a processor that handles data on your behalf under a Data Processing Agreement. |
| Which laws and standards apply? | The EU General Data Protection Regulation (GDPR), the UK GDPR, and the Swiss Federal Act on Data Protection (FADP). Wallarm is audited annually under SOC 2 Type II. |
| What documents can I get? | A Data Processing Agreement, the SOC 2 Type II report, and the list of service providers. See [documents you can request](#documents-you-can-request). |

## Who is responsible for your data

Privacy laws such as the GDPR divide responsibility between two roles:

* The **controller** decides why and how personal data is used. When you protect your APIs with Security Edge, you are the controller of the data in your traffic.
* The **processor** handles the data on the controller's behalf. Wallarm is the processor. The rules Wallarm follows are set out in a Data Processing Agreement (DPA) that you sign with Wallarm.

Security Edge is a managed service, so Wallarm takes on most of the operational work: it runs, updates, and monitors the Edge Nodes and the Wallarm Cloud. You decide which traffic to send, which regions to use, and what data the service may export. For the full split of duties, see [Shared Responsibility for Clients' Data](../../about-wallarm/shared-responsibility.md#security-edge).

## How your data flows

Security Edge has two main parts:

* The **Edge Node** is a Wallarm server that inspects your API traffic and blocks attacks. It runs in the cloud regions you select.
* The **Wallarm Cloud** is where you see the results and configure protection, through Wallarm Console. It runs in the EU or the US, depending on where you signed up.

<!-- TODO: add diagram: user → Edge Node (selected region) → origin; Edge Node → Wallarm Cloud (security data); Edge Node → Wallarm operations (logs, United States) -->

With Security Edge Inline, a request travels as follows:

1. A user or application sends a request to your API. Your DNS record points your domain to the Edge Node, so the request goes to the Edge Node first.
1. The Edge Node decrypts the request and inspects it in memory.
1. If the request is legitimate, the Edge Node forwards it to your origin, the server that hosts your API. If the request is an attack and blocking is turned on, the Edge Node stops it.
1. The Edge Node sends security data about the request, such as whether it was an attack, to the Wallarm Cloud.
1. Your team reviews attacks, API inventory, and statistics in Wallarm Console.

With Security Edge Connectors, your API platform (for example, an API gateway or a CDN) receives the request first and decrypts it. The platform then passes the request to the Edge Node over an encrypted connection for inspection. Steps 2–5 are the same.

## Where your data is processed and stored

Your data is handled in four kinds of places:

| Place | Location | What it holds | How long |
| --- | --- | --- | --- |
| Edge Node | The regions you select. | Your requests and responses, in memory while they are inspected.<br><br>Large request bodies are written to temporary storage during processing. If you turn on [cache rules](inline/cache-rules.md), cached responses are kept in temporary storage too. | For the duration of each request.<br><br>Cached responses expire on the schedule you set, or after 30 minutes without use. |
| Wallarm Cloud | **EU Cloud**: the Netherlands and Ireland.<br>**US Cloud**: the United States. | Security data that the Edge Node exports: attacks, statistics, API inventory, and session data. See [what data leaves the Edge Node](#what-data-leaves-the-edge-node).<br><br>Your Security Edge settings: domains, origin addresses, and regions. | As set in the [data retention policy](../../about-wallarm/data-retention-policy.md). For example, attack data is kept for 6 months. |
| Wallarm operations monitoring | The United States. | Log entries for each request: the client IP address, the full URL including query parameters, the `User-Agent` and `Referer` headers, and the response code. Request bodies, cookies, and `Authorization` headers are not logged.<br><br>Health and performance metrics of the Edge Nodes. | 14 days. |
| Wallarm management systems | The United States. | For Security Edge Inline, TLS certificates and private keys for your domains.<br><br>[mTLS](inline/mtls.md) client keys, if you use them.<br><br>A copy of your Security Edge settings, used to deploy your Edge Nodes. | While your Security Edge deployment exists. |

### Choosing where your data stays

You choose two locations, and together they decide where most of your data is processed:

* **Wallarm Cloud**: EU or US. You choose it when you sign up. The Cloud you use decides which Edge Node regions are available.
* **Edge Node regions**: you choose one or more regions when you [deploy Security Edge](inline/deployment.md#1-provider-and-region).

To keep traffic inspection and security data in Europe, sign up for the EU Cloud and select European regions only. The EU Cloud also offers the UAE North region, which is outside Europe. Do not select it if your data must stay in Europe.

Operations monitoring and the Wallarm management systems are in the United States for all customers, whichever Cloud and regions you choose.

## What data leaves the Edge Node

The Edge Node does not send the content of legitimate requests to the Wallarm Cloud. It sends:

* Full details of requests identified as attacks, so that you can investigate them.
* Statistics, such as the number of requests and attacks.
* The structure of your APIs: hosts, endpoints, and parameter names, without their values.
* Metadata of user sessions, such as time, source IP address, and endpoint, plus any parameters you choose to add.

You control what is exported. For example, you can mask sensitive values in attack data before they leave the Edge Node. You can also send only the structure of requests without their values, and hash session parameters. For the full list of controls, see [Control over Export to Cloud](../../admin-en/export-to-cloud.md).

## Who can access your data

### Your team

Only users you add to your Wallarm account can see your data in Wallarm Console. You assign each user a [role](../../user-guides/settings/users.md#user-roles) that limits what they can see and do. You can require [two-factor authentication](../../user-guides/settings/users.md#managing-2fa) or connect your company login through [SAML single sign-on (SSO)](../../admin-en/configuration-guides/sso/intro.md).

### Wallarm staff

Wallarm staff access customer data only when needed to run and support the service:

* **Technical Support** can open your Wallarm account to help you. Every change they make appears in your [audit log](../../user-guides/settings/audit-log.md#actors) with **Technical support** as the actor.
* **Security Edge engineers** operate the Edge Nodes and can read the operational logs and metrics.

Wallarm staff work from several countries. The list of sub-processors, available on request, names the Wallarm companies whose staff may access your data.

Access follows the principle of least privilege: each person gets only the access their job requires. Staff sign in through company single sign-on with multi-factor authentication. Access to production systems also goes through a VPN and is limited to named groups. Access is removed within 24 hours when a person leaves Wallarm or changes role.

### Infrastructure providers

Wallarm runs Security Edge on the infrastructure of the following providers:

| Provider | What for | Location |
| --- | --- | --- |
| Amazon Web Services | Edge Nodes in AWS regions; operations monitoring; Wallarm management systems. | Regions you select; the United States. |
| Microsoft Azure | Edge Nodes in Azure regions. | Regions you select. |
| Google Cloud | Wallarm Cloud. | The Netherlands (EU Cloud); the United States (US Cloud). |
| ClickHouse Cloud | Database for attack and session data in the Wallarm Cloud. | Ireland (EU Cloud); the United States (US Cloud). |
| Let's Encrypt | Issues TLS certificates for your domains. Receives your domain names only. | The United States. |

## How your data is protected

**Encryption in transit.** Connections that carry your data are encrypted:

* Between users and the Edge Node: TLS 1.2 or TLS 1.3. Security Edge Inline accepts HTTPS traffic only.
* Between the Edge Node and your origin: HTTPS, unless you configure the origin on port 80. With [mTLS](inline/mtls.md), your origin can also check that each connection comes from Wallarm.
* Between the Edge Node and the Wallarm Cloud, and from the Edge Node to operations monitoring: HTTPS.

**Encryption at rest.** Data stored in the Wallarm Cloud is encrypted with 256-bit keys. TLS private keys are kept in an encrypted secrets vault. The Edge Node itself has no permanent storage: temporary files are deleted after use, and its temporary storage is erased when the Edge Node is replaced.

**Separation between customers.** Each customer's Edge Node runs in its own isolated environment with its own processes and its own load balancer. Customers on paid plans get dedicated servers in AWS regions. In the Wallarm Cloud, your data is tied to your account, and only users of that account can see it in Wallarm Console.

**Operations.** Wallarm patches and updates the Edge Nodes, monitors them 24/7, and responds to security events. See [Shared Responsibility for Clients' Data](../../about-wallarm/shared-responsibility.md#security-edge).

## Retention and deletion

Data in the Wallarm Cloud is kept for the periods in the [data retention policy](../../about-wallarm/data-retention-policy.md). Operational logs are deleted after 14 days.

When you remove a Security Edge deployment, Wallarm deletes its Edge Nodes, load balancers, certificates, and private keys. Its operational logs expire within 14 days.

When your contract ends, Wallarm deletes your data from the Wallarm Cloud within 90 days and confirms the deletion on request.

## Regulations and compliance

**GDPR, UK GDPR, and Swiss FADP.** Wallarm acts as a processor and signs a DPA with you. The DPA covers the European Union, the European Economic Area, Switzerland, and the United Kingdom. Some data is processed in the United States, as listed in [where your data is stored](#where-your-data-is-processed-and-stored). For these transfers, the DPA relies on the Standard Contractual Clauses (SCCs) approved by the European Commission.

**SOC 2 Type II.** An independent auditor checks Wallarm's security controls every year under the SOC 2 Type II standard. You can request the latest report under a non-disclosure agreement.

**Other certifications.** Wallarm does not currently hold ISO 27001 or PCI DSS certification. If your API traffic carries payment card data, [mask card numbers](../../user-guides/rules/sensitive-data-rule.md) so that they do not reach the Wallarm Cloud.

## Documents you can request

To request any of these documents, contact your Wallarm account manager or [security@wallarm.com](mailto:security@wallarm.com):

* Data Processing Agreement, including the Standard Contractual Clauses.
* List of service providers (sub-processors) with their locations.
* SOC 2 Type II report, under a non-disclosure agreement.

For questions about how Wallarm handles personal data, contact [privacy@wallarm.com](mailto:privacy@wallarm.com).
