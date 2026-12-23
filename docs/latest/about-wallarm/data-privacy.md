# Data Privacy in Wallarm

Wallarm protects your APIs by inspecting their traffic. This page explains what happens to your data: where it is processed, what reaches Wallarm and why, who can access it, and which privacy laws apply.

You are the controller of the data in your traffic. Wallarm is a processor that handles it on your behalf under a Data Processing Agreement (DPA). For data Wallarm collects for its own purposes, such as website visitors, job applicants, and customer and vendor contacts, Wallarm is the controller. See the [Privacy Policy](https://www.wallarm.com/privacy-policy).

For short answers to common questions, see the [FAQ](#faq).

## Wallarm Node in your infrastructure

The Wallarm Node inspects your traffic. It works in-line, between clients and your servers, or Out-of-Band (OOB), on a copy of your traffic. You can host it yourself, or Wallarm can host it for you with Security Edge.

![Wallarm Node deployed in-line or Out-of-Band, in your environment or with Security Edge](../images/about-wallarm-waf/overview/data-privacy-node-deployment.png)

When you host the Wallarm Node yourself, it inspects your traffic on your own servers. The content of legitimate requests and responses stays in your infrastructure. The Node sends only the data listed in [Wallarm Cloud](#wallarm-cloud), over an encrypted connection (HTTPS).

!!! info "Check your subscription"
    If your subscription includes [Security Edge](#security-edge), Wallarm hosts the Node for you, and your traffic is inspected in Wallarm-run cloud regions. Check your subscription and read the [Security Edge](#security-edge) section.

Wallarm staff have no access to Wallarm Nodes you run in your own environment. Wallarm does not connect to them; the Node only connects out to the Wallarm Cloud.

The Node downloads its rules and settings from your Wallarm account. Anyone who can change those settings can change how the Node handles traffic and what it sends to the Cloud. That includes your users and Wallarm Technical Support in support mode, described in [who can access your data](#who-can-access-your-data). Every change is recorded in your [audit log](../user-guides/settings/audit-log.md).

## Wallarm Cloud

The Wallarm Cloud stores the security data that the Node sends, your settings, and your users' accounts. Your team works with this data in Wallarm Console.

### What the Node sends and how you control it

The Node collects data from the traffic it inspects. For the exact data and examples, see [Control over Export to Cloud](../admin-en/export-to-cloud.md). The Node sends the following data to the Wallarm Cloud:

* **Statistics and metadata.** The number of requests and attacks, their sources and targets, so that you can see traffic and attack trends. No request content.
* **Attacks and incidents.** Full details of each malicious request, so that you can investigate it. Legitimate requests are not sent.
* **Vulnerabilities found in traffic.** [Passive detection](detecting-vulnerabilities.md#passive-detection) sends the request and response in which it finds a vulnerability, so that you can confirm and fix it. The request and response can contain personal data. You can turn passive detection off.
* **API Sessions.** Metadata of each request, such as time, source IP address, endpoint, and response code, so that you can see each user session's requests in order. The Node also sends the values of the [context parameters](../api-sessions/setup.md#session-context) you choose, and you can hash them.
* **API Discovery.** The metadata of your APIs, used to build your API inventory: hosts and endpoint paths, names and data types of parameters, the response content type, and statistics. For MCP servers, the names and descriptions of their tools, prompts, resources, and arguments. Parameter values are not sent. See [details](../admin-en/export-to-cloud.md#api-discovery).
* **Leaked password checks.** To check whether a password has leaked, the Node sends only the first characters of its hash. See [credential stuffing detection](credential-stuffing.md).

Attack details are the data you are most likely to want to limit. You can mask them with two rules:

* **[Mask sensitive data](../user-guides/rules/sensitive-data-rule.md) rule.** Cuts the values of the request parts you choose, for an endpoint or an application. The values never leave your infrastructure.
* **Limit data export rule.** Keeps the structure of malicious requests, such as parameter names, and masks all values. Apply it to all traffic to stop exporting parameter values completely.

For all controls and examples, see [Control over Export to Cloud](../admin-en/export-to-cloud.md). Choosing and applying them is your part of the [shared responsibility for data](shared-responsibility.md).

### API Attack Surface Management

[API Attack Surface Management](../api-attack-surface/overview.md) (AASM) runs in the Wallarm Cloud. It needs no Node and has no access to your traffic or systems. AASM reads only what is publicly available: your public hosts in the domains and IP ranges you add, and public sources such as internet scan data. Its findings, including leaked keys or tokens found in public sources, are stored in your Wallarm Cloud so that you can review them.

### Integrations you set up

If you connect Wallarm to messengers, ticketing systems, or SIEM systems, Wallarm sends notifications and events to the destinations you choose. They can include attack details. You choose and control the receiving services. See [Integrations](../user-guides/settings/integrations/integrations-intro.md).

<!-- TODO: legal to decide how to arrange the where/who content (where data is stored, who can access it) next to the what/why/how content: keep it on this page or move it to a separate page linked from here. -->

### Where the Wallarm Cloud stores data

You choose the EU cloud or the US cloud when you sign up, and your data is stored in that cloud. Wallarm Cloud runs on third-party cloud providers (sub-processors):

* **EU cloud.** Data is stored in the Netherlands and Ireland.
* **US cloud.** Data is stored in the United States.

For where AI models run, see [AI models](#ai-models).

To get the list of sub-processors, contact your Wallarm account manager or [security@wallarm.com](mailto:security@wallarm.com).

Data is encrypted in transit with TLS. At rest, it is encrypted by the cloud providers that store it.

### Who can access your data

Only users you add to your Wallarm account can see your data in Wallarm Console. Each user has a [role](../user-guides/settings/users.md#user-roles) that limits what they can see and do. You can require [two-factor authentication](../user-guides/settings/users.md#managing-2fa) or connect [SAML single sign-on (SSO)](../admin-en/configuration-guides/sso/intro.md).

Wallarm staff access your data only to run and support the service. For example, **Technical Support** can open your Wallarm account in support mode to help you. Every action they take appears in your [audit log](../user-guides/settings/audit-log.md#actors) with **Technical support** as the actor.

## Security Edge

With [Security Edge](../installation/security-edge/overview.md), Wallarm hosts and runs the Node for you as an **Edge Node**, in the cloud regions you select. Your traffic is inspected there, outside your infrastructure. The Edge Node sends the Wallarm Cloud the same data as a self-hosted Node.

Security Edge keeps data in these places:

* **Edge Node, in the regions you select.** Requests and responses are held in memory while they are inspected. Large request bodies, and responses cached by [cache rules](../installation/security-edge/inline/cache-rules.md), are kept in temporary storage.
* **Wallarm operations monitoring.** A log entry for each request: client IP address, full URL with query parameters, `User-Agent` and `Referer` headers, and response code. Request bodies, cookies, and `Authorization` headers are not logged. Entries are deleted after 14 days.
* **Wallarm management systems, in the United States.** TLS certificates and private keys for your domains, [mTLS](../installation/security-edge/inline/mtls.md) client keys if you use them, and your Security Edge settings. They are deleted when you remove the deployment.

<!-- TODO: confirm the location of the management systems before publishing (also stated in the FAQ). -->

In addition to the Wallarm Cloud providers, Security Edge runs Edge Nodes on public cloud providers, in the regions you select.

Masking rules work with Security Edge too. Because the traffic is already outside your infrastructure, they hide values from Wallarm Console users rather than keep them in your network.

Only Wallarm engineers who run Security Edge can access Edge Nodes, through a VPN and single sign-on. Their actions are recorded in audit logs.

## AI models

Some Wallarm features use large language models (LLMs). They run on a cloud AI service in Wallarm's own cloud account: in Sweden for the EU Cloud and in the United States for the US Cloud.

* **AI analysis of security events.** AI agents review false positives, investigate unusual attacks, and write summaries. They receive attack details, including the values in the attacked parts of requests.
* **AI assistant in Wallarm Console.** It receives what you type in the chat.

## Regulations and compliance

**GDPR, UK GDPR, and Swiss FADP.** Wallarm meets its obligations as a processor under the EU General Data Protection Regulation (GDPR), the UK GDPR, and the Swiss Federal Act on Data Protection (FADP). They have no official certification, so the terms are set in the DPA that you sign with Wallarm. For transfers of personal data from the European Economic Area (EEA), the United Kingdom, or Switzerland to countries without an adequacy decision, the DPA uses the EU Standard Contractual Clauses (Module 2, controller to processor), with the UK International Data Transfer Addendum for UK data and the required adjustments for Swiss data.

To request the DPA, the list of sub-processors, or the SOC 2 Type II report (under a non-disclosure agreement), contact your Wallarm account manager or [security@wallarm.com](mailto:security@wallarm.com). For questions about personal data, contact [privacy@wallarm.com](mailto:privacy@wallarm.com).

<!-- TODO: link the DPA from the Terms once confirmed -->

## Retention and deletion

Wallarm keeps data in the Wallarm Cloud for the periods set in the [data retention policy](data-retention-policy.md). For Security Edge, see [Security Edge](#security-edge).

## FAQ

Each answer below is short and links to the section of this page with the details.

### Who is responsible for my data?

You are the controller of the data in your traffic. Wallarm is a processor that handles it on your behalf under a Data Processing Agreement (DPA). For data Wallarm collects for its own purposes, such as website visitors, job applicants, and customer and vendor contacts, Wallarm is the controller. See the [Privacy Policy](https://www.wallarm.com/privacy-policy). For the split of duties, see [Shared Responsibility for Clients' Data](shared-responsibility.md).

### Where is my traffic inspected?

Your traffic is inspected where the Wallarm Node runs: in your environment if you host the Node yourself, or in Wallarm-run cloud regions that you select if you use Security Edge. See [Wallarm Node in your infrastructure](#wallarm-node-in-your-infrastructure) and [Security Edge](#security-edge).

### What data reaches Wallarm?

Security data reaches Wallarm: details of attacks, statistics, and metadata of your APIs and sessions. The content of legitimate requests stays where the Node runs. For the full list, see [what the Node sends](#what-the-node-sends-and-how-you-control-it).

### How can I limit what reaches Wallarm?

Use rules to mask the values of the request parts you choose, or to export only the structure of malicious requests. See [what the Node sends and how you control it](#what-the-node-sends-and-how-you-control-it) and [Control over Export to Cloud](../admin-en/export-to-cloud.md).

### Where is my data stored?

Your data is stored in the Wallarm Cloud you choose when you sign up: the EU Cloud or the US Cloud. See [where the Wallarm Cloud stores data](#where-the-wallarm-cloud-stores-data). With Security Edge, some data is also kept in the United States, as described in [Security Edge](#security-edge).

<!-- TODO: keep or drop "United States" together with the management systems note in Security Edge. -->

### Which sub-processors does Wallarm use?

Wallarm runs on third-party cloud providers. To get the list of sub-processors, contact your Wallarm account manager or [security@wallarm.com](mailto:security@wallarm.com). See [where the Wallarm Cloud stores data](#where-the-wallarm-cloud-stores-data).

### Does Wallarm use AI models on my data?

Some features do. They run on a cloud AI service in Wallarm's own cloud account: in Sweden for the EU Cloud and in the United States for the US Cloud. See [AI models](#ai-models).

### Who can access my data?

Users you add to your Wallarm account can access your data, and so can Wallarm staff who run and support the service. Every action of Wallarm Technical Support in your account appears in your audit log. Wallarm staff have no access to Wallarm Nodes you run in your own environment. See [who can access your data](#who-can-access-your-data).

### Is my data encrypted?

Yes. Data is encrypted in transit with TLS. At rest, it is encrypted by the cloud providers that store it.

### Which laws apply?

The GDPR, the UK GDPR, and the Swiss FADP apply. See [regulations and compliance](#regulations-and-compliance).
