# Control over Export to Cloud

You can have full visibility and control over which data is exported from Wallarm node to Cloud. This article describes how to achieve this.

!!! info "Data privacy across Wallarm products"
    For where Wallarm processes and stores your data, who can access it, and which privacy laws apply, see [Data Privacy in Wallarm](../about-wallarm/data-privacy.md).

## Overview

!!! info "Shared responsibility"
    Being aware of what data is sent from node to Cloud and proper usage of tools controlling the safe transfer is your part of [shared responsibility for data safety](../about-wallarm/shared-responsibility.md).

This is what data is sent from Wallarm node to Cloud and how you can control it:

![Control over export to Cloud](../images/configuration-guides/control-export-to-cloud-diagram.png) <!--diagram source: https://www.figma.com/board/kG31Jsd7d4KdgGwF1UItUM/Digrams-for-Docs?node-id=1-471&t=Y819YzIYBbA8gfBa-4-->

| Where to | What for | What data | How to control |
| ----- | ----- | ----- | ----- |
| **Statistics and metadata** | To see your traffic - normal and malicious.| Number of requests, their sources and targets. No sensitive data ever. | <ul><li>Limit IP addresses allowed to request statistics</li></ul>[Details...](#statistics-and-metadata) |
| **Attacks, Incidents** | To analyze a security event and apply measures. | Full HTTP data of malicious request. | <ul><li>Mask sensitive data</li><li>Limit data export rules</li><li>Limited data export exceptions</li><li>Sensitive data types</li></ul>[Details...](#attacks-incidents) |
| **API Sessions** | To see full sequence of connected actions (session). | Request metadata + what you chose (context parameters). | <ul><li>Session context parameters (with hashing)</li></ul>[Details...](#api-sessions) |
| **API Discovery** | To see your actual and complete API inventory. | Hosts, endpoint paths, parameter names and statistics on them, response content type; for MCP servers, the names and descriptions of their primitives. | No need, it is safe. <br> [Details...](#api-discovery) |
| **Security Issues** | To see security flaws in your infrastructure. | Host name and endpoint address (URL) and parameter name with vulnerability. | No need, it is safe. <br> [Details...](#security-issues) |

## Statistics and metadata

**What the data from Wallarm node is sent for**: for you to see your traffic and Wallarm node activity on it:

* On the [dashboards](../user-guides/dashboards/threat-prevention.md) (statistics for normal vs. malicious traffic)
* Via the [statistics service](../admin-en/configure-statistics-service.md#usage) (statistics for traffic and node activity)
* All user activities (requests) in API Sessions (metadata only)

**What data is sent and how to control**

* As statistics, the info on number of requests, attacks, blocked requests, per-application information etc. is sent. It is metadata and always safe. However, you can still [limit IP addresses allowed to request statistics](../admin-en/configure-statistics-service.md#limiting-ip-addresses-allowed-to-request-statistics).
* In [API Sessions](../api-sessions/overview.md), metadata of all user activities (requests) is sent to the Cloud by default. It is metadata (time, source IP, target endpoint, response code, etc.) and is always safe. What actual data is sent additionally, you decide yourself.

## Attacks, Incidents

**What the data from Wallarm node is sent for**: for you to have all necessary information for analysis of the security event.

**What data is sent and how to control**

* In [Attacks](../user-guides/events/check-attack.md), you see information on all malicious requests ([input validation](../attacks-vulns-list.md#attack-types) attacks) and malicious behavior ([behavioral](../attacks-vulns-list.md#attack-types) attacks) registered by Wallarm, except incidents - they are displayed separately.
* [Incidents](../user-guides/events/check-incident.md) are attacks that successfully exploited the [security issue](../about-wallarm/detecting-vulnerabilities.md) (vulnerability) previously [detected](../about-wallarm/detecting-vulnerabilities.md#detection-methods) by Wallarm. These attacks were detected, but not blocked by Wallarm due to the current settings (`monitoring` [filtration mode](../admin-en/configure-wallarm-mode.md) or others). Information on an incident is the same as for an attack, plus a link to the security issue.
* For input validation attacks, full HTTP data of the malicious request is sent.

To control:

* [**Mask sensitive data**](../user-guides/rules/sensitive-data-rule.md): create rules of this type for your endpoints or applications to set which request point values should be cut before sending - values will never leave your security perimeter.
* [**Limit data export**](../user-guides/rules/limit-data-export-rule.md): create rules of this type for your endpoints or applications to avoid sending full malicious request data to the Cloud. When the rule is applied, the node preserves the request structure (parameter names and nesting) but masks the values, so parameter values never leave your security perimeter. "Keep headers" mode is available.

    !!! info "Behavior change in NGINX Node 6.12.4"
        Starting from NGINX Node 6.12.4, an applied **Limit data export** rule preserves the request structure (parameter names and nesting) and masks only the values. In earlier versions, the rule switched the matched traffic to metadata only — the node sent just the request method, URI, IP address, HTTP status code, request time, and the `Host` header, while the body, query parameters, and other headers were excluded from both requests and responses.
* **Limited data export exceptions**: if you forbade export to the Cloud with one or more **Limit data export** rules (for all traffic or for specific endpoints), add parameters-exceptions here - they will be exported in spite of restrictions.
* **Sensitive data types**: Wallarm's API Discovery can by default detect different types of sensitive data transferred by endpoints/parameters. You can modify the default rules and add your own. To mask detected sensitive data, create the [**Mask sensitive data**](../user-guides/rules/sensitive-data-rule.md) rule that API Discovery suggests, prefilled, for each parameter where it is found - see [Masking detected sensitive data](../api-discovery/sensitive-data.md#masking-detected-sensitive-data).
* **Combining methods**: for **Attacks** and **Incidents**, Wallarm never transmits parameter values except the ones of malicious requests. Even this can be disabled by **Limit data export** rules for all traffic or specific endpoints. If these restrictions make needed data unavailable, explicitly specify **limited data export exceptions** - parameters that you allow to export in spite of restrictions. This gives you necessary data and you stay in control: even if new sensitive parameters appear with time, they will never be exported until you allow that.

    Examples:

    * No rules or settings - parameter values are exported only for input validation attacks.
    * **Limit data export** for all traffic - no parameter values are ever exported; the node still sends the request structure (parameter names and nesting) with the values masked.
    * **Limit data export** for `example.com/customers/` - no parameter values are exported for this endpoint (including all sub-endpoints); only the masked request structure is sent.
    * **Limit data export** for `example.com/customers/` but `POST > JSON_DOC > HASH > users > name` parameter is in **Limited data export exceptions** - only the value of this parameter will be exported for `example.com/customers/`; for all other traffic, all parameter values for input validation attacks will be exported.
    * **Limit data export** for `example.com/customers/` but `POST > JSON_DOC > HASH > users > name` parameter is in **Limited data export exceptions**, and new parameter appears at this endpoint - its value will not be exported unless you add it to the exceptions explicitly.
    * There is no sense in adding anything in **Limited data export exceptions** unless you limit something with **Limit data export**.

## API Sessions

**What the data from Wallarm node is sent for**: for you to see full sequence of connected actions (session) targeting your applications.

**What data is sent and how to control**

* In [API Sessions](../api-sessions/overview.md), you see all requests (both legitimate and malicious) going through Wallarm Node to your applications.
* However, for each request, only its metadata is sent by default (time, source IP, target endpoint, response code).
* Additionally, parameters used for [grouping](../api-sessions/setup.md#session-grouping) requests into this session, along with their values, will be displayed.
* As all that info may not be informative enough, you add [extra parameters](../api-sessions/setup.md#session-context) to be displayed. With them, you will be able to understand what is happening. They will be sent to the Cloud along with values.

To control:

* [Session context parameters](../api-sessions/setup.md#session-context): add only **parameters you really need**. Note that some mitigation controls rely on session data and need some parameter values; such controls can [themselves](../api-sessions/setup.md#mitigation-controls) add extra parameters to the session.
* Use [hashing](../api-sessions/setup.md#data-protection) for the parameter values. Note that hashing transforms the actual value into an unreadable one - the presence of a parameter and a particular but unknown value will provide limited information for the analysis.

## API Discovery

**What the data from Wallarm node is sent for**: for you to see your actual and complete API inventory.

**What data is sent and how to control**

* Metadata of requests, based on which [API Discovery](../api-discovery/overview.md) builds and automatically updates the list of your API hosts and endpoints, for each endpoint - a list of its request and response parameters.
* What is sent:

    * Hosts and endpoint paths. A path includes the values of its path parameters: the node replaces numeric, UUID, and hex identifiers with placeholders, and sends other path segments as they are.
    * Names of request and response parameters, their data types, and statistics on them.
    * The value of the response `Content-Type` header.
    * For [MCP servers](../api-discovery/exploring.md#mcp-servers): the name (for resources, the URI or URI template), title, description, and MIME type of each tool, prompt, and resource; the name, title, description, and type of each argument; and the server version. The node takes them from the MCP server's own responses that list its primitives and from its initialization response.

* Wallarm does not send the values of request and response parameters to the Cloud.

## Security issues

**What the data from Wallarm node is sent for**: for you to see security flaws in your infrastructure that may be exploited by attackers.

**What data is sent and how to control**

* Security issues can be detected by [two methods](../about-wallarm/detecting-vulnerabilities.md#detection-methods) — passive detection and AASM. AASM is agentless and has no access to your traffic, so by design it exports no request data to the Cloud. Passive detection, on the other hand, runs on the Wallarm node and sends the entire request and response (including PII and other sensitive data) to the Cloud; it can be disabled if needed.
* All the other information related to security issues is calculated and formed on the Cloud side: problem description and mitigation recommendations, status history etc.
