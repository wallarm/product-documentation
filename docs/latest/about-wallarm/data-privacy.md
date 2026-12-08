# Data Privacy in Wallarm

Wallarm protects your APIs and AI applications. To do this, Wallarm products inspect your traffic, scan your public hosts, or read the setup of your cloud accounts. This page explains in plain terms what happens to your data with each Wallarm product. It covers where your data travels, where it is stored and for how long, who can see it, how it is protected, and which privacy laws apply.

## At a glance

| Question | Short answer |
| --- | --- |
| Who is responsible for my data? | You are the controller of your data. Wallarm is a processor that handles it on your behalf under a Data Processing Agreement. |
| Where is my traffic inspected? | Where the Wallarm Node runs: in your own infrastructure if you host it yourself, or in Wallarm-run cloud regions that you select if you use Security Edge. |
| What data reaches Wallarm? | Mostly security data: details of attacks and vulnerabilities, traffic statistics, and the list of your APIs. The content of legitimate API requests stays where the Node runs. Security Edge also keeps a short log entry for each request. AI Hypervisor is different: it sends the text of AI requests and responses, with personal data masked. See [what each product sees and sends](#what-each-product-sees-and-sends). |
| Where is my data stored? | Mainly in the Wallarm Cloud you sign up for: EU or US. Some products and services keep data in the United States for all customers. See [where your data is stored](#where-your-data-is-stored). |
| Does Wallarm use AI models on my data? | Yes, in some features. Data from these features is sent to an AI model provider: Amazon Bedrock, OpenAI, Google, or Anthropic. See [how Wallarm uses AI models](#how-wallarm-uses-ai-models). |
| Who can see my data? | Your team in Wallarm Console, and a limited group of Wallarm staff who run and support the service. Actions taken by Wallarm support appear in your audit log. |
| Is my data encrypted? | Yes. Data is encrypted in transit with TLS and at rest in the Wallarm Cloud. |
| Which laws and standards apply? | The EU General Data Protection Regulation (GDPR), the UK GDPR, and the Swiss Federal Act on Data Protection (FADP). Wallarm is audited annually under SOC 2 Type II. |
| What documents can I get? | A Data Processing Agreement, the SOC 2 Type II report, and the list of sub-processors. See [documents you can request](#documents-you-can-request). |

## Who is responsible for your data

Privacy laws such as the GDPR divide responsibility between two roles:

* The **controller** decides why and how personal data is used. When you protect your APIs and AI applications with Wallarm, you are the controller of the data in your traffic and systems.
* The **processor** handles the data on the controller's behalf. Wallarm is the processor. The rules Wallarm follows are set out in a Data Processing Agreement (DPA) that you sign with Wallarm.

Wallarm runs and maintains the parts of the service it hosts, such as the Wallarm Cloud and Security Edge. You decide which products to use, which traffic and cloud accounts to connect, where to deploy, and what data may be exported. For the full split of duties, see [Shared Responsibility for Clients' Data](shared-responsibility.md).

## Where Wallarm works with your data

Wallarm products handle data in three kinds of places:

* **Your infrastructure.** Components that you install and run: the Wallarm Node when you host it yourself, and the AI Hypervisor scanner. Your traffic is inspected there.
* **Wallarm-run infrastructure.** Components that Wallarm runs for you: the Edge Nodes of Security Edge, the scanners of API Attack Surface Management, and the services behind AI Hypervisor and Infrastructure Discovery.
* **Wallarm Cloud.** The service that stores security data and where your team works with it in Wallarm Console. It runs in the EU or the US, depending on where you sign up.

<!-- TODO: add diagram: your infrastructure (self-hosted Node, AI Hypervisor scanner) and Wallarm-run infrastructure (Edge Nodes, AASM scanners, AI Hypervisor and Infrastructure Discovery services) → Wallarm Cloud (EU or US) → your team in Wallarm Console -->

## What each product sees and sends

| Product | Where it runs | What it looks at | What reaches Wallarm |
| --- | --- | --- | --- |
| [API Security](api-security-overview.md) with a self-hosted Node | Your infrastructure. | The API traffic that you route through the Node. | Attacks in full, vulnerabilities found in traffic, statistics, the structure of your APIs without values, and session metadata. See [self-hosted Node](#api-security-with-a-self-hosted-node). |
| API Security with [Security Edge](../installation/security-edge/overview.md) | Wallarm-run cloud regions that you select. | The API traffic that you route through the Edge Node. | The same as with a self-hosted Node, plus a short log entry for each request. See [Security Edge](#security-edge). |
| [API Attack Surface Management](../api-attack-surface/overview.md) | Wallarm-run scanners. | Public information about the domains you add: hosts, open ports, public APIs, and leaked credentials in public sources. | The hosts, APIs, and security issues it finds. See [API Attack Surface Management](#api-attack-surface-management). |
| [AI Hypervisor](../ai-hypervisor/overview.md) | A scanner in your environment that reports to a Wallarm-hosted service in the United States. | The traffic of the AI workloads you label, and the software and models they use. | One record for each AI request, including the request and response text with personal data masked, and an inventory of your AI workloads. See [AI Hypervisor](#ai-hypervisor). |
| [Infrastructure Discovery](../infrastructure-discovery/overview.md) | A Wallarm-hosted service in the United States, with read-only access to your AWS accounts. | The setup of your cloud resources and their activity records. | Resource metadata: IDs, settings, tags, and relationships. See [Infrastructure Discovery](#infrastructure-discovery). |
| Wallarm Console | Wallarm Cloud. | Your users and how they use Console. | Your users' names and email addresses, a log of their actions, and usage data. See [Wallarm Console](#wallarm-console). |

## API Security with a self-hosted Node

When you run the Wallarm Node yourself, your traffic is inspected on your own servers. The Node connects to the Wallarm Cloud over an encrypted connection (HTTPS) to send results and receive settings.

The content of legitimate requests and responses stays in your infrastructure. The Node keeps recent request data in a fixed-size memory buffer for analysis. Data leaves the buffer once it is processed, or when newer data replaces it.

The Node sends the following to the Wallarm Cloud:

* Full details of requests identified as attacks, so that you can investigate them.
* Full details of requests and responses in which [passive detection](detecting-vulnerabilities.md#passive-detection) finds a vulnerability. These can contain personal data. Passive detection is on by default, and you can turn it off.
* Statistics, such as the number of requests and attacks.
* The structure of your APIs: hosts, endpoints, and parameter names, without their values.
* Metadata of user sessions, such as time, source IP address, and endpoint, plus any parameters you choose to add.

To check whether a password has been leaked, the Node sends only the first characters of a hash of the password, never the password itself. See [credential stuffing detection](credential-stuffing.md).

You control what is exported. For example, you can mask sensitive values before they leave the Node, or send only the structure of malicious requests without their values. For the full list of controls, see [Control over Export to Cloud](../admin-en/export-to-cloud.md).

## Security Edge

With [Security Edge](../installation/security-edge/overview.md), Wallarm hosts and runs the Wallarm Node for you. The Node runs as an **Edge Node** in the cloud regions that you select.

With [Security Edge Inline](../installation/security-edge/inline/overview.md), a request travels as follows:

1. A user or application sends a request to your API. Your DNS record points your domain to the Edge Node, so the request goes to the Edge Node first.
1. The Edge Node decrypts the request and inspects it in memory.
1. If the request is legitimate, the Edge Node forwards it to your origin, the server that hosts your API. If the request is an attack and blocking is turned on, the Edge Node stops it.
1. The Edge Node sends security data about the request to the Wallarm Cloud. This is the same data that a self-hosted Node sends.

With [Security Edge Connectors](../installation/security-edge/se-connector.md), your API platform (for example, an API gateway or a CDN) receives the request first and decrypts it. The platform then passes the request to the Edge Node over an encrypted connection for inspection.

Security Edge keeps data in the following places:

| Place | Location | What it holds | How long |
| --- | --- | --- | --- |
| Edge Node | The regions you select. | Your requests and responses, in memory while they are inspected.<br><br>Large request bodies are written to temporary storage during processing. If you turn on [cache rules](../installation/security-edge/inline/cache-rules.md), cached responses are kept in temporary storage too. | For the duration of each request.<br><br>Cached responses expire on the schedule you set, or after 30 minutes without use. |
| Wallarm operations monitoring | The United States. | Log entries for each request: the client IP address, the full URL including query parameters, the `User-Agent` and `Referer` headers, and the response code. Request bodies, cookies, and `Authorization` headers are not logged.<br><br>Health and performance metrics of the Edge Nodes. | 14 days. |
| Wallarm management systems | The United States. | For Security Edge Inline, TLS certificates and private keys for your domains.<br><br>[mTLS](../installation/security-edge/inline/mtls.md) client keys, if you use them.<br><br>A copy of your Security Edge settings, used to deploy your Edge Nodes. | While your Security Edge deployment exists. |

The Wallarm Cloud you use decides which Edge Node regions are available. To keep traffic inspection in Europe, sign up for the EU Cloud and select European regions only when you [deploy Security Edge](../installation/security-edge/inline/deployment.md#1-provider-and-region). The EU Cloud also offers the UAE North region, which is outside Europe. Do not select it if your data must stay in Europe.

## API Attack Surface Management

[API Attack Surface Management](../api-attack-surface/overview.md) (AASM) looks for your hosts and APIs that are reachable from the internet. It needs no access to your traffic or your systems.

* **What it scans.** The domains and IP ranges you add. When you sign up, AASM also starts scanning the domain of your sign-up email address.
* **How it scans.** Wallarm scanners send requests to your public hosts from fixed [IP addresses](../admin-en/scanner-addresses.md). The scanners run in the Netherlands for the EU Cloud and in the United States for the US Cloud. They see only what anyone on the internet can see.
* **Leaked credentials.** AASM searches public sources for credentials, API keys, and tokens that belong to your domains. When it finds one, it stores it in your Wallarm Cloud so that you can review and revoke it.
* **What is stored.** The hosts, APIs, and security issues it finds are stored in your Wallarm Cloud. Security issues are kept until you delete them.

## AI Hypervisor

The [AI Hypervisor](../ai-hypervisor/overview.md) scanner runs in your environment, for example in your Kubernetes clusters. It watches the AI workloads that you label and sends data to your AI Hypervisor tenant. Wallarm hosts AI Hypervisor tenants in the United States, separately from the EU and US Wallarm Cloud.

The scanner sends the following [data](../ai-hypervisor/scanner-permissions.md#data-sent-to-wallarm):

* One record for each AI request: the applications involved, the caller's identity, token counts, and the request and response text, cut to 2,048 characters. Personal data in the text is masked, for example `j***@example.com`.
* An inventory of software packages, model files, and MCP servers. File contents are not sent.
* The names and labels of cluster resources. Secrets and configuration values are not sent.
* If you turn on shadow AI detection, DNS lookups for known AI provider domains only.

You set the retention period for your tenant. Records about personal data are kept twice as long, and findings four times as long. Without a retention period, data is kept until you delete it.

## Infrastructure Discovery

[Infrastructure Discovery](../infrastructure-discovery/overview.md) shows the resources in your AWS accounts. It runs in the United States for all customers, including those on the EU Cloud.

It connects through a read-only role that you create from a template that Wallarm provides. Wallarm uses short-lived credentials for that role. If you connect with an access key instead, Wallarm stores the key encrypted.

* **What the role can read.** The settings of your cloud resources, the CloudTrail event history, and CloudWatch logs.
* **What the role cannot read.** Files in S3 buckets and the values of secrets. For Lambda functions and containers, Infrastructure Discovery reads the names of environment variables and secrets, not their values.
* **What is stored.** Resource metadata: IDs, settings, tags, and relationships between resources.

## Wallarm Console

Wallarm Console stores your users' names and email addresses, their settings, and a log of their actions in the Wallarm Cloud.

To run and improve Console, Wallarm uses the following services. They receive data about your users and how they use Console:

* **Product analytics** (Amplitude, in the United States): which pages and features your users open, with their user ID, account name, plan, and role. Amplitude also records Console sessions, which can include what was on the screen. Recordings are kept for 90 days.
* **Error reports** (Sentry, in the United States): technical details of errors, with the user's ID and name.
* **Email delivery** (SparkPost, in the United States): notifications, reports, and invitations that Wallarm sends by email, including their content.
* **Forms** (HubSpot): sign-up, trial, and demo request forms.

## How Wallarm uses AI models

Some Wallarm features use large language models (LLMs) to analyze data. In these features, data is sent to an AI model provider:

| Feature | What is sent | Provider |
| --- | --- | --- |
| AI analysis of security events: AI agents that review false positives, investigate unusual attacks, and write summaries and briefings. | Details of attacks and false positives, including the values found in attacked parts of requests. | Amazon Bedrock, in Wallarm's AWS account. For the US Cloud, in the United States. For the EU Cloud, in Sweden; requests can also be processed in other regions, including outside the EU. |
| [AI Payload Inspection](../agentic-ai/ai-payload-inspection.md) and other AI-based mitigation controls, only if you create them. | The parts of requests, or the requests of a session, that the control checks, and the instructions you write. | OpenAI (ChatGPT) or Google (Gemini), as you choose. |
| [Session grouping suggestions](../api-sessions/setup.md) in API Sessions. | Names of headers and cookies from API Discovery, sample values where available, and host names. | OpenAI. |
| [Sensitive business flows](../api-discovery/sbf.md) in API Discovery. | Endpoints from API Discovery. | Google (Gemini). |
| AI assistant in Wallarm Console. | What you type in the chat. | Anthropic (Claude). |

## Integrations you set up

You can connect Wallarm to other tools, such as messengers, ticketing systems, and SIEM systems. Wallarm then sends notifications and events to the destinations you choose. They can include attack details, such as the attacker's IP address and the malicious request. You choose and control the receiving services. See [Integrations](../user-guides/settings/integrations/integrations-intro.md).

## Where your data is stored

| Place | Location | What it holds | How long |
| --- | --- | --- | --- |
| Wallarm Cloud | **EU Cloud**: the Netherlands and Ireland.<br>**US Cloud**: the United States. | Security data from API Security and API Attack Surface Management, your settings, and your users' accounts. | As set in the [data retention policy](data-retention-policy.md). For example, attack data is kept for 6 months. |
| AI Hypervisor | The United States. | AI Hypervisor data. | The retention period you set. |
| Infrastructure Discovery | The United States. | Metadata of your cloud resources. | To be confirmed. |
| Security Edge operations | The United States. | Edge Node logs, TLS keys, and settings. See [Security Edge](#security-edge). | 14 days for logs. |
| Console services | The United States. | Data about your users and how they use Console. See [Wallarm Console](#wallarm-console). | 90 days for session recordings. |
| AI model providers | See [how Wallarm uses AI models](#how-wallarm-uses-ai-models). | The data sent for analysis. | As set in the provider's terms. |

You choose the Wallarm Cloud, EU or US, when you sign up. Your choice decides where the Wallarm Cloud stores your data and where API Attack Surface Management scans from. It does not change the locations of the other places in this table.

## Who can access your data

### Your team

Only users you add to your Wallarm account can see your data in Wallarm Console. You assign each user a [role](../user-guides/settings/users.md#user-roles) that limits what they can see and do. You can require [two-factor authentication](../user-guides/settings/users.md#managing-2fa) or connect your company login through [SAML single sign-on (SSO)](../admin-en/configuration-guides/sso/intro.md).

### Wallarm staff

Wallarm staff access customer data only when needed to run and support the service:

* **Technical Support** can open your Wallarm account to help you. Every change they make appears in your [audit log](../user-guides/settings/audit-log.md#actors) with **Technical support** as the actor.
* **Engineers who run the service** can access the systems that store your data, for operations and incident response.

Wallarm staff work from several countries. The list of sub-processors, available on request, names the Wallarm companies whose staff may access your data.

Access follows the principle of least privilege: each person gets only the access their job requires. Staff sign in through company single sign-on with multi-factor authentication. Access to production systems also goes through a VPN and is limited to named groups. Access is removed within 24 hours when a person leaves Wallarm or changes role.

### Service providers

Wallarm uses the following providers to run its products:

| Provider | What for | Location |
| --- | --- | --- |
| Google Cloud | Wallarm Cloud; API Attack Surface Management scanners. | The Netherlands (EU Cloud); the United States (US Cloud). |
| ClickHouse Cloud | Database for attack and session data in the Wallarm Cloud. | Ireland (EU Cloud); the United States (US Cloud). |
| Amazon Web Services | Storage of security data for analysis; Edge Nodes in AWS regions; Security Edge operations; AI Hypervisor; Infrastructure Discovery; AI analysis through Amazon Bedrock. | Ireland (EU Cloud storage); Sweden (EU Cloud AI analysis); regions you select (Edge Nodes); the United States. |
| Microsoft Azure | Edge Nodes in Azure regions. | Regions you select. |
| Let's Encrypt | Issues TLS certificates for your Security Edge domains. Receives your domain names only. | The United States. |
| OpenAI, Google, Anthropic | AI features listed in [how Wallarm uses AI models](#how-wallarm-uses-ai-models). | Not limited to the EU. |
| Amplitude, Sentry, SparkPost | Wallarm Console analytics, error reports, and email. | The United States. |
| HubSpot | Sign-up and demo request forms. | To be confirmed. |

## How your data is protected

**Encryption in transit.** Connections that carry your data use TLS encryption. This includes connections from Wallarm components to the Wallarm Cloud, from your users to Wallarm Console, and from users to the Edge Node with Security Edge. Security Edge Inline accepts HTTPS traffic only, and connects to your origin over HTTPS unless you configure the origin on port 80.

**Encryption at rest.** Data stored in the Wallarm Cloud is encrypted with 256-bit keys. TLS private keys and cloud access keys are kept in encrypted storage. AI Hypervisor backups are encrypted.

**Separation between customers.** Your data is tied to your Wallarm account, and only users of that account can see it in Wallarm Console. AI Hypervisor and Infrastructure Discovery keep each customer's data in a separate database. With Security Edge, each customer's Edge Node runs in its own isolated environment with its own processes and load balancer.

**Operations.** Wallarm monitors its services 24/7, applies security updates, and responds to security events. Backups of the Wallarm Cloud are made every 24 hours.

## Retention and deletion

* **Wallarm Cloud:** data is kept for the periods in the [data retention policy](data-retention-policy.md). For example, attacks are kept for 6 months and API sessions for 7 days.
* **API Attack Surface Management:** security issues are kept until you delete them.
* **AI Hypervisor:** data is kept for the retention period you set for your tenant. AI Hypervisor backups are deleted after 30 days.
* **Security Edge:** Edge Node logs are deleted after 14 days. When you remove a deployment, Wallarm deletes its Edge Nodes, certificates, and private keys.
* **Console session recordings:** deleted after 90 days.

When your contract ends, Wallarm deletes your data from the Wallarm Cloud within 90 days and confirms the deletion on request.

## Regulations and compliance

**GDPR, UK GDPR, and Swiss FADP.** Wallarm acts as a processor and signs a DPA with you. The DPA covers the European Union, the European Economic Area, Switzerland, and the United Kingdom. Some data is processed in the United States and other countries outside Europe, as listed in [where your data is stored](#where-your-data-is-stored). For these transfers, the DPA relies on the Standard Contractual Clauses (SCCs) approved by the European Commission.

**SOC 2 Type II.** An independent auditor checks Wallarm's security controls every year under the SOC 2 Type II standard. You can request the latest report under a non-disclosure agreement.

**Other certifications.** Wallarm does not currently hold ISO 27001 or PCI DSS certification. If your API traffic carries payment card data, [mask card numbers](../user-guides/rules/sensitive-data-rule.md) so that they do not reach the Wallarm Cloud.

## Documents you can request

To request any of these documents, contact your Wallarm account manager or [security@wallarm.com](mailto:security@wallarm.com):

* Data Processing Agreement, including the Standard Contractual Clauses.
* List of sub-processors with their locations.
* SOC 2 Type II report, under a non-disclosure agreement.

For questions about how Wallarm handles personal data, contact [privacy@wallarm.com](mailto:privacy@wallarm.com).
