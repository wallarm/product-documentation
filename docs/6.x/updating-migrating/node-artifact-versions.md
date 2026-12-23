[apifw-metrics]: ../admin-en/apifw-metrics.md

# NGINX Node Artifact Versions and Changelog

This document lists available  [versions](versioning-policy.md) of the [NGINX Wallarm Node](../installation/nginx-native-node-internals.md#nginx-node) 6.x in various form factors, helping you track releases and plan upgrades. For the NGINX versions supported by each release, see [NGINX Version Compatibility](../installation/nginx-compatibility.md).

--8<-- "../include/subscribe/changelog-nginx-node.md"

## All-in-one installer

Since version 4.10, installation and upgrading of Wallarm nodes is performed **only** with the [all-in-one installer](../installation/nginx/all-in-one.md). Manual upgrade with individual Linux packages is no longer supported.

History of all-in-one installer updates simultaneously applies to its x86_64 and ARM64 versions.

[How to migrate from DEB/RPM packages](nginx-modules.md)

[How to migrate from previous all-in-one installer version](all-in-one.md)

<!-- ### 6.5.0
new loggin variable wallarm_block_reason
new attack types in logging variables and search bars?
-->

### 6.13.12 (2026-12-17)

* Minor improvements to NGINX patch handling

### 6.13.11 (2026-12-16)

* No changes for this artifact

### 6.13.10 (2026-12-15)

* Added support for NGINX stable 1.30.9
* Added support for NGINX mainline 1.31.11
* Made optional the export of [`overlimit_res`](../user-guides/rules/configure-overlimit-res-detection.md) attack hits without other attacks in the request body
* Fixed security vulnerabilities:

    * [CVE-2026-137663](https://nvd.nist.gov/vuln/detail/CVE-2026-137663)
    * [CVE-2026-141128](https://nvd.nist.gov/vuln/detail/CVE-2026-141128)
    * [CVE-2026-141132](https://nvd.nist.gov/vuln/detail/CVE-2026-141132)
    * [CVE-2026-141133](https://nvd.nist.gov/vuln/detail/CVE-2026-141133)
    * [CVE-2026-141135](https://nvd.nist.gov/vuln/detail/CVE-2026-141135)
    * [CVE-2026-141138](https://nvd.nist.gov/vuln/detail/CVE-2026-141138)

### 6.13.9 (2026-11-30)

* No changes for this artifact

### 6.13.8 (2026-11-25)

* Added support for NGINX stable 1.30.8
* Added support for NGINX mainline 1.31.10
* Added support for NGINX Plus R37.3.1-1 and R37.0.9-1
* Added support for OpenResty 1.31.9.1

### 6.13.7 (2026-11-20)

* Fixed [API Sessions](../api-sessions/overview.md) grouping when the session key is a parameter masked by a sensitive data rule — the session ID is now calculated before masking
* Bumped Go version to 1.26.11
* Fixed security vulnerabilities:

    * [CVE-2026-111943](https://nvd.nist.gov/vuln/detail/CVE-2026-111943)
    * [CVE-2026-97054](https://nvd.nist.gov/vuln/detail/CVE-2026-97054)
    * [CVE-2026-114613](https://nvd.nist.gov/vuln/detail/CVE-2026-114613)

### 6.13.6 (2026-11-18)

* Added support for NGINX stable 1.30.7
* Added support for NGINX mainline 1.31.9
* Fixed security vulnerabilities:

    * [CVE-2026-123633](https://nvd.nist.gov/vuln/detail/CVE-2026-123633)
    * [CVE-2026-123007](https://nvd.nist.gov/vuln/detail/CVE-2026-123007)

### 6.13.5 (2026-11-06)

* Fixed security vulnerabilities:

    * [CVE-2026-78661](https://nvd.nist.gov/vuln/detail/CVE-2026-78661)
    * [CVE-2026-97045](https://nvd.nist.gov/vuln/detail/CVE-2026-97045)

### 6.13.4 (2026-10-26)

* Removed the distrusted eMudhra emSign root certificates (emSign Root CA - C1, emSign ECC Root CA - C3, and emSign ECC Root CA - G3) from the Node's bundled CA certificate store

### 6.13.3 (2026-10-23)

* Added support for NGINX stable 1.30.6
* Added support for NGINX mainline 1.31.7 and 1.31.8
* Bumped Go version to 1.26.9
* Fixed security vulnerabilities:

    * [GHSA-6q48-6c7w-9gw2](https://github.com/advisories/GHSA-6q48-6c7w-9gw2)
    * [CVE-2026-56851](https://nvd.nist.gov/vuln/detail/CVE-2026-56851)
    * [CVE-2026-78667](https://nvd.nist.gov/vuln/detail/CVE-2026-78667)
    * [CVE-2026-78669](https://nvd.nist.gov/vuln/detail/CVE-2026-78669)
    * [CVE-2026-97031](https://nvd.nist.gov/vuln/detail/CVE-2026-97031)
    * [CVE-2026-97687](https://nvd.nist.gov/vuln/detail/CVE-2026-97687)
    * [CVE-2026-97689](https://nvd.nist.gov/vuln/detail/CVE-2026-97689)
    * [CVE-2026-56866](https://nvd.nist.gov/vuln/detail/CVE-2026-56866)
    * [CVE-2026-78659](https://nvd.nist.gov/vuln/detail/CVE-2026-78659)
    * [CVE-2026-78660](https://nvd.nist.gov/vuln/detail/CVE-2026-78660)
    * [CVE-2026-78663](https://nvd.nist.gov/vuln/detail/CVE-2026-78663)
    * [CVE-2026-94439](https://nvd.nist.gov/vuln/detail/CVE-2026-94439)
    * [CVE-2026-94440](https://nvd.nist.gov/vuln/detail/CVE-2026-94440)
    * [CVE-2026-94448](https://nvd.nist.gov/vuln/detail/CVE-2026-94448)
    * [CVE-2026-97030](https://nvd.nist.gov/vuln/detail/CVE-2026-97030)
    * [CVE-2026-97032](https://nvd.nist.gov/vuln/detail/CVE-2026-97032)
    * [CVE-2026-97688](https://nvd.nist.gov/vuln/detail/CVE-2026-97688)

### 6.13.2 (2026-09-24)

* Fixed the per-message processing time limit for long-lived streams (WebSocket, gRPC, SSE)
* Added support for NGINX stable 1.30.5
* Added support for NGINX mainline 1.31.6
* Removed Debian 10 and 11 from the test suite as they reached end of life

### 6.13.1 (2026-08-27)

* Fixed security vulnerabilities:

    * [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821)
    * [CVE-2026-56862](https://nvd.nist.gov/vuln/detail/CVE-2026-56862)
    * [CVE-2026-56859](https://nvd.nist.gov/vuln/detail/CVE-2026-56859)
    * [CVE-2026-56853](https://nvd.nist.gov/vuln/detail/CVE-2026-56853)
    * [CVE-2026-46600](https://nvd.nist.gov/vuln/detail/CVE-2026-46600)
    * [CVE-2026-33818](https://nvd.nist.gov/vuln/detail/CVE-2026-33818)
    * [CVE-2026-56858](https://nvd.nist.gov/vuln/detail/CVE-2026-56858)
    * [CVE-2026-56860](https://nvd.nist.gov/vuln/detail/CVE-2026-56860)

### 6.13.0 (2026-07-29)

* Added support for NGINX stable 1.30.4
* Added support for NGINX mainline 1.31.3
* Added Server-Sent Events (SSE) response analysis, enabled by default and controlled by the [`wallarm_parse_sse`](../admin-en/configure-parameters-en.md#wallarm_parse_sse) directive, improving discovery of [MCP servers](../api-discovery/exploring.md#mcp-servers)
* Improved [DoS protection](../api-protection/dos-protection.md) mitigation control accuracy
* Fixed security vulnerabilities:

    * [CVE-2026-42533](https://nvd.nist.gov/vuln/detail/CVE-2026-42533)
    * [CVE-2026-56434](https://nvd.nist.gov/vuln/detail/CVE-2026-56434)
    * [CVE-2026-60005](https://nvd.nist.gov/vuln/detail/CVE-2026-60005)
    * [CVE-2026-7246](https://nvd.nist.gov/vuln/detail/CVE-2026-7246)
    * [GHSA-6v7p-g79w-8964](https://github.com/advisories/GHSA-6v7p-g79w-8964)

### 6.12.7 (2026-06-26)

* Added support for the latest Ubuntu, Alpine, and Oracle Linux distribution NGINX packages
* Added the [`wallarm_enable_mcp_global`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp_global) directive to enable or disable downloading MCP rules and schemas from the Wallarm Cloud (enabled by default)

### 6.12.6 (2026-06-22)

* Added support for NGINX stable 1.30.3
* Added support for NGINX mainline 1.31.2
* Improved [MCP (Model Context Protocol)](../api-discovery/exploring.md#mcp-servers) traffic analysis logging — the Node no longer produces excessive log output when there is no MCP traffic
* Fixed the [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821) vulnerability in [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.12.5 (2026-06-12)

* Added support for the latest Alpine and Debian/Ubuntu distribution NGINX package rebuilds shipping the upstream fix for [CVE-2026-49975](https://nvd.nist.gov/vuln/detail/CVE-2026-49975)
* Added support for NGINX Plus R37

### 6.12.4 (2026-06-04)

* Added support for NGINX stable 1.30.2
* Added support for NGINX mainline 1.31.1
* Added support for OpenResty 1.31.1.1
* Changed the [Limit data export](../admin-en/export-to-cloud.md) rule — when applied, the node now preserves the request structure (parameter names and nesting) and masks only the values, instead of switching the matched traffic to metadata only

### 6.12.3 (2026-05-25)

* Added BoringSSL compatibility — the Wallarm NGINX module can now run on BoringSSL-linked NGINX builds. [JA4 TLS fingerprinting](../admin-en/configure-parameters-en.md#wallarm_fingerprint) and encrypted upstream traffic to the postanalytics service are disabled when the build lacks the required symbols
* Fixed the HEX parser producing false detections on very short alphanumeric inputs such as two-character values
* Fixed HEX-encoded points in serialized requests causing parsing errors in the postanalytics service and [API Discovery](../api-discovery/overview.md)
* Fixed [API Discovery](../api-discovery/overview.md) inferring the wrong content type for responses — the value is now read from request-level metadata instead of the response `Content-Type` header
* Fixed gRPC and WebSocket responses being blocked on detected infoleaks

### 6.12.2 (2026-05-19)

* Added support for NGINX stable 1.30.1
* Added support for NGINX mainline 1.31.0

To mitigate the risk of the NGINX vulnerabilities [CVE-2026-42945](https://nvd.nist.gov/vuln/detail/CVE-2026-42945), [CVE-2026-42946](https://nvd.nist.gov/vuln/detail/CVE-2026-42946), [CVE-2026-40460](https://nvd.nist.gov/vuln/detail/CVE-2026-40460), [CVE-2026-42934](https://nvd.nist.gov/vuln/detail/CVE-2026-42934), and [CVE-2026-40701](https://nvd.nist.gov/vuln/detail/CVE-2026-40701), upgrade NGINX to stable 1.30.1 or mainline 1.31.0 and update Wallarm Node to 6.12.2.

### 6.12.1 (2026-05-12)

* Internal improvements

### 6.12.0 (2026-05-04)

* Added support for [MCP server discovery](../api-discovery/exploring.md#mcp-servers) in API Discovery
* Added support for [MCP Sessions](../api-sessions/mcp-sessions.md)
* Added [MCP mitigation controls](../agentic-ai/mcp-mitigation-controls.md): ACL policy, request verification, and tool input schema enforcement
* Added the [`wallarm_enable_mcp`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp) directive to enable or disable MCP traffic inspection (enabled by default)

    Set it to `off` to stop MCP processing on deployments that do not use MCP discovery and protection.
* Added HEX encoding attack detection — the Node now decodes and analyzes HEX-encoded payloads, improving protection against obfuscation-based bypass techniques
* Added per-tenant statistics and logging in [multi-tenant](../installation/multi-tenant/overview.md) deployments:

    * The [`wallarm_partner_client_uuid`](../admin-en/configure-parameters-en.md#wallarm_partner_client_uuid) directive now accepts an optional human-readable label
    * Two new NGINX variables (`$wallarm_partner_client_uuid`, `$wallarm_partner_client_label`) are available for use in [extended log formats](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)
    * The [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint now includes per-tenant traffic breakdown in both JSON and Prometheus output formats — per-application (`wallarm_*_per_app_total` metrics) and per-group (`wallarm_*_per_group_total` metrics) via the [`wallarm_status_group`](../admin-en/configure-parameters-en.md#wallarm_status_group) directive
* Added `?format=json` and `?format=prometheus` query parameter support to the [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint, allowing the output format to be overridden at request time
* Fixed [API Specification Enforcement](../api-specification-enforcement/overview.md) incorrectly reporting requests as "undefined endpoint" for OpenAPI specs that define a base path in the `servers` block
* Bumped Go version to 1.26.1

### 6.11.3 (2026-04-29)

* Added support for NGINX mainline 1.29.8
* Added support for NGINX stable 1.30.0
* Fixed intermittent errors in custom ruleset loading and GraphQL processing
* Fixed NGINX worker crash (signal 11) when serving [custom blocking pages](../admin-en/configuration-guides/configure-block-page-and-code.md) configured via file path while response header modification rules were active

### 6.11.2 (2026-03-27)

* Added compatibility with latest NGINX versions shipped by RHEL-based distros

### 6.11.1 (2026-03-25)

* Added support for NGINX stable 1.28.3
* Added support for NGINX mainline 1.29.7

### 6.11.0 (2026-03-25)

* Added [authentication flow detection](../api-discovery/authentication.md) in API Discovery — automatically identifies authentication methods used by each endpoint and highlights unauthenticated endpoints
* Fixed empty response (`000` status code) instead of [custom block page](../admin-en/configuration-guides/configure-block-page-and-code.md) when [`ngx_http_auth_request_module`](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html) is used
* Fixed the [GHSA-6g7g-w4f8-9c9x](https://github.com/advisories/GHSA-6g7g-w4f8-9c9x) vulnerability
* Bumped Go version to 1.26.1

### 6.10.3 (2026-03-16)

* Fixed a memory leak in the [API Specification Enforcement](../api-specification-enforcement/overview.md) component that caused steadily increasing memory consumption and eventual OOMKill pod restarts

### 6.10.2 (2026-03-10)

* Added new traffic metrics to the [`wallarm-status`](../admin-en/configure-statistics-service.md) statistics service: `bytes_blocked_in`, `bytes_blocked_out`, `bytes_blocked_by_acl_in`, and `bytes_blocked_by_acl_out`

    These counters track the volume of incoming and outgoing traffic in blocked requests, split by block reason (attack/overlimit/antibot vs. denylists). Available in JSON, Prometheus, and per-application split formats.
* Fixed a shared memory allocation bug in the statistics service initialization that could lead to data corruption under high load
* Fixed memory limit handling for **wcli** jobs
* Fixed security vulnerabilities:

    * [CVE-2025-68121](https://www.cve.org/CVERecord?id=CVE-2025-68121)
    * [CVE-2026-25646](https://www.cve.org/CVERecord?id=CVE-2026-25646)
    * [CVE-2025-61726](https://www.cve.org/CVERecord?id=CVE-2025-61726)

### 6.10.1 (2026-02-18)

* Added support for circular references in OpenAPI specifications uploaded for [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.10.0 (2026-02-09)

* Added support for OpenAPI v3 specifications with non-string (for example, integer) YAML keys in [API Specification Enforcement](../api-specification-enforcement/overview.md). This improves compatibility and prevents schema parsing failures
* Added support for NGINX stable 1.28.2
* Fixed an issue where the Node sent too many requests in a single batch to **wstore**, causing submission failures

### 6.9.0 (2026-01-15)

* Increased the frequency of session updates sent to the Wallarm Cloud. Sessions now appear in the UI faster, closer to real time
* Improved memory usage monitoring and prevention of resource exhaustion
* Added support for NGINX stable 1.28.1
* Fixed the [CVE-2026-21441](https://scout.docker.com/vulnerabilities/id/CVE-2026-21441) vulnerability

### 6.8.1 (2025-12-24)

* Fixed an issue where malformed fuzzing traffic could cause NGINX crashes, as observed in logs
* Added API token masking in Node logs to prevent sensitive data exposure

### 6.8.0 (2025-12-23)

* Bug fixes:
    * Fixed the issue where integers were not being masked when using the ["Mask sensitive data" rule](../user-guides/rules/sensitive-data-rule.md)
    * Fixed the issue where responses containing infoleak stamps were being blocked. Wallarm no longer blocks such responses, as doing so caused false detections and prevented rules from being edited
    * Fixed the issue where the [`wallarm_status` service statistics](../admin-en/configure-statistics-service.md) contained the outdated [`abnormal` metric](../admin-en/configure-statistics-service.md#usage), which was incorrectly increasing with each request. The metric and other outdated fields have been removed

### 6.7.3 (2025-12-11)

* Fixed an issue where large or overlapping denylisted IP ranges were not being blocked in Security Edge-hosted environments

### 6.7.1 (2025-11-17)

* Fixed `'error: no error'` when processing gRPC/WebSocket response attacks

### 6.7.0 (2025-11-05)

* Node installation now requires that no system user named `wallarm` exists
* Added support for Ubuntu 25.10 (Questing Quokka)
* Added support for CentOS 10 Stream
* Added support for Oracle Linux 10.x
* Added support for NGINX mainline 1.29.2 and 1.29.3
* Updated AlmaLinux 9 support to include the latest package updates
* Introduced JA4 fingerprinting in the [NGINX node](../installation/nginx-native-node-internals.md#nginx-node)

    JA4 fingerprints help detect threats and malicious clients based on TLS handshake characteristics. JA4 fingerprints are used as an additional factor when deciding to block a request.

    The feature is disabled by default. To enable it, add the following [NGINX directive](../admin-en/configure-parameters-en.md#wallarm_fingerprint) inside the `http` or `server` block:
    
    ```
    wallarm_fingerprint on;
    ```
    
* Introduced the `wallarm_fingerprint_ja4_raw` and `wallarm_fingerprint_ja4` variables to [configure extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node) when JA4 fingerprinting is enabled
* Improved Node initialization logs — added detailed information about component type, supported versions, error source, API endpoint, and Node UUID to simplify troubleshooting during the initialization stage
* Fixed the [CVE-2025-58188](https://www.cve.org/CVERecord?id=CVE-2025-58188) vulnerability
* Fixed the issue where the Node raised an error when a JWT token was sent in the `Authorization: Bearer` header
* Fixed invalid type error when editing automatically created rules for attacks detected in gRPC responses

### 6.6.1 (2025-10-16)

* Introduced support for OpenAPI 3.1 in the [API Specification Enforcement](../api-specification-enforcement/overview.md) feature — you can now upload specifications in version 3.1 format to compare traffic against them, identify mismatches, and mitigate related security risks
* Fixed the following vulnerabilities:
    
    * [CVE-2025-49796](https://nvd.nist.gov/vuln/detail/cve-2025-49796)
    * [CVE-2025-49794](https://nvd.nist.gov/vuln/detail/cve-2025-49794)
    * [CVE-2025-6021](https://nvd.nist.gov/vuln/detail/cve-2025-6021)
    * [CVE-2025-49795](https://nvd.nist.gov/vuln/detail/cve-2025-49795)
    * [CVE-2025-6170](https://nvd.nist.gov/vuln/detail/cve-2025-6170)

### 6.6.0 (2025-10-03)

* Changed the default **wstore** binding to IPv4 (`tcp4`), it now listens only on IPv4 instead of dual‑stack

    If your configuration uses `localhost` for **wstore**, update it to `127.0.0.1`.
* Introduced protocol selection (tcp, tcp4, tcp6) using the `WALLARM_WSTORE__SERVICE__PROTOCOL` environment variable, which can be set in `/opt/wallarm/env.list`

    The default value is `"tcp4"`.
* Fixed an issue where response context parameters configured in API Sessions were not uploaded to the Wallarm Cloud
* Introduced a new Prometheus metric [`wallarm_wcli_job_export_period`](../admin-en/wcli-metrics.md#wallarm_wcli_job_export_period) to track the average export delay for each wcli job (e.g., `reqexp`, `blkexp`, `botexp`)
* Introduced a new `$wallarm_mode` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable returns the final filtration mode applied to a malicious request, taking into account both local settings and those from the Wallarm Cloud (e.g., rules and mitigation controls) with their prioritization.
* Updated the wording on the [Wallarm-branded block page](../admin-en/configuration-guides/configure-block-page-and-code.md), the page now looks as follows:

    ![Wallarm blocking page](../images/configuration-guides/blocking-page-provided-by-wallarm-6.x.png)

### 6.5.3 (2026-09-14)

!!! note "Backport to the 6.5.x line"
    Released as a maintenance backport for the 6.5.x line after 6.13.x. It is listed here, next to 6.5.1, to keep the 6.5.x history together.

* Improved native syslog streaming

### 6.5.1 (2025-09-09)

* Added support for [blocking attackers by API sessions](../api-sessions/blocking.md)
* Added support for NGINX Plus R35
* Exposed [**wcli** Controller metrics endpoint](../admin-en/wcli-metrics.md) for external monitoring
* Relaxed content-type validation in [API Specification Enforcement](../api-specification-enforcement/overview.md): requests with image MIME types (`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/avif`, `image/heic`, `image/heif`, `image/bmp`, `image/tiff`, `image/svg+xml`) are no longer rejected
* Bumped Go version to 1.24
* Fixed the behavior of the [`wallarm_wstore_throttle_mode`](../admin-en/wstore-metrics.md#wallarm_wstore_throttle_mode) Prometheus metric, which previously did not return to the normal state (`0`) after throttling ended

### 6.4.1 (2025-08-07)

* Added [Prometheus metrics support](../admin-en/apifw-metrics.md) for API Specification Enforcement service operation (based on the built-in API Firewall service):

    * Enable with `APIFW_METRICS_ENABLED=true` in `/opt/wallarm/env.list`
    * Default endpoint: `:9010/metrics`
    * Host and endpoint name configurable via variables `APIFW_METRICS_HOST` and `APIFW_METRICS_ENDPOINT_NAME`

### 6.4.0 (2025-07-31)

* Introduced a new `wallarm_block_reason` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable adds information to the log on the reason for request blocking (detected attack, part of bot activity, denylist, etc.)
* Introduced the new [`wallarm_export_streams`](../admin-en/configure-parameters-en.md#wallarm_export_streams) Wallarm directive which controls whether the Node exports information about long-lived streaming connections to the internal postanalytics storage (wstore)

    By default, `wallarm_export_streams` is set to `off`. When enabled, the Node sends stream and message data to wstore, allowing [API Discovery](../api-discovery/overview.md) to build the API inventory and display gRPC/WebSocket endpoints in the Wallarm Console UI.
* Fixed the stuffed credentials export to the Cloud
* Improved GraphQL parser
* Bug fixes and internal improvements

### 6.3.1 (2025-07-23)

* Fixed memory leak

### 6.3.0 (2025-07-08)

* Added support for [file upload restriction policy](../api-protection/file-upload-restriction.md) via mitigation controls
* Added support for [unrestricted resource consumption](../attacks-vulns-list.md#unrestricted-resource-consumption) mitigation by [API Abuse Prevention](../api-abuse-prevention/overview.md)
* In rules, the separator used in [**xml_tag**](../user-guides/rules/request-processing.md#xml) values that combine a URI, namespace, and tag name has been changed from `:` to `|`
* Internal improvements
<!-- * [Node part only, no public announcement yet] Added support for SOAP-XML API Discovery
* [Node part only, no public announcement yet] Added support file upload restriction policy -->

### 6.2.1 (2025-06-23)

* Minor internal file structure change

### 6.2.0 (2025-06-20)

* Added support for [mitigation control-based](../api-protection/graphql-rule.md#mitigation-control-based-protection) **GraphQL API Protection**
* Optimized stream handling for gRPC traffic
* Added the `streams` and `messages` parameters to the [`/wallarm-status` service](../admin-en/configure-statistics-service.md) output to report the number of processed gRPC/WebSocket streams and messages
* Added support for [SSL/TLS and mTLS](../admin-en/installation-postanalytics-en.md#ssltls-and-mtls-between-the-nginx-wallarm-module-and-the-postanalytics-module) between the NGINX-Wallarm module and the postanalytics module when they are installed separately
* Fixed [wstore](../admin-en/wstore-metrics.md#metrics-endpoint) ports binding: now bound to `127.0.0.1` instead of `0.0.0.0`
* Minor bug fixes

### 6.1.0 (2025-05-09)

* Added support for [**enumeration**](../api-protection/enumeration-attack-protection.md) mitigation controls
* Added support for [**DoS protection**](../api-protection/dos-protection.md) mitigation control
* Bugfix: Attacks originating from allowlisted sources are no longer shown in the **Attacks** section
* wstore logs now include `"component": "wstore"` for easier identification

### 6.0.3 (2025-05-07)

* Added support for Amazon Linux 2
* Fixed the installation issues with custom NGINX

### 6.0.2 (2025-04-29)

* Added support for NGINX stable 1.28.0
* Added support for NGINX mainline 1.27.5

### 6.0.1 (2025-04-22)

* Fixed the [CVE-2024-56406](https://nvd.nist.gov/vuln/detail/CVE-2024-56406), [CVE-2025-31115](https://nvd.nist.gov/vuln/detail/CVE-2025-31115) vulnerabilities

### 6.0.0 (2025-04-03)

* Initial release 6.0, [see changelog](what-is-new.md)
* Added support for NGINX Plus R34

## Helm chart for Wallarm NGINX Ingress controller

[How to upgrade](ingress-controller.md)

### 6.13.12 (2026-12-17)

* Minor improvements to NGINX patch handling

### 6.13.11 (2026-12-16)

* No changes for this artifact

### 6.13.10 (2026-12-15)

* Backported fixes for NGINX security vulnerabilities to the bundled NGINX 1.27.1
* Made optional the export of [`overlimit_res`](../user-guides/rules/configure-overlimit-res-detection.md) attack hits without other attacks in the request body
* Fixed security vulnerabilities:

    * [CVE-2026-137663](https://nvd.nist.gov/vuln/detail/CVE-2026-137663)
    * [CVE-2026-141128](https://nvd.nist.gov/vuln/detail/CVE-2026-141128)
    * [CVE-2026-141132](https://nvd.nist.gov/vuln/detail/CVE-2026-141132)
    * [CVE-2026-141133](https://nvd.nist.gov/vuln/detail/CVE-2026-141133)
    * [CVE-2026-141135](https://nvd.nist.gov/vuln/detail/CVE-2026-141135)
    * [CVE-2026-141138](https://nvd.nist.gov/vuln/detail/CVE-2026-141138)
    * [CVE-2026-107493](https://nvd.nist.gov/vuln/detail/CVE-2026-107493)
    * [CVE-2026-107494](https://nvd.nist.gov/vuln/detail/CVE-2026-107494)
    * [CVE-2026-120666](https://nvd.nist.gov/vuln/detail/CVE-2026-120666)
    * [CVE-2026-121482](https://nvd.nist.gov/vuln/detail/CVE-2026-121482)
    * [CVE-2026-124709](https://nvd.nist.gov/vuln/detail/CVE-2026-124709)
    * [CVE-2026-84785](https://nvd.nist.gov/vuln/detail/CVE-2026-84785)
    * [CVE-2026-84786](https://nvd.nist.gov/vuln/detail/CVE-2026-84786)
    * [CVE-2026-85280](https://nvd.nist.gov/vuln/detail/CVE-2026-85280)

### 6.13.9 (2026-11-30)

* Fixed security vulnerabilities:

    * [CVE-2026-86138](https://nvd.nist.gov/vuln/detail/CVE-2026-86138)
    * [CVE-2026-86139](https://nvd.nist.gov/vuln/detail/CVE-2026-86139)
    * [CVE-2026-86140](https://nvd.nist.gov/vuln/detail/CVE-2026-86140)
    * [CVE-2026-86142](https://nvd.nist.gov/vuln/detail/CVE-2026-86142)
    * [CVE-2026-86143](https://nvd.nist.gov/vuln/detail/CVE-2026-86143)
    * [CVE-2026-11979](https://nvd.nist.gov/vuln/detail/CVE-2026-11979)

### 6.13.8 (2026-11-25)

* Added support for NGINX stable 1.30.8

### 6.13.7 (2026-11-20)

* Fixed [API Sessions](../api-sessions/overview.md) grouping when the session key is a parameter masked by a sensitive data rule — the session ID is now calculated before masking
* Bumped Go version to 1.26.11
* Fixed security vulnerabilities:

    * [CVE-2026-107496](https://nvd.nist.gov/vuln/detail/CVE-2026-107496)
    * [CVE-2026-111943](https://nvd.nist.gov/vuln/detail/CVE-2026-111943)
    * [CVE-2026-86144](https://nvd.nist.gov/vuln/detail/CVE-2026-86144)
    * [CVE-2026-88822](https://nvd.nist.gov/vuln/detail/CVE-2026-88822)
    * [CVE-2026-88823](https://nvd.nist.gov/vuln/detail/CVE-2026-88823)
    * [CVE-2026-95691](https://nvd.nist.gov/vuln/detail/CVE-2026-95691)
    * [CVE-2026-95692](https://nvd.nist.gov/vuln/detail/CVE-2026-95692)
    * [CVE-2026-97054](https://nvd.nist.gov/vuln/detail/CVE-2026-97054)

### 6.13.5 (2026-11-06)

* Fixed security vulnerabilities:

    * [CVE-2026-78661](https://nvd.nist.gov/vuln/detail/CVE-2026-78661)
    * [CVE-2026-97045](https://nvd.nist.gov/vuln/detail/CVE-2026-97045)

### 6.13.4 (2026-10-26)

* Removed the distrusted eMudhra emSign root certificates (emSign Root CA - C1, emSign ECC Root CA - C3, and emSign ECC Root CA - G3) from the Node's bundled CA certificate store
* Fixed security vulnerabilities:

    * [CVE-2026-92392](https://nvd.nist.gov/vuln/detail/CVE-2026-92392)
    * [CVE-2026-92388](https://nvd.nist.gov/vuln/detail/CVE-2026-92388)

### 6.13.3 (2026-10-23)

* Fixed security vulnerabilities:

    * [GHSA-6q48-6c7w-9gw2](https://github.com/advisories/GHSA-6q48-6c7w-9gw2)
    * [CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497)
    * [CVE-2026-56851](https://nvd.nist.gov/vuln/detail/CVE-2026-56851)
    * [CVE-2026-56852](https://nvd.nist.gov/vuln/detail/CVE-2026-56852)
    * [CVE-2026-78667](https://nvd.nist.gov/vuln/detail/CVE-2026-78667)
    * [CVE-2026-78669](https://nvd.nist.gov/vuln/detail/CVE-2026-78669)
    * [CVE-2026-97031](https://nvd.nist.gov/vuln/detail/CVE-2026-97031)
    * [CVE-2026-97687](https://nvd.nist.gov/vuln/detail/CVE-2026-97687)
    * [CVE-2026-97689](https://nvd.nist.gov/vuln/detail/CVE-2026-97689)
    * [CVE-2026-56866](https://nvd.nist.gov/vuln/detail/CVE-2026-56866)
    * [CVE-2026-78659](https://nvd.nist.gov/vuln/detail/CVE-2026-78659)
    * [CVE-2026-78660](https://nvd.nist.gov/vuln/detail/CVE-2026-78660)
    * [CVE-2026-78663](https://nvd.nist.gov/vuln/detail/CVE-2026-78663)
    * [CVE-2026-85091](https://nvd.nist.gov/vuln/detail/CVE-2026-85091)
    * [CVE-2026-94439](https://nvd.nist.gov/vuln/detail/CVE-2026-94439)
    * [CVE-2026-94440](https://nvd.nist.gov/vuln/detail/CVE-2026-94440)
    * [CVE-2026-94448](https://nvd.nist.gov/vuln/detail/CVE-2026-94448)
    * [CVE-2026-97030](https://nvd.nist.gov/vuln/detail/CVE-2026-97030)
    * [CVE-2026-97032](https://nvd.nist.gov/vuln/detail/CVE-2026-97032)
    * [CVE-2026-97688](https://nvd.nist.gov/vuln/detail/CVE-2026-97688)

### 6.13.2 (2026-09-24)

* Fixed the per-message processing time limit for long-lived streams (WebSocket, gRPC, SSE)
* Fixed security vulnerabilities:

    * [CVE-2026-9079](https://nvd.nist.gov/vuln/detail/CVE-2026-9079)
    * [CVE-2026-8925](https://nvd.nist.gov/vuln/detail/CVE-2026-8925)
    * [CVE-2026-19931](https://nvd.nist.gov/vuln/detail/CVE-2026-19931)
    * [CVE-2026-11856](https://nvd.nist.gov/vuln/detail/CVE-2026-11856)
    * [CVE-2026-10536](https://nvd.nist.gov/vuln/detail/CVE-2026-10536)
    * [CVE-2026-8927](https://nvd.nist.gov/vuln/detail/CVE-2026-8927)
    * [CVE-2026-8926](https://nvd.nist.gov/vuln/detail/CVE-2026-8926)
    * [CVE-2026-8924](https://nvd.nist.gov/vuln/detail/CVE-2026-8924)
    * [CVE-2026-18924](https://nvd.nist.gov/vuln/detail/CVE-2026-18924)
    * [CVE-2026-11564](https://nvd.nist.gov/vuln/detail/CVE-2026-11564)
    * [CVE-2026-82209](https://nvd.nist.gov/vuln/detail/CVE-2026-82209)
    * [CVE-2026-8286](https://nvd.nist.gov/vuln/detail/CVE-2026-8286)
    * [CVE-2026-9546](https://nvd.nist.gov/vuln/detail/CVE-2026-9546)
    * [CVE-2026-9545](https://nvd.nist.gov/vuln/detail/CVE-2026-9545)
    * [CVE-2026-8932](https://nvd.nist.gov/vuln/detail/CVE-2026-8932)
    * [CVE-2026-82208](https://nvd.nist.gov/vuln/detail/CVE-2026-82208)
    * [CVE-2026-80255](https://nvd.nist.gov/vuln/detail/CVE-2026-80255)
    * [CVE-2026-80231](https://nvd.nist.gov/vuln/detail/CVE-2026-80231)
    * [CVE-2026-80230](https://nvd.nist.gov/vuln/detail/CVE-2026-80230)
    * [CVE-2026-80229](https://nvd.nist.gov/vuln/detail/CVE-2026-80229)
    * [CVE-2026-12064](https://nvd.nist.gov/vuln/detail/CVE-2026-12064)
    * [CVE-2026-11586](https://nvd.nist.gov/vuln/detail/CVE-2026-11586)
    * [CVE-2026-11352](https://nvd.nist.gov/vuln/detail/CVE-2026-11352)
    * [CVE-2026-9547](https://nvd.nist.gov/vuln/detail/CVE-2026-9547)
    * [CVE-2026-13608](https://nvd.nist.gov/vuln/detail/CVE-2026-13608)
    * [CVE-2026-9080](https://nvd.nist.gov/vuln/detail/CVE-2026-9080)
    * [CVE-2026-8458](https://nvd.nist.gov/vuln/detail/CVE-2026-8458)

### 6.13.1 (2026-08-27)

* Fixed security vulnerabilities:

    * [CVE-2026-63073](https://nvd.nist.gov/vuln/detail/CVE-2026-63073)
    * [CVE-2026-75803](https://nvd.nist.gov/vuln/detail/CVE-2026-75803)
    * [CVE-2026-63076](https://nvd.nist.gov/vuln/detail/CVE-2026-63076)
    * [CVE-2026-63075](https://nvd.nist.gov/vuln/detail/CVE-2026-63075)
    * [CVE-2026-63072](https://nvd.nist.gov/vuln/detail/CVE-2026-63072)
    * [CVE-2026-54874](https://nvd.nist.gov/vuln/detail/CVE-2026-54874)
    * [CVE-2026-18798](https://nvd.nist.gov/vuln/detail/CVE-2026-18798)
    * [CVE-2026-14457](https://nvd.nist.gov/vuln/detail/CVE-2026-14457)
    * [CVE-2026-14456](https://nvd.nist.gov/vuln/detail/CVE-2026-14456)
    * [CVE-2026-63074](https://nvd.nist.gov/vuln/detail/CVE-2026-63074)
    * [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821)
    * [CVE-2026-56862](https://nvd.nist.gov/vuln/detail/CVE-2026-56862)
    * [CVE-2026-56859](https://nvd.nist.gov/vuln/detail/CVE-2026-56859)
    * [CVE-2026-56853](https://nvd.nist.gov/vuln/detail/CVE-2026-56853)
    * [CVE-2026-46600](https://nvd.nist.gov/vuln/detail/CVE-2026-46600)
    * [CVE-2026-42504](https://nvd.nist.gov/vuln/detail/CVE-2026-42504)
    * [CVE-2026-33818](https://nvd.nist.gov/vuln/detail/CVE-2026-33818)
    * [CVE-2026-27145](https://nvd.nist.gov/vuln/detail/CVE-2026-27145)
    * [CVE-2026-56858](https://nvd.nist.gov/vuln/detail/CVE-2026-56858)
    * [CVE-2026-56860](https://nvd.nist.gov/vuln/detail/CVE-2026-56860)
    * [CVE-2026-42507](https://nvd.nist.gov/vuln/detail/CVE-2026-42507)

### 6.13.0 (2026-07-29)

* Added Server-Sent Events (SSE) response analysis, enabled by default and controlled by the [`wallarm_parse_sse`](../admin-en/configure-parameters-en.md#wallarm_parse_sse) directive, improving discovery of [MCP servers](../api-discovery/exploring.md#mcp-servers)
* Improved [DoS protection](../api-protection/dos-protection.md) mitigation control accuracy

### 6.12.7 (2026-06-26)

* Added the [`wallarm_enable_mcp_global`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp_global) directive to enable or disable downloading MCP rules and schemas from the Wallarm Cloud (enabled by default)

### 6.12.6 (2026-06-22)

* Improved [MCP (Model Context Protocol)](../api-discovery/exploring.md#mcp-servers) traffic analysis logging — the Node no longer produces excessive log output when there is no MCP traffic
* Fixed the [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821) vulnerability in [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.12.5 (2026-06-12)

* Internal improvements

### 6.12.4 (2026-06-04)

* Changed the [Limit data export](../admin-en/export-to-cloud.md) rule — when applied, the node now preserves the request structure (parameter names and nesting) and masks only the values, instead of switching the matched traffic to metadata only

### 6.12.3 (2026-05-25)

* Added BoringSSL compatibility — the Wallarm NGINX module can now run on BoringSSL-linked NGINX builds. [JA4 TLS fingerprinting](../admin-en/configure-parameters-en.md#wallarm_fingerprint) and encrypted upstream traffic to the postanalytics service are disabled when the build lacks the required symbols
* Fixed the HEX parser producing false detections on very short alphanumeric inputs such as two-character values
* Fixed HEX-encoded points in serialized requests causing parsing errors in the postanalytics service and [API Discovery](../api-discovery/overview.md)
* Fixed [API Discovery](../api-discovery/overview.md) inferring the wrong content type for responses — the value is now read from request-level metadata instead of the response `Content-Type` header
* Fixed gRPC and WebSocket responses being blocked on detected infoleaks

### 6.12.2 (2026-05-19)

* Pulled in a curl/libcurl security patch from the Alpine base image: [CVE-2026-3805](https://nvd.nist.gov/vuln/detail/CVE-2026-3805).

### 6.12.1 (2026-05-12)

* Added optional human-readable label support to the [`nginx.ingress.kubernetes.io/wallarm-partner-client-uuid`](../admin-en/configure-kubernetes-en.md#ingress-annotations) annotation, aligning it with the [`wallarm_partner_client_uuid`](../admin-en/configure-parameters-en.md#wallarm_partner_client_uuid) directive (added in NGINX Node 6.12.0)

    Pass the UUID and label as a space-separated value: `"<UUID> <LABEL>"`.

### 6.12.0 (2026-05-04)

* Added support for [MCP server discovery](../api-discovery/exploring.md#mcp-servers) in API Discovery
* Added support for [MCP Sessions](../api-sessions/mcp-sessions.md)
* Added [MCP mitigation controls](../agentic-ai/mcp-mitigation-controls.md): ACL policy, request verification, and tool input schema enforcement
* Added the [`wallarm_enable_mcp`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp) directive to enable or disable MCP traffic inspection (enabled by default)

    Set it to `off` to stop MCP processing on deployments that do not use MCP discovery and protection.
* Added HEX encoding attack detection — the Node now decodes and analyzes HEX-encoded payloads, improving protection against obfuscation-based bypass techniques
* Added per-tenant statistics and logging in [multi-tenant](../installation/multi-tenant/overview.md) deployments:

    * The [`wallarm_partner_client_uuid`](../admin-en/configure-parameters-en.md#wallarm_partner_client_uuid) directive now accepts an optional human-readable label
    * Two new NGINX variables (`$wallarm_partner_client_uuid`, `$wallarm_partner_client_label`) are available for use in [extended log formats](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)
    * The [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint now includes per-tenant traffic breakdown in both JSON and Prometheus output formats — per-application (`wallarm_*_per_app_total` metrics) and per-group (`wallarm_*_per_group_total` metrics) via the [`wallarm_status_group`](../admin-en/configure-parameters-en.md#wallarm_status_group) directive
* Added `?format=json` and `?format=prometheus` query parameter support to the [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint, allowing the output format to be overridden at request time
* Fixed [API Specification Enforcement](../api-specification-enforcement/overview.md) incorrectly reporting requests as "undefined endpoint" for OpenAPI specs that define a base path in the `servers` block
* Bumped Go version to 1.26.1
* Fixed security vulnerabilities:

    * [CVE-2026-33810](https://www.cve.org/CVERecord?id=CVE-2026-33810)
    * [CVE-2026-32283](https://www.cve.org/CVERecord?id=CVE-2026-32283)
    * [CVE-2026-32281](https://www.cve.org/CVERecord?id=CVE-2026-32281)
    * [CVE-2026-32280](https://www.cve.org/CVERecord?id=CVE-2026-32280)
    * [CVE-2026-32282](https://www.cve.org/CVERecord?id=CVE-2026-32282)
    * [CVE-2026-32289](https://www.cve.org/CVERecord?id=CVE-2026-32289)
    * [CVE-2026-32288](https://www.cve.org/CVERecord?id=CVE-2026-32288)

### 6.11.3 (2026-04-29)

* Fixed intermittent errors in custom ruleset loading and GraphQL processing
* Fixed NGINX worker crash (signal 11) when serving [custom blocking pages](../admin-en/configuration-guides/configure-block-page-and-code.md) configured via file path while response header modification rules were active

### 6.11.2 (2026-03-27)

* Internal improvements

### 6.11.1 (2026-03-25)

* Added [authentication flow detection](../api-discovery/authentication.md) in API Discovery — automatically identifies authentication methods used by each endpoint and highlights unauthenticated endpoints
* Upgraded to Community Ingress NGINX Controller version [1.15.0](https://github.com/kubernetes/ingress-nginx/releases/tag/controller-v1.15.0), aligning with the upstream Helm chart version 4.15.0

    The underlying NGINX has been updated to 1.27.1 and the base Alpine image to 3.23.3.

    Supported Kubernetes versions are now 1.31–1.35.
* Fixed empty response (`000` status code) instead of [custom block page](../admin-en/configuration-guides/configure-block-page-and-code.md) when [`ngx_http_auth_request_module`](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html) is used
* Fixed the [GHSA-6g7g-w4f8-9c9x](https://github.com/advisories/GHSA-6g7g-w4f8-9c9x) vulnerability
* Bumped Go version to 1.26.1

### 6.10.3 (2026-03-16)

* Fixed a memory leak in the [API Specification Enforcement](../api-specification-enforcement/overview.md) component that caused steadily increasing memory consumption and eventual OOMKill pod restarts

### 6.10.2 (2026-03-10)

* Added new traffic metrics to the [`wallarm-status`](../admin-en/configure-statistics-service.md) statistics service: `bytes_blocked_in`, `bytes_blocked_out`, `bytes_blocked_by_acl_in`, and `bytes_blocked_by_acl_out`

    These counters track the volume of incoming and outgoing traffic in blocked requests, split by block reason (attack/overlimit/antibot vs. denylists). Available in JSON, Prometheus, and per-application split formats.
* Fixed a shared memory allocation bug in the statistics service initialization that could lead to data corruption under high load
* Fixed memory limit handling for **wcli** jobs
* Fixed security vulnerabilities:

    * [CVE-2025-68121](https://www.cve.org/CVERecord?id=CVE-2025-68121)
    * [CVE-2026-25646](https://www.cve.org/CVERecord?id=CVE-2026-25646)
    * [CVE-2025-61726](https://www.cve.org/CVERecord?id=CVE-2025-61726)

### 6.10.1 (2026-02-18)

* Added support for circular references in OpenAPI specifications uploaded for [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.10.0 (2026-02-09)

* Added support for OpenAPI v3 specifications with non-string (for example, integer) YAML keys in [API Specification Enforcement](../api-specification-enforcement/overview.md). This improves compatibility and prevents schema parsing failures
* Fixed an issue where the Node sent too many requests in a single batch to **wstore**, causing submission failures

### 6.9.0 (2026-01-15)

* Increased the frequency of session updates sent to the Wallarm Cloud. Sessions now appear in the UI faster, closer to real time
* Improved memory usage monitoring and prevention of resource exhaustion
* Fixed the [CVE-2026-21441](https://scout.docker.com/vulnerabilities/id/CVE-2026-21441) vulnerability

### 6.8.1 (2025-12-24)

* Fixed an issue where malformed fuzzing traffic could cause NGINX crashes, as observed in logs
* Added API token masking in Node logs to prevent sensitive data exposure

### 6.8.0 (2025-12-23)

* Bug fixes:
    * Fixed the issue where integers were not being masked when using the ["Mask sensitive data" rule](../user-guides/rules/sensitive-data-rule.md)
    * Fixed the issue where responses containing infoleak stamps were being blocked. Wallarm no longer blocks such responses, as doing so caused false detections and prevented rules from being edited
    * Fixed the issue where the [`wallarm_status` service statistics](../admin-en/configure-statistics-service.md) contained the outdated [`abnormal` metric](../admin-en/configure-statistics-service.md#usage), which was incorrectly increasing with each request. The metric and other outdated fields have been removed

### 6.7.3 (2025-12-11)

* Fixed an issue where large or overlapping denylisted IP ranges were not being blocked in Security Edge-hosted environments

### 6.7.1 (2025-11-17)

* Fixed YAML indentation issue causing Helm deployment to fail when postanalytics was configured as a DaemonSet
* Fixed `'error: no error'` when processing gRPC/WebSocket response attacks

### 6.7.0 (2025-11-05)

* Updated Community Ingress NGINX Controller 1.11.8 support to align with the latest upstream updates
* Introduced JA4 fingerprinting in the [NGINX node](../installation/nginx-native-node-internals.md#nginx-node)

    JA4 fingerprints help detect threats and malicious clients based on TLS handshake characteristics. JA4 fingerprints are used as an additional factor when deciding to block a request.

    The feature is disabled by default. To enable it, add the following [NGINX directive](../admin-en/configure-parameters-en.md#wallarm_fingerprint) inside the `http` or `server` block:
    
    ```
    wallarm_fingerprint on;
    ```
    
* Introduced the `wallarm_fingerprint_ja4_raw` and `wallarm_fingerprint_ja4` variables to [configure extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node) when JA4 fingerprinting is enabled
* Improved Node initialization logs — added detailed information about component type, supported versions, error source, API endpoint, and Node UUID to simplify troubleshooting during the initialization stage
* Updated default values for **wcli** Controller metrics:

    * [`controller.wallarm.wcliPostanalytics.metrics.enabled : true`](../admin-en/configure-kubernetes-en.md#controllerwallarmwclipostanalyticsmetricsenabled)
    * [`controller.wallarm.wcliPostanalytics.metrics.port : 9003`](../admin-en/configure-kubernetes-en.md#controllerwallarmwclipostanalyticsmetricsport)
    * [`controller.wallarm.wcliPostanalytics.metrics.host : ":9003"`](../admin-en/configure-kubernetes-en.md#controllerwallarmwclipostanalyticsmetricshost)

* Switched to native HTTP readiness and liveness probes for the **wstore** component
* Fixed the following vulnerabilities:

    * [CVE-2025-58187](https://nvd.nist.gov/vuln/detail/CVE-2025-58187)
    * [CVE-2025-58188](https://www.cve.org/CVERecord?id=CVE-2025-58188)
    * [CVE-2025-31498](https://nvd.nist.gov/vuln/detail/CVE-2025-31498)
* Fixed the issue where the Node raised an error when a JWT token was sent in the `Authorization: Bearer` header
* Fixed invalid type error when editing automatically created rules for attacks detected in gRPC responses

### 6.6.2 (2025-10-16)

* Introduced support for OpenAPI 3.1 in the [API Specification Enforcement](../api-specification-enforcement/overview.md) feature — you can now upload specifications in version 3.1 format to compare traffic against them, identify mismatches, and mitigate related security risks
* Fixed the following vulnerabilities:
    
    * [CVE-2025-49796](https://nvd.nist.gov/vuln/detail/cve-2025-49796)
    * [CVE-2025-49794](https://nvd.nist.gov/vuln/detail/cve-2025-49794)
    * [CVE-2025-6021](https://nvd.nist.gov/vuln/detail/cve-2025-6021)
    * [CVE-2025-49795](https://nvd.nist.gov/vuln/detail/cve-2025-49795)
    * [CVE-2025-6170](https://nvd.nist.gov/vuln/detail/cve-2025-6170)

### 6.6.1 (2025-10-08)

* Fixed the postanalytics (wstore) liveness probe to align with the `serviceProtocol` setting

    When `serviceProtocol` is set to `tcp4`, the probe now explicitly uses IPv4, preventing restarts for dual-stack/IPv6 clusters.

### 6.6.0 (2025-10-03)

* Changed the default **wstore** binding to IPv4 (`tcp4`), it now listens only on IPv4 instead of dual‑stack
* Introduced protocol selection (tcp, tcp4, tcp6) in Ingress values ([`controller.wallarm.postanalytics.serviceProtocol`](../admin-en/configure-kubernetes-en.md#controllerwallarmpostanalyticsserviceprotocol))

    The default value is `"tcp4"`.
* Changed the default value of [`controller.wallarm.postanalytics.serviceAddress`](../admin-en/configure-kubernetes-en.md#controllerwallarmpostanalyticsserviceaddress) to `"0.0.0.0:3313"`
    
    This allows IPv4 traffic only. If you are using a custom value, make sure it matches the selected `controller.wallarm.postanalytics.serviceProtocol`.
* Fixed an issue where response context parameters configured in API Sessions were not uploaded to the Wallarm Cloud
* Introduced a new Prometheus metric `wallarm_wcli_job_export_lag` to track the average export delay for each wcli job (e.g., `reqexp`, `blkexp`, `botexp`)
* Introduced a new `wallarm_mode` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable returns the final filtration mode applied to a malicious request, taking into account both local settings and those from the Wallarm Cloud (e.g., rules and mitigation controls) with their prioritization.
* Updated the wording on the [Wallarm-branded block page](../admin-en/configuration-guides/configure-block-page-and-code.md), the page now looks as follows:

    ![Wallarm blocking page](../images/configuration-guides/blocking-page-provided-by-wallarm-6.x.png)
* Fixed the following vulnerabilities:

    * [CVE-2025-9230](https://nvd.nist.gov/vuln/detail/CVE-2025-9230)
    * [CVE-2025-9231](https://nvd.nist.gov/vuln/detail/CVE-2025-9231)
    * [CVE-2025-9232](https://nvd.nist.gov/vuln/detail/CVE-2025-9232)
    * [CVE-2025-50181](https://nvd.nist.gov/vuln/detail/CVE-2025-50181)
    * [CVE-2025-50182](https://nvd.nist.gov/vuln/detail/CVE-2025-50182)
    * [CVE-2024-47081](https://nvd.nist.gov/vuln/detail/CVE-2025-47081)
    * [CVE-2025-9086](https://nvd.nist.gov/vuln/detail/CVE-2025-9086)
    * [CVE-2025-10148](https://nvd.nist.gov/vuln/detail/CVE-2025-10148)
    * [CVE-2025-22872](https://nvd.nist.gov/vuln/detail/CVE-2025-22872)

### 6.5.1 (2025-09-09)

* Added support for [blocking attackers by API sessions](../api-sessions/blocking.md)
* Added [Prometheus metrics support](../admin-en/apifw-metrics.md) for API Specification Enforcement service operation (based on the built-in API Firewall service)

    Metrics are disabled by default and can be enabled through the new [`controller.wallarm.apiFirewall.metrics.*`](../admin-en/configure-kubernetes-en.md#controllerwallarmapifirewallmetrics) values.
* Exposed [**wcli** Controller metrics endpoint](../admin-en/wcli-metrics.md) for external monitoring
* Relaxed content-type validation in [API Specification Enforcement](../api-specification-enforcement/overview.md): requests with image MIME types (`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/avif`, `image/heic`, `image/heif`, `image/bmp`, `image/tiff`, `image/svg+xml`) are no longer rejected
* Bumped Go version to 1.24
* Fixed the behavior of the [`wallarm_wstore_throttle_mode`](../admin-en/wstore-metrics.md#wallarm_wstore_throttle_mode) Prometheus metric, which previously did not return to the normal state (`0`) after throttling ended
* Upgraded to Community Ingress NGINX Controller version 1.11.8, aligning with the upstream Helm chart version 4.11.8 and Alpine version 3.22.0
* Fixed the [CVE-2025-5399](https://nvd.nist.gov/vuln/detail/CVE-2025-5399) and [CVE-2025-22872](https://nvd.nist.gov/vuln/detail/CVE-2025-22872) vulnerabilities due to the upstream upgrade

### 6.4.0 (2025-07-31)

* Introduced a new `wallarm_block_reason` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable adds information to the log on the reason for request blocking (detected attack, part of bot activity, denylist, etc.)
* Introduced the new [`wallarm_export_streams`](../admin-en/configure-parameters-en.md#wallarm_export_streams) Wallarm directive which controls whether the Node exports information about long-lived streaming connections to the internal postanalytics storage (wstore)

    By default, `wallarm_export_streams` is set to `off`. When enabled, the Node sends stream and message data to wstore, allowing [API Discovery](../api-discovery/overview.md) to build the API inventory and display gRPC/WebSocket endpoints in the Wallarm Console UI.
* Fixed the stuffed credentials export to the Cloud
* Improved GraphQL parser
* Bug fixes and internal improvements

### 6.3.1 (2025-07-23)

* Fixed memory leak

### 6.3.0 (2025-07-08)

* Added support for [file upload restriction policy](../api-protection/file-upload-restriction.md) via mitigation controls
* Added support for [unrestricted resource consumption](../attacks-vulns-list.md#unrestricted-resource-consumption) mitigation by [API Abuse Prevention](../api-abuse-prevention/overview.md)
* Added the [`validation.forbidDangerousAnnotations`](../admin-en/configure-kubernetes-en.md#validationforbiddangerousannotations) chart value to toggle the CEL rule that blocks the dangerous `server-snippet` and `configuration-snippet` annotations

    By default, it is set to `false` - dangerous annotations are not blocked.

    Behavior in Node 6.2.0- is unchanged (annotations are blocked by default when `validation.enableCel` is `true`).
* Added support for the [`controller.wallarm.postanalytics.serviceAddress`](../admin-en/configure-kubernetes-en.md#controllerwallarmpostanalyticsserviceaddress) parameter to customize the address and port for incoming **wstore** connections
* In rules, the separator used in [**xml_tag**](../user-guides/rules/request-processing.md#xml) values that combine a URI, namespace, and tag name has been changed from `:` to `|`
* Internal improvements

### 6.2.0 (2025-06-20)

* Added support for [mitigation control-based](../api-protection/graphql-rule.md#mitigation-control-based-protection) **GraphQL API Protection**
* Optimized stream handling for gRPC traffic
* Optimized stream handling for gRPC traffic
* Added the `streams` and `messages` parameters to the [`/wallarm-status` service](../admin-en/configure-statistics-service.md) output to report the number of processed gRPC/WebSocket streams and messages
* Added support for [SSL/TLS and mTLS](../admin-en/configure-kubernetes-en.md#controllerwallarmpostanalyticstls) between the Filtering Node and the postanalytics module
* Split the unified `controller.wallarm.wcli` component in `values.yaml` into 2 separately [configurable units](../admin-en/configure-kubernetes-en.md): `wcliController` and `wcliPostanalytics`, allowing fine-grained control over containers
* Minor bug fixes

### 6.1.0 (2025-05-09)

* Bugfix: Attacks originating from allowlisted sources are no longer shown in the **Attacks** section
* wstore logs now include `"component": "wstore"` for easier identification

### 6.0.2 (2025-04-25)

* Added the [`validation.enableCel`](../admin-en/configure-kubernetes-en.md#validationenablecel) parameter to enable validation of Ingress resources via Validating Admission Policies

### 6.0.1 (2025-04-22)

* Fixed the [CVE-2025-22871](https://nvd.nist.gov/vuln/detail/CVE-2025-22871) vulnerability

### 6.0.0 (2025-04-03)

* Initial release 6.0, [see changelog](what-is-new.md)

## Helm chart for Sidecar

[How to upgrade](sidecar-proxy.md)

### 6.13.12 (2026-12-17)

* Minor improvements to NGINX patch handling

### 6.13.11 (2026-12-16)

* No changes for this artifact

### 6.13.10 (2026-12-15)

* Added support for NGINX stable 1.30.9
* Made optional the export of [`overlimit_res`](../user-guides/rules/configure-overlimit-res-detection.md) attack hits without other attacks in the request body
* Fixed security vulnerabilities:

    * [CVE-2026-137663](https://nvd.nist.gov/vuln/detail/CVE-2026-137663)
    * [CVE-2026-141128](https://nvd.nist.gov/vuln/detail/CVE-2026-141128)
    * [CVE-2026-141132](https://nvd.nist.gov/vuln/detail/CVE-2026-141132)
    * [CVE-2026-141133](https://nvd.nist.gov/vuln/detail/CVE-2026-141133)
    * [CVE-2026-141135](https://nvd.nist.gov/vuln/detail/CVE-2026-141135)
    * [CVE-2026-141138](https://nvd.nist.gov/vuln/detail/CVE-2026-141138)
    * [CVE-2026-107493](https://nvd.nist.gov/vuln/detail/CVE-2026-107493)
    * [CVE-2026-107494](https://nvd.nist.gov/vuln/detail/CVE-2026-107494)
    * [CVE-2026-120666](https://nvd.nist.gov/vuln/detail/CVE-2026-120666)
    * [CVE-2026-121482](https://nvd.nist.gov/vuln/detail/CVE-2026-121482)
    * [CVE-2026-124709](https://nvd.nist.gov/vuln/detail/CVE-2026-124709)
    * [CVE-2026-84785](https://nvd.nist.gov/vuln/detail/CVE-2026-84785)
    * [CVE-2026-84786](https://nvd.nist.gov/vuln/detail/CVE-2026-84786)
    * [CVE-2026-140044](https://nvd.nist.gov/vuln/detail/CVE-2026-140044)

### 6.13.9 (2026-11-30)

* Fixed security vulnerabilities:

    * [CVE-2026-86138](https://nvd.nist.gov/vuln/detail/CVE-2026-86138)
    * [CVE-2026-86139](https://nvd.nist.gov/vuln/detail/CVE-2026-86139)
    * [CVE-2026-86140](https://nvd.nist.gov/vuln/detail/CVE-2026-86140)
    * [CVE-2026-86142](https://nvd.nist.gov/vuln/detail/CVE-2026-86142)
    * [CVE-2026-86143](https://nvd.nist.gov/vuln/detail/CVE-2026-86143)
    * [CVE-2026-11979](https://nvd.nist.gov/vuln/detail/CVE-2026-11979)
    * [CVE-2026-124709](https://nvd.nist.gov/vuln/detail/CVE-2026-124709)

### 6.13.8 (2026-11-25)

* Added support for NGINX stable 1.30.8

### 6.13.5 (2026-11-06)

* Fixed security vulnerabilities:

    * [CVE-2026-78661](https://nvd.nist.gov/vuln/detail/CVE-2026-78661)
    * [CVE-2026-97045](https://nvd.nist.gov/vuln/detail/CVE-2026-97045)

### 6.13.4 (2026-10-26)

* Removed the distrusted eMudhra emSign root certificates (emSign Root CA - C1, emSign ECC Root CA - C3, and emSign ECC Root CA - G3) from the Node's bundled CA certificate store
* Fixed security vulnerabilities:

    * [CVE-2026-92392](https://nvd.nist.gov/vuln/detail/CVE-2026-92392)
    * [CVE-2026-92388](https://nvd.nist.gov/vuln/detail/CVE-2026-92388)

### 6.13.3 (2026-10-23)

* Fixed security vulnerabilities:

    * [GHSA-6q48-6c7w-9gw2](https://github.com/advisories/GHSA-6q48-6c7w-9gw2)
    * [CVE-2026-103111](https://nvd.nist.gov/vuln/detail/CVE-2026-103111)
    * [CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497)
    * [CVE-2026-56851](https://nvd.nist.gov/vuln/detail/CVE-2026-56851)
    * [CVE-2026-78667](https://nvd.nist.gov/vuln/detail/CVE-2026-78667)
    * [CVE-2026-78669](https://nvd.nist.gov/vuln/detail/CVE-2026-78669)
    * [CVE-2026-97031](https://nvd.nist.gov/vuln/detail/CVE-2026-97031)
    * [CVE-2026-97687](https://nvd.nist.gov/vuln/detail/CVE-2026-97687)
    * [CVE-2026-97689](https://nvd.nist.gov/vuln/detail/CVE-2026-97689)
    * [CVE-2026-56866](https://nvd.nist.gov/vuln/detail/CVE-2026-56866)
    * [CVE-2026-78659](https://nvd.nist.gov/vuln/detail/CVE-2026-78659)
    * [CVE-2026-78660](https://nvd.nist.gov/vuln/detail/CVE-2026-78660)
    * [CVE-2026-78663](https://nvd.nist.gov/vuln/detail/CVE-2026-78663)
    * [CVE-2026-85091](https://nvd.nist.gov/vuln/detail/CVE-2026-85091)
    * [CVE-2026-94439](https://nvd.nist.gov/vuln/detail/CVE-2026-94439)
    * [CVE-2026-94440](https://nvd.nist.gov/vuln/detail/CVE-2026-94440)
    * [CVE-2026-94448](https://nvd.nist.gov/vuln/detail/CVE-2026-94448)
    * [CVE-2026-97030](https://nvd.nist.gov/vuln/detail/CVE-2026-97030)
    * [CVE-2026-97032](https://nvd.nist.gov/vuln/detail/CVE-2026-97032)
    * [CVE-2026-97688](https://nvd.nist.gov/vuln/detail/CVE-2026-97688)

### 6.13.2 (2026-09-24)

* Fixed the per-message processing time limit for long-lived streams (WebSocket, gRPC, SSE)
* Fixed security vulnerabilities:

    * [CVE-2026-9079](https://nvd.nist.gov/vuln/detail/CVE-2026-9079)
    * [CVE-2026-8925](https://nvd.nist.gov/vuln/detail/CVE-2026-8925)
    * [CVE-2026-19931](https://nvd.nist.gov/vuln/detail/CVE-2026-19931)
    * [CVE-2026-11856](https://nvd.nist.gov/vuln/detail/CVE-2026-11856)
    * [CVE-2026-10536](https://nvd.nist.gov/vuln/detail/CVE-2026-10536)
    * [CVE-2026-8927](https://nvd.nist.gov/vuln/detail/CVE-2026-8927)
    * [CVE-2026-8926](https://nvd.nist.gov/vuln/detail/CVE-2026-8926)
    * [CVE-2026-8924](https://nvd.nist.gov/vuln/detail/CVE-2026-8924)
    * [CVE-2026-18924](https://nvd.nist.gov/vuln/detail/CVE-2026-18924)
    * [CVE-2026-11564](https://nvd.nist.gov/vuln/detail/CVE-2026-11564)
    * [CVE-2026-82209](https://nvd.nist.gov/vuln/detail/CVE-2026-82209)
    * [CVE-2026-8286](https://nvd.nist.gov/vuln/detail/CVE-2026-8286)
    * [CVE-2026-9546](https://nvd.nist.gov/vuln/detail/CVE-2026-9546)
    * [CVE-2026-9545](https://nvd.nist.gov/vuln/detail/CVE-2026-9545)
    * [CVE-2026-8932](https://nvd.nist.gov/vuln/detail/CVE-2026-8932)
    * [CVE-2026-82208](https://nvd.nist.gov/vuln/detail/CVE-2026-82208)
    * [CVE-2026-80255](https://nvd.nist.gov/vuln/detail/CVE-2026-80255)
    * [CVE-2026-80231](https://nvd.nist.gov/vuln/detail/CVE-2026-80231)
    * [CVE-2026-80230](https://nvd.nist.gov/vuln/detail/CVE-2026-80230)
    * [CVE-2026-80229](https://nvd.nist.gov/vuln/detail/CVE-2026-80229)
    * [CVE-2026-12064](https://nvd.nist.gov/vuln/detail/CVE-2026-12064)
    * [CVE-2026-11586](https://nvd.nist.gov/vuln/detail/CVE-2026-11586)
    * [CVE-2026-11352](https://nvd.nist.gov/vuln/detail/CVE-2026-11352)
    * [CVE-2026-9547](https://nvd.nist.gov/vuln/detail/CVE-2026-9547)
    * [CVE-2026-13608](https://nvd.nist.gov/vuln/detail/CVE-2026-13608)
    * [CVE-2026-9080](https://nvd.nist.gov/vuln/detail/CVE-2026-9080)
    * [CVE-2026-8458](https://nvd.nist.gov/vuln/detail/CVE-2026-8458)

### 6.13.1 (2026-08-27)

* Fixed security vulnerabilities:

    * [CVE-2026-63073](https://nvd.nist.gov/vuln/detail/CVE-2026-63073)
    * [CVE-2026-75803](https://nvd.nist.gov/vuln/detail/CVE-2026-75803)
    * [CVE-2026-63076](https://nvd.nist.gov/vuln/detail/CVE-2026-63076)
    * [CVE-2026-63075](https://nvd.nist.gov/vuln/detail/CVE-2026-63075)
    * [CVE-2026-63072](https://nvd.nist.gov/vuln/detail/CVE-2026-63072)
    * [CVE-2026-54874](https://nvd.nist.gov/vuln/detail/CVE-2026-54874)
    * [CVE-2026-18798](https://nvd.nist.gov/vuln/detail/CVE-2026-18798)
    * [CVE-2026-14457](https://nvd.nist.gov/vuln/detail/CVE-2026-14457)
    * [CVE-2026-14456](https://nvd.nist.gov/vuln/detail/CVE-2026-14456)
    * [CVE-2026-63074](https://nvd.nist.gov/vuln/detail/CVE-2026-63074)
    * [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821)
    * [CVE-2026-56862](https://nvd.nist.gov/vuln/detail/CVE-2026-56862)
    * [CVE-2026-56859](https://nvd.nist.gov/vuln/detail/CVE-2026-56859)
    * [CVE-2026-56853](https://nvd.nist.gov/vuln/detail/CVE-2026-56853)
    * [CVE-2026-46600](https://nvd.nist.gov/vuln/detail/CVE-2026-46600)
    * [CVE-2026-33818](https://nvd.nist.gov/vuln/detail/CVE-2026-33818)
    * [CVE-2026-56858](https://nvd.nist.gov/vuln/detail/CVE-2026-56858)
    * [CVE-2026-56860](https://nvd.nist.gov/vuln/detail/CVE-2026-56860)

### 6.13.0 (2026-07-29)

* Added Server-Sent Events (SSE) response analysis, enabled by default and controlled by the [`wallarm_parse_sse`](../admin-en/configure-parameters-en.md#wallarm_parse_sse) directive, improving discovery of [MCP servers](../api-discovery/exploring.md#mcp-servers)
* Improved [DoS protection](../api-protection/dos-protection.md) mitigation control accuracy

### 6.12.7 (2026-06-26)

* Added the [`wallarm_enable_mcp_global`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp_global) directive to enable or disable downloading MCP rules and schemas from the Wallarm Cloud (enabled by default)

### 6.12.6 (2026-06-22)

* Improved [MCP (Model Context Protocol)](../api-discovery/exploring.md#mcp-servers) traffic analysis logging — the Node no longer produces excessive log output when there is no MCP traffic
* Fixed the [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821) vulnerability in [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.12.5 (2026-06-12)

* Fixed the [CVE-2026-49975](https://nvd.nist.gov/vuln/detail/CVE-2026-49975) NGINX vulnerability

### 6.12.4 (2026-06-04)

* Changed the [Limit data export](../admin-en/export-to-cloud.md) rule — when applied, the node now preserves the request structure (parameter names and nesting) and masks only the values, instead of switching the matched traffic to metadata only

### 6.12.3 (2026-05-25)

* Added BoringSSL compatibility — the Wallarm NGINX module can now run on BoringSSL-linked NGINX builds. [JA4 TLS fingerprinting](../admin-en/configure-parameters-en.md#wallarm_fingerprint) and encrypted upstream traffic to the postanalytics service are disabled when the build lacks the required symbols
* Fixed the HEX parser producing false detections on very short alphanumeric inputs such as two-character values
* Fixed HEX-encoded points in serialized requests causing parsing errors in the postanalytics service and [API Discovery](../api-discovery/overview.md)
* Fixed [API Discovery](../api-discovery/overview.md) inferring the wrong content type for responses — the value is now read from request-level metadata instead of the response `Content-Type` header
* Fixed gRPC and WebSocket responses being blocked on detected infoleaks

### 6.12.2 (2026-05-19)

* Pulled in NGINX security patches from the base image: [CVE-2026-42945](https://nvd.nist.gov/vuln/detail/CVE-2026-42945), [CVE-2026-42946](https://nvd.nist.gov/vuln/detail/CVE-2026-42946), [CVE-2026-40460](https://nvd.nist.gov/vuln/detail/CVE-2026-40460), [CVE-2026-42934](https://nvd.nist.gov/vuln/detail/CVE-2026-42934), and [CVE-2026-40701](https://nvd.nist.gov/vuln/detail/CVE-2026-40701).

### 6.12.1 (2026-05-12)

* Internal improvements

### 6.12.0 (2026-05-04)

* Added support for [MCP server discovery](../api-discovery/exploring.md#mcp-servers) in API Discovery
* Added support for [MCP Sessions](../api-sessions/mcp-sessions.md)
* Added [MCP mitigation controls](../agentic-ai/mcp-mitigation-controls.md): ACL policy, request verification, and tool input schema enforcement
* Added the [`wallarm_enable_mcp`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp) directive to enable or disable MCP traffic inspection (enabled by default)

    Set it to `off` to stop MCP processing on deployments that do not use MCP discovery and protection.
* Added HEX encoding attack detection — the Node now decodes and analyzes HEX-encoded payloads, improving protection against obfuscation-based bypass techniques
* Added per-tenant statistics and logging in [multi-tenant](../installation/multi-tenant/overview.md) deployments:

    * The [`wallarm_partner_client_uuid`](../admin-en/configure-parameters-en.md#wallarm_partner_client_uuid) directive now accepts an optional human-readable label
    * Two new NGINX variables (`$wallarm_partner_client_uuid`, `$wallarm_partner_client_label`) are available for use in [extended log formats](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)
    * The [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint now includes per-tenant traffic breakdown in both JSON and Prometheus output formats — per-application (`wallarm_*_per_app_total` metrics) and per-group (`wallarm_*_per_group_total` metrics) via the [`wallarm_status_group`](../admin-en/configure-parameters-en.md#wallarm_status_group) directive
* Added `?format=json` and `?format=prometheus` query parameter support to the [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint, allowing the output format to be overridden at request time
* Fixed [API Specification Enforcement](../api-specification-enforcement/overview.md) incorrectly reporting requests as "undefined endpoint" for OpenAPI specs that define a base path in the `servers` block
* Bumped Go version to 1.26.1
* Fixed the [CVE-2026-34743](https://www.cve.org/CVERecord?id=CVE-2026-34743) security vulnerability

### 6.11.3 (2026-04-29)

* Fixed intermittent errors in custom ruleset loading and GraphQL processing
* Fixed NGINX worker crash (signal 11) when serving [custom blocking pages](../admin-en/configuration-guides/configure-block-page-and-code.md) configured via file path while response header modification rules were active

### 6.11.2 (2026-03-27)

* Bump Alpine version to 3.23
* Upgrade NGINX to version 1.28.3

### 6.11.1 (2026-03-25)

* Added [authentication flow detection](../api-discovery/authentication.md) in API Discovery — automatically identifies authentication methods used by each endpoint and highlights unauthenticated endpoints
* Fixed empty response (`000` status code) instead of [custom block page](../admin-en/configuration-guides/configure-block-page-and-code.md) when [`ngx_http_auth_request_module`](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html) is used
* Fixed the [GHSA-6g7g-w4f8-9c9x](https://github.com/advisories/GHSA-6g7g-w4f8-9c9x) vulnerability
* Bumped Go version to 1.26.1

### 6.10.3 (2026-03-16)

* Fixed a memory leak in the [API Specification Enforcement](../api-specification-enforcement/overview.md) component that caused steadily increasing memory consumption and eventual OOMKill pod restarts

### 6.10.2 (2026-03-10)

* Added new traffic metrics to the [`wallarm-status`](../admin-en/configure-statistics-service.md) statistics service: `bytes_blocked_in`, `bytes_blocked_out`, `bytes_blocked_by_acl_in`, and `bytes_blocked_by_acl_out`

    These counters track the volume of incoming and outgoing traffic in blocked requests, split by block reason (attack/overlimit/antibot vs. denylists). Available in JSON, Prometheus, and per-application split formats.
* Fixed a shared memory allocation bug in the statistics service initialization that could lead to data corruption under high load
* Fixed memory limit handling for **wcli** jobs
* Fixed security vulnerabilities:

    * [CVE-2025-68121](https://www.cve.org/CVERecord?id=CVE-2025-68121)
    * [CVE-2026-25646](https://www.cve.org/CVERecord?id=CVE-2026-25646)
    * [CVE-2025-61726](https://www.cve.org/CVERecord?id=CVE-2025-61726)

### 6.10.1 (2026-02-18)

* Added support for circular references in OpenAPI specifications uploaded for [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.10.0 (2026-02-09)

* Added support for OpenAPI v3 specifications with non-string (for example, integer) YAML keys in [API Specification Enforcement](../api-specification-enforcement/overview.md). This improves compatibility and prevents schema parsing failures
* Fixed an issue where the Node sent too many requests in a single batch to **wstore**, causing submission failures

### 6.9.0 (2026-01-15)

* Increased the frequency of session updates sent to the Wallarm Cloud. Sessions now appear in the UI faster, closer to real time
* Improved memory usage monitoring and prevention of resource exhaustion
* Fixed the [CVE-2026-21441](https://scout.docker.com/vulnerabilities/id/CVE-2026-21441) vulnerability

### 6.8.1 (2025-12-24)

* Fixed an issue where malformed fuzzing traffic could cause NGINX crashes, as observed in logs
* Added API token masking in Node logs to prevent sensitive data exposure

### 6.8.0 (2025-12-23)

* Bug fixes:
    * Fixed the issue where integers were not being masked when using the ["Mask sensitive data" rule](../user-guides/rules/sensitive-data-rule.md)
    * Fixed an issue where large or overlapping denylisted IP ranges were not being blocked in Security Edge-hosted environments
    * Fixed the issue where responses containing infoleak stamps were being blocked. Wallarm no longer blocks such responses, as doing so caused false detections and prevented rules from being edited
    * Fixed the issue where the [`wallarm_status` service statistics](../admin-en/configure-statistics-service.md) contained the outdated [`abnormal` metric](../admin-en/configure-statistics-service.md#usage), which was incorrectly increasing with each request. The metric and other outdated fields have been removed

### 6.7.1 (2025-11-17)

* Fixed `'error: no error'` when processing gRPC/WebSocket response attacks

### 6.7.0 (2025-11-05)

* Introduced JA4 fingerprinting in the [NGINX node](../installation/nginx-native-node-internals.md#nginx-node)

    JA4 fingerprints help detect threats and malicious clients based on TLS handshake characteristics. JA4 fingerprints are used as an additional factor when deciding to block a request.

    The feature is disabled by default. To enable it, add the following [NGINX directive](../admin-en/configure-parameters-en.md#wallarm_fingerprint) inside the `http` or `server` block:
    
    ```
    wallarm_fingerprint on;
    ```
    
* Introduced the `wallarm_fingerprint_ja4_raw` and `wallarm_fingerprint_ja4` variables to [configure extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node) when JA4 fingerprinting is enabled
* Improved Node initialization logs — added detailed information about component type, supported versions, error source, API endpoint, and Node UUID to simplify troubleshooting during the initialization stage
* Fixed the [CVE-2025-58188](https://www.cve.org/CVERecord?id=CVE-2025-58188) vulnerability
* Fixed the issue where the Node raised an error when a JWT token was sent in the `Authorization: Bearer` header
* Fixed invalid type error when editing automatically created rules for attacks detected in gRPC responses

### 6.6.1 (2025-10-16)

* Introduced support for OpenAPI 3.1 in the [API Specification Enforcement](../api-specification-enforcement/overview.md) feature — you can now upload specifications in version 3.1 format to compare traffic against them, identify mismatches, and mitigate related security risks
* Fixed the following vulnerabilities:
    
    * [CVE-2025-49796](https://nvd.nist.gov/vuln/detail/cve-2025-49796)
    * [CVE-2025-49794](https://nvd.nist.gov/vuln/detail/cve-2025-49794)
    * [CVE-2025-6021](https://nvd.nist.gov/vuln/detail/cve-2025-6021)
    * [CVE-2025-49795](https://nvd.nist.gov/vuln/detail/cve-2025-49795)
    * [CVE-2025-6170](https://nvd.nist.gov/vuln/detail/cve-2025-6170)

### 6.6.0 (2025-10-03)

* Changed the default **wstore** binding to IPv4 (`tcp4`), it now listens only on IPv4 instead of dual‑stack
* Introduced protocol selection (tcp, tcp4, tcp6) in Ingress values ([`postanalytics.wstore.config.serviceProtocol`](../installation/kubernetes/sidecar-proxy/helm-chart-for-wallarm.md#postanalyticswstoreconfigserviceprotocol))

    The default value is `"tcp4"`.
* Changed the default value of [`postanalytics.wstore.config.serviceAddress`](../installation/kubernetes/sidecar-proxy/helm-chart-for-wallarm.md#postanalyticswstoreconfigserviceaddress) to `"0.0.0.0:3313"`
    
    This allows IPv4 traffic only. If you are using a custom value, make sure it matches the selected `postanalytics.wstore.config.serviceProtocol`.
* Fixed an issue where response context parameters configured in API Sessions were not uploaded to the Wallarm Cloud
* Introduced a new Prometheus metric `wallarm_wcli_job_export_lag` to track the average export delay for each wcli job (e.g., `reqexp`, `blkexp`, `botexp`)
* Introduced a new `$wallarm_mode` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable returns the final filtration mode applied to a malicious request, taking into account both local settings and those from the Wallarm Cloud (e.g., rules and mitigation controls) with their prioritization.
* Updated the wording on the [Wallarm-branded block page](../admin-en/configuration-guides/configure-block-page-and-code.md), the page now looks as follows:

    ![Wallarm blocking page](../images/configuration-guides/blocking-page-provided-by-wallarm-6.x.png)
* Fixed the following vulnerabilities:

    * [CVE-2025-9230](https://nvd.nist.gov/vuln/detail/CVE-2025-9230)
    * [CVE-2025-9231](https://nvd.nist.gov/vuln/detail/CVE-2025-9231)
    * [CVE-2025-9232](https://nvd.nist.gov/vuln/detail/CVE-2025-9232)
    * [CVE-2025-50181](https://nvd.nist.gov/vuln/detail/CVE-2025-50181)
    * [CVE-2025-50182](https://nvd.nist.gov/vuln/detail/CVE-2025-50182)
    * [CVE-2024-47081](https://nvd.nist.gov/vuln/detail/CVE-2025-47081)
    * [CVE-2025-9086](https://nvd.nist.gov/vuln/detail/CVE-2025-9086)
    * [CVE-2025-10148](https://nvd.nist.gov/vuln/detail/CVE-2025-10148)

### 6.5.1 (2025-09-09)

* Added support for [blocking attackers by API sessions](../api-sessions/blocking.md)
* Added [Prometheus metrics support](../admin-en/apifw-metrics.md) for API Specification Enforcement service operation (based on the built-in API Firewall service)

    Metrics are disabled by default and can be enabled through the new [`config.wallarm.apiFirewall.metrics.*`](../installation/kubernetes/sidecar-proxy/helm-chart-for-wallarm.md) values.
* Exposed [**wcli** Controller metrics endpoint](../admin-en/wcli-metrics.md) for external monitoring
* Relaxed content-type validation in [API Specification Enforcement](../api-specification-enforcement/overview.md): requests with image MIME types (`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/avif`, `image/heic`, `image/heif`, `image/bmp`, `image/tiff`, `image/svg+xml`) are no longer rejected
* Bumped Go version to 1.24
* Fixed the behavior of the [`wallarm_wstore_throttle_mode`](../admin-en/wstore-metrics.md#wallarm_wstore_throttle_mode) Prometheus metric, which previously did not return to the normal state (`0`) after throttling ended

### 6.4.0 (2025-07-31)

* Introduced a new `wallarm_block_reason` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable adds information to the log on the reason for request blocking (detected attack, part of bot activity, denylist, etc.)
* Introduced the new [`wallarm_export_streams`](../admin-en/configure-parameters-en.md#wallarm_export_streams) Wallarm directive which controls whether the Node exports information about long-lived streaming connections to the internal postanalytics storage (wstore)

    By default, `wallarm_export_streams` is set to `off`. When enabled, the Node sends stream and message data to wstore, allowing [API Discovery](../api-discovery/overview.md) to build the API inventory and display gRPC/WebSocket endpoints in the Wallarm Console UI.
* Fixed the stuffed credentials export to the Cloud
* Improved GraphQL parser
* Bug fixes and internal improvements

### 6.3.1 (2025-07-23)

* Fixed memory leak

### 6.3.0 (2025-07-08)

* Added support for [file upload restriction policy](../api-protection/file-upload-restriction.md) via mitigation controls
* Added support for [unrestricted resource consumption](../attacks-vulns-list.md#unrestricted-resource-consumption) mitigation by [API Abuse Prevention](../api-abuse-prevention/overview.md)
* Added support for the [`postanalytics.wstore.config.serviceAddress`](../installation/kubernetes/sidecar-proxy/helm-chart-for-wallarm.md#postanalyticswstoreconfigserviceaddress) parameter to customize the address and port for incoming **wstore** connections
* In rules, the separator used in [**xml_tag**](../user-guides/rules/request-processing.md#xml) values that combine a URI, namespace, and tag name has been changed from `:` to `|`
* Internal improvements

### 6.2.0 (2025-06-20)

* Added support for [mitigation control-based](../api-protection/graphql-rule.md#mitigation-control-based-protection) **GraphQL API Protection**
* Optimized stream handling for gRPC traffic
* Optimized stream handling for gRPC traffic
* Added support for [SSL/TLS and mTLS](../installation/kubernetes/sidecar-proxy/helm-chart-for-wallarm.md#postanalyticswstoretls) between the Filtering Node and the postanalytics module
* Bump Alpine version to 3.22
* Upgrade NGINX to version 1.28.0
* Minor bug fixes

### 6.1.0 (2025-05-09)

* Bugfix: Attacks originating from allowlisted sources are no longer shown in the **Attacks** section
* wstore logs now include `"component": "wstore"` for easier identification

### 6.0.1 (2025-04-22)

* Fixed the [CVE-2024-56406](https://nvd.nist.gov/vuln/detail/CVE-2024-56406), [CVE-2025-31115](https://nvd.nist.gov/vuln/detail/CVE-2025-31115) vulnerabilities

### 6.0.0 (2025-04-03)

* Initial release 6.0, [see changelog](what-is-new.md)

## Helm chart for eBPF-based solution

<!-- [How to upgrade] -->

### 0.23.0 (2026-02-28)

* Updated the eBPF-based solution (beta) for [API Discovery](../api-discovery/overview.md) — building your API inventory based on real traffic without impacting production
* Switched the processing component from NGINX-based node (`wallarm/node-nginx`) to [Native Node](../installation/nginx-native-node-internals.md#native-node) (`wallarm/node-native-processing`), added `config.connector` section for its [configuration](../installation/oob/ebpf/helm-chart-for-wallarm.md#configconnector)
* Enabled metrics by default for processing and agent components
* Renamed and restructured Helm chart parameters:

    | What changed | Old value | New value |
    | --- | --- | --- |
    | Aggregation in-memory storage parameter | `config.aggregation.tarantoolMemory` | `config.aggregation.wstoreMemory` |
    | Process manager configuration section | `config.supervisord` | `config.wcli` |
    | Responder section | `config.responder` | Removed |
    | Processing pod containers | `node`, `responder`, `supervisord`, `collectd` | `nodeNative`, `wcli` |
    | Aggregation pod containers | `supervisord`, `tarantool`, `appStructure`, `antiBot` | `wcli`, `wstore` |

## NGINX-based Docker image

[How to upgrade](docker-container.md)

### 6.13.12 (2026-12-17)

* Minor improvements to NGINX patch handling

### 6.13.11 (2026-12-16)

* Fixed the Docker image failing to start NGINX with a `Permission denied` error when run under numeric user ID 101, a regression since 6.13.10

### 6.13.10 (2026-12-15)

* Added support for NGINX stable 1.30.9
* Made optional the export of [`overlimit_res`](../user-guides/rules/configure-overlimit-res-detection.md) attack hits without other attacks in the request body
* Fixed security vulnerabilities:

    * [CVE-2026-137663](https://nvd.nist.gov/vuln/detail/CVE-2026-137663)
    * [CVE-2026-141128](https://nvd.nist.gov/vuln/detail/CVE-2026-141128)
    * [CVE-2026-141132](https://nvd.nist.gov/vuln/detail/CVE-2026-141132)
    * [CVE-2026-141133](https://nvd.nist.gov/vuln/detail/CVE-2026-141133)
    * [CVE-2026-141135](https://nvd.nist.gov/vuln/detail/CVE-2026-141135)
    * [CVE-2026-141138](https://nvd.nist.gov/vuln/detail/CVE-2026-141138)
    * [CVE-2026-107493](https://nvd.nist.gov/vuln/detail/CVE-2026-107493)
    * [CVE-2026-107494](https://nvd.nist.gov/vuln/detail/CVE-2026-107494)
    * [CVE-2026-120666](https://nvd.nist.gov/vuln/detail/CVE-2026-120666)
    * [CVE-2026-121482](https://nvd.nist.gov/vuln/detail/CVE-2026-121482)
    * [CVE-2026-124709](https://nvd.nist.gov/vuln/detail/CVE-2026-124709)
    * [CVE-2026-84785](https://nvd.nist.gov/vuln/detail/CVE-2026-84785)
    * [CVE-2026-84786](https://nvd.nist.gov/vuln/detail/CVE-2026-84786)

### 6.13.9 (2026-11-30)

* Fixed security vulnerabilities:

    * [CVE-2026-86138](https://nvd.nist.gov/vuln/detail/CVE-2026-86138)
    * [CVE-2026-86139](https://nvd.nist.gov/vuln/detail/CVE-2026-86139)
    * [CVE-2026-86140](https://nvd.nist.gov/vuln/detail/CVE-2026-86140)
    * [CVE-2026-86142](https://nvd.nist.gov/vuln/detail/CVE-2026-86142)
    * [CVE-2026-86143](https://nvd.nist.gov/vuln/detail/CVE-2026-86143)
    * [CVE-2026-11979](https://nvd.nist.gov/vuln/detail/CVE-2026-11979)

### 6.13.8 (2026-11-25)

* Added support for NGINX stable 1.30.8

### 6.13.7 (2026-11-20)

* Fixed [API Sessions](../api-sessions/overview.md) grouping when the session key is a parameter masked by a sensitive data rule — the session ID is now calculated before masking
* Bumped Go version to 1.26.11
* Fixed security vulnerabilities:

    * [CVE-2026-107496](https://nvd.nist.gov/vuln/detail/CVE-2026-107496)
    * [CVE-2026-111943](https://nvd.nist.gov/vuln/detail/CVE-2026-111943)
    * [CVE-2026-114613](https://nvd.nist.gov/vuln/detail/CVE-2026-114613)
    * [CVE-2026-86144](https://nvd.nist.gov/vuln/detail/CVE-2026-86144)
    * [CVE-2026-88822](https://nvd.nist.gov/vuln/detail/CVE-2026-88822)
    * [CVE-2026-88823](https://nvd.nist.gov/vuln/detail/CVE-2026-88823)
    * [CVE-2026-95691](https://nvd.nist.gov/vuln/detail/CVE-2026-95691)
    * [CVE-2026-95692](https://nvd.nist.gov/vuln/detail/CVE-2026-95692)
    * [CVE-2026-97054](https://nvd.nist.gov/vuln/detail/CVE-2026-97054)

### 6.13.6 (2026-11-18)

* Fixed security vulnerabilities:

    * [CVE-2026-123633](https://nvd.nist.gov/vuln/detail/CVE-2026-123633)
    * [CVE-2026-123007](https://nvd.nist.gov/vuln/detail/CVE-2026-123007)

### 6.13.5 (2026-11-06)

* Fixed security vulnerabilities:

    * [CVE-2026-78661](https://nvd.nist.gov/vuln/detail/CVE-2026-78661)
    * [CVE-2026-97045](https://nvd.nist.gov/vuln/detail/CVE-2026-97045)
    * [CVE-2026-115506](https://nvd.nist.gov/vuln/detail/CVE-2026-115506)
    * [CVE-2026-118370](https://nvd.nist.gov/vuln/detail/CVE-2026-118370)
    * [CVE-2026-117610](https://nvd.nist.gov/vuln/detail/CVE-2026-117610)
    * [CVE-2026-113351](https://nvd.nist.gov/vuln/detail/CVE-2026-113351)

### 6.13.4 (2026-10-26)

* Removed the distrusted eMudhra emSign root certificates (emSign Root CA - C1, emSign ECC Root CA - C3, and emSign ECC Root CA - G3) from the Node's bundled CA certificate store

### 6.13.3 (2026-10-23)

* Bumped Go version to 1.26.9
* Fixed security vulnerabilities:

    * [GHSA-6q48-6c7w-9gw2](https://github.com/advisories/GHSA-6q48-6c7w-9gw2)
    * [CVE-2026-103111](https://nvd.nist.gov/vuln/detail/CVE-2026-103111)
    * [CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497)
    * [CVE-2026-4775](https://nvd.nist.gov/vuln/detail/CVE-2026-4775)
    * [CVE-2026-56851](https://nvd.nist.gov/vuln/detail/CVE-2026-56851)
    * [CVE-2026-77214](https://nvd.nist.gov/vuln/detail/CVE-2026-77214)
    * [CVE-2026-78667](https://nvd.nist.gov/vuln/detail/CVE-2026-78667)
    * [CVE-2026-78669](https://nvd.nist.gov/vuln/detail/CVE-2026-78669)
    * [CVE-2026-97031](https://nvd.nist.gov/vuln/detail/CVE-2026-97031)
    * [CVE-2026-97687](https://nvd.nist.gov/vuln/detail/CVE-2026-97687)
    * [CVE-2026-97689](https://nvd.nist.gov/vuln/detail/CVE-2026-97689)
    * [CVE-2026-102633](https://nvd.nist.gov/vuln/detail/CVE-2026-102633)
    * [CVE-2026-46675](https://nvd.nist.gov/vuln/detail/CVE-2026-46675)
    * [CVE-2026-56866](https://nvd.nist.gov/vuln/detail/CVE-2026-56866)
    * [CVE-2026-78659](https://nvd.nist.gov/vuln/detail/CVE-2026-78659)
    * [CVE-2026-78660](https://nvd.nist.gov/vuln/detail/CVE-2026-78660)
    * [CVE-2026-78663](https://nvd.nist.gov/vuln/detail/CVE-2026-78663)
    * [CVE-2026-85091](https://nvd.nist.gov/vuln/detail/CVE-2026-85091)
    * [CVE-2026-94439](https://nvd.nist.gov/vuln/detail/CVE-2026-94439)
    * [CVE-2026-94440](https://nvd.nist.gov/vuln/detail/CVE-2026-94440)
    * [CVE-2026-94448](https://nvd.nist.gov/vuln/detail/CVE-2026-94448)
    * [CVE-2026-97030](https://nvd.nist.gov/vuln/detail/CVE-2026-97030)
    * [CVE-2026-97032](https://nvd.nist.gov/vuln/detail/CVE-2026-97032)
    * [CVE-2026-97688](https://nvd.nist.gov/vuln/detail/CVE-2026-97688)

### 6.13.2 (2026-09-24)

* Fixed the per-message processing time limit for long-lived streams (WebSocket, gRPC, SSE)
* Fixed security vulnerabilities:

    * [CVE-2026-93990](https://nvd.nist.gov/vuln/detail/CVE-2026-93990)
    * [CVE-2026-76641](https://nvd.nist.gov/vuln/detail/CVE-2026-76641)
    * [CVE-2026-66046](https://nvd.nist.gov/vuln/detail/CVE-2026-66046)
    * [CVE-2026-76642](https://nvd.nist.gov/vuln/detail/CVE-2026-76642)
    * [CVE-2026-78408](https://nvd.nist.gov/vuln/detail/CVE-2026-78408)
    * [CVE-2026-78410](https://nvd.nist.gov/vuln/detail/CVE-2026-78410)
    * [CVE-2026-76956](https://nvd.nist.gov/vuln/detail/CVE-2026-76956)
    * [CVE-2026-76957](https://nvd.nist.gov/vuln/detail/CVE-2026-76957)

### 6.13.1 (2026-08-27)

* Fixed security vulnerabilities:

    * [CVE-2026-63073](https://nvd.nist.gov/vuln/detail/CVE-2026-63073)
    * [CVE-2026-75803](https://nvd.nist.gov/vuln/detail/CVE-2026-75803)
    * [CVE-2026-63076](https://nvd.nist.gov/vuln/detail/CVE-2026-63076)
    * [CVE-2026-63075](https://nvd.nist.gov/vuln/detail/CVE-2026-63075)
    * [CVE-2026-63072](https://nvd.nist.gov/vuln/detail/CVE-2026-63072)
    * [CVE-2026-54874](https://nvd.nist.gov/vuln/detail/CVE-2026-54874)
    * [CVE-2026-18798](https://nvd.nist.gov/vuln/detail/CVE-2026-18798)
    * [CVE-2026-14457](https://nvd.nist.gov/vuln/detail/CVE-2026-14457)
    * [CVE-2026-14456](https://nvd.nist.gov/vuln/detail/CVE-2026-14456)
    * [CVE-2026-63074](https://nvd.nist.gov/vuln/detail/CVE-2026-63074)
    * [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821)
    * [CVE-2026-56862](https://nvd.nist.gov/vuln/detail/CVE-2026-56862)
    * [CVE-2026-56859](https://nvd.nist.gov/vuln/detail/CVE-2026-56859)
    * [CVE-2026-56853](https://nvd.nist.gov/vuln/detail/CVE-2026-56853)
    * [CVE-2026-46600](https://nvd.nist.gov/vuln/detail/CVE-2026-46600)
    * [CVE-2026-33818](https://nvd.nist.gov/vuln/detail/CVE-2026-33818)
    * [CVE-2026-56858](https://nvd.nist.gov/vuln/detail/CVE-2026-56858)
    * [CVE-2026-56860](https://nvd.nist.gov/vuln/detail/CVE-2026-56860)

### 6.13.0 (2026-07-29)

* Added Server-Sent Events (SSE) response analysis, enabled by default and controlled by the [`wallarm_parse_sse`](../admin-en/configure-parameters-en.md#wallarm_parse_sse) directive, improving discovery of [MCP servers](../api-discovery/exploring.md#mcp-servers)
* Improved [DoS protection](../api-protection/dos-protection.md) mitigation control accuracy
* Fixed security vulnerabilities:

    * [CVE-2026-42533](https://nvd.nist.gov/vuln/detail/CVE-2026-42533)
    * [CVE-2026-56434](https://nvd.nist.gov/vuln/detail/CVE-2026-56434)
    * [CVE-2026-60005](https://nvd.nist.gov/vuln/detail/CVE-2026-60005)
    * [CVE-2026-7246](https://nvd.nist.gov/vuln/detail/CVE-2026-7246)
    * [GHSA-6v7p-g79w-8964](https://github.com/advisories/GHSA-6v7p-g79w-8964)

### 6.12.7 (2026-06-26)

* Added the [`wallarm_enable_mcp_global`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp_global) directive to enable or disable downloading MCP rules and schemas from the Wallarm Cloud (enabled by default)

### 6.12.6 (2026-06-22)

* Improved [MCP (Model Context Protocol)](../api-discovery/exploring.md#mcp-servers) traffic analysis logging — the Node no longer produces excessive log output when there is no MCP traffic
* Fixed the [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821) vulnerability in [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.12.5 (2026-06-12)

* Fixed the [CVE-2026-49975](https://nvd.nist.gov/vuln/detail/CVE-2026-49975) NGINX vulnerability

### 6.12.4 (2026-06-04)

* Changed the [Limit data export](../admin-en/export-to-cloud.md) rule — when applied, the node now preserves the request structure (parameter names and nesting) and masks only the values, instead of switching the matched traffic to metadata only

### 6.12.3 (2026-05-25)

* Added BoringSSL compatibility — the Wallarm NGINX module can now run on BoringSSL-linked NGINX builds. [JA4 TLS fingerprinting](../admin-en/configure-parameters-en.md#wallarm_fingerprint) and encrypted upstream traffic to the postanalytics service are disabled when the build lacks the required symbols
* Fixed the HEX parser producing false detections on very short alphanumeric inputs such as two-character values
* Fixed HEX-encoded points in serialized requests causing parsing errors in the postanalytics service and [API Discovery](../api-discovery/overview.md)
* Fixed [API Discovery](../api-discovery/overview.md) inferring the wrong content type for responses — the value is now read from request-level metadata instead of the response `Content-Type` header
* Fixed gRPC and WebSocket responses being blocked on detected infoleaks

### 6.12.2 (2026-05-19)

* Pulled in NGINX security patches from the Alpine base image: [CVE-2026-42945](https://nvd.nist.gov/vuln/detail/CVE-2026-42945), [CVE-2026-42946](https://nvd.nist.gov/vuln/detail/CVE-2026-42946), [CVE-2026-40460](https://nvd.nist.gov/vuln/detail/CVE-2026-40460), [CVE-2026-42934](https://nvd.nist.gov/vuln/detail/CVE-2026-42934), and [CVE-2026-40701](https://nvd.nist.gov/vuln/detail/CVE-2026-40701).

### 6.12.1 (2026-05-12)

* Internal improvements

### 6.12.0 (2026-05-04)

* Added support for [MCP server discovery](../api-discovery/exploring.md#mcp-servers) in API Discovery
* Added support for [MCP Sessions](../api-sessions/mcp-sessions.md)
* Added [MCP mitigation controls](../agentic-ai/mcp-mitigation-controls.md): ACL policy, request verification, and tool input schema enforcement
* Added the [`wallarm_enable_mcp`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp) directive to enable or disable MCP traffic inspection (enabled by default)

    Set it to `off` to stop MCP processing on deployments that do not use MCP discovery and protection.
* Added HEX encoding attack detection — the Node now decodes and analyzes HEX-encoded payloads, improving protection against obfuscation-based bypass techniques
* Added per-tenant statistics and logging in [multi-tenant](../installation/multi-tenant/overview.md) deployments:

    * The [`wallarm_partner_client_uuid`](../admin-en/configure-parameters-en.md#wallarm_partner_client_uuid) directive now accepts an optional human-readable label
    * Two new NGINX variables (`$wallarm_partner_client_uuid`, `$wallarm_partner_client_label`) are available for use in [extended log formats](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)
    * The [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint now includes per-tenant traffic breakdown in both JSON and Prometheus output formats — per-application (`wallarm_*_per_app_total` metrics) and per-group (`wallarm_*_per_group_total` metrics) via the [`wallarm_status_group`](../admin-en/configure-parameters-en.md#wallarm_status_group) directive
* Added `?format=json` and `?format=prometheus` query parameter support to the [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint, allowing the output format to be overridden at request time
* Fixed [API Specification Enforcement](../api-specification-enforcement/overview.md) incorrectly reporting requests as "undefined endpoint" for OpenAPI specs that define a base path in the `servers` block
* Bumped Go version to 1.26.1

### 6.11.3 (2026-04-29)

* Fixed intermittent errors in custom ruleset loading and GraphQL processing
* Fixed NGINX worker crash (signal 11) when serving [custom blocking pages](../admin-en/configuration-guides/configure-block-page-and-code.md) configured via file path while response header modification rules were active

### 6.11.2 (2026-03-27)

* Bump Alpine version to 3.23
* Upgrade NGINX to version 1.28.3

### 6.11.1 (2026-03-25)

* Added [authentication flow detection](../api-discovery/authentication.md) in API Discovery — automatically identifies authentication methods used by each endpoint and highlights unauthenticated endpoints
* Fixed empty response (`000` status code) instead of [custom block page](../admin-en/configuration-guides/configure-block-page-and-code.md) when [`ngx_http_auth_request_module`](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html) is used
* Fixed the [GHSA-6g7g-w4f8-9c9x](https://github.com/advisories/GHSA-6g7g-w4f8-9c9x) vulnerability
* Bumped Go version to 1.26.1

### 6.10.3 (2026-03-16)

* Fixed a memory leak in the [API Specification Enforcement](../api-specification-enforcement/overview.md) component that caused steadily increasing memory consumption and eventual OOMKill pod restarts

### 6.10.2 (2026-03-10)

* Added new traffic metrics to the [`wallarm-status`](../admin-en/configure-statistics-service.md) statistics service: `bytes_blocked_in`, `bytes_blocked_out`, `bytes_blocked_by_acl_in`, and `bytes_blocked_by_acl_out`

    These counters track the volume of incoming and outgoing traffic in blocked requests, split by block reason (attack/overlimit/antibot vs. denylists). Available in JSON, Prometheus, and per-application split formats.
* Fixed a shared memory allocation bug in the statistics service initialization that could lead to data corruption under high load
* Fixed memory limit handling for **wcli** jobs
* Fixed security vulnerabilities:

    * CVE-2025-68121
    * CVE-2026-25646
    * CVE-2025-61726

### 6.10.1 (2026-02-18)

* Added support for circular references in OpenAPI specifications uploaded for [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.10.0 (2026-02-09)

* Added support for OpenAPI v3 specifications with non-string (for example, integer) YAML keys in [API Specification Enforcement](../api-specification-enforcement/overview.md). This improves compatibility and prevents schema parsing failures
* Fixed an issue where the Node sent too many requests in a single batch to **wstore**, causing submission failures

### 6.9.0 (2026-01-15)

* Increased the frequency of session updates sent to the Wallarm Cloud. Sessions now appear in the UI faster, closer to real time
* Improved memory usage monitoring and prevention of resource exhaustion
* Fixed the [CVE-2026-21441](https://scout.docker.com/vulnerabilities/id/CVE-2026-21441) vulnerability

### 6.8.1 (2025-12-24)

* Fixed an issue where malformed fuzzing traffic could cause NGINX crashes, as observed in logs
* Added API token masking in Node logs to prevent sensitive data exposure

### 6.8.0 (2025-12-23)

* Bug fixes:
    * Fixed the issue where integers were not being masked when using the ["Mask sensitive data" rule](../user-guides/rules/sensitive-data-rule.md)
    * Fixed the issue where responses containing infoleak stamps were being blocked. Wallarm no longer blocks such responses, as doing so caused false detections and prevented rules from being edited
    * Fixed the issue where the [`wallarm_status` service statistics](../admin-en/configure-statistics-service.md) contained the outdated [`abnormal` metric](../admin-en/configure-statistics-service.md#usage), which was incorrectly increasing with each request. The metric and other outdated fields have been removed

### 6.7.3 (2025-12-11)

* Fixed an issue where large or overlapping denylisted IP ranges were not being blocked in Security Edge-hosted environments

### 6.7.1 (2025-11-17)

* Fixed `'error: no error'` when processing gRPC/WebSocket response attacks

### 6.7.0 (2025-11-05)

* Introduced JA4 fingerprinting in the [NGINX node](../installation/nginx-native-node-internals.md#nginx-node)

    JA4 fingerprints help detect threats and malicious clients based on TLS handshake characteristics. JA4 fingerprints are used as an additional factor when deciding to block a request.

    The feature is disabled by default. To enable it, add the following [NGINX directive](../admin-en/configure-parameters-en.md#wallarm_fingerprint) inside the `http` or `server` block:
    
    ```
    wallarm_fingerprint on;
    ```
    
* Introduced the `wallarm_fingerprint_ja4_raw` and `wallarm_fingerprint_ja4` variables to [configure extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node) when JA4 fingerprinting is enabled
* Improved Node initialization logs — added detailed information about component type, supported versions, error source, API endpoint, and Node UUID to simplify troubleshooting during the initialization stage
* Fixed the [CVE-2025-58188](https://www.cve.org/CVERecord?id=CVE-2025-58188) vulnerability
* Fixed the issue where the Node raised an error when a JWT token was sent in the `Authorization: Bearer` header
* Fixed invalid type error when editing automatically created rules for attacks detected in gRPC responses

### 6.6.1 (2025-10-16)

* Introduced support for OpenAPI 3.1 in the [API Specification Enforcement](../api-specification-enforcement/overview.md) feature — you can now upload specifications in version 3.1 format to compare traffic against them, identify mismatches, and mitigate related security risks
* Fixed the following vulnerabilities:
    
    * [CVE-2025-49796](https://nvd.nist.gov/vuln/detail/cve-2025-49796)
    * [CVE-2025-49794](https://nvd.nist.gov/vuln/detail/cve-2025-49794)
    * [CVE-2025-6021](https://nvd.nist.gov/vuln/detail/cve-2025-6021)
    * [CVE-2025-49795](https://nvd.nist.gov/vuln/detail/cve-2025-49795)
    * [CVE-2025-6170](https://nvd.nist.gov/vuln/detail/cve-2025-6170)

### 6.6.0 (2025-10-03)

* Changed the default **wstore** binding to IPv4 (`tcp4`), it now listens only on IPv4 instead of dual‑stack

    If your configuration uses `localhost` for **wstore**, update it to `127.0.0.1`.
* Introduced protocol selection (tcp, tcp4, tcp6) via the `WALLARM_WSTORE__SERVICE__PROTOCOL` environment variable

    The default value is `"tcp4"`.
* Fixed an issue where response context parameters configured in API Sessions were not uploaded to the Wallarm Cloud
* Introduced a new Prometheus metric `wallarm_wcli_job_export_lag` to track the average export delay for each wcli job (e.g., `reqexp`, `blkexp`, `botexp`)
* Fixed an issue where Docker container logs showed a false error about inability to connect to port 3313 when `upstream wallarm_wstore` was configured with `localhost` instead of `127.0.0.1`

    False error example:

    ```
    2025/09/11 15:49:07 [error] 33#33: wallarm: [::1]:3313 connect() failed 21
    ```
* Introduced a new `$wallarm_mode` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable returns the final filtration mode applied to a malicious request, taking into account both local settings and those from the Wallarm Cloud (e.g., rules and mitigation controls) with their prioritization.
* Included an [SBOM](../integrations-devsecops/generate-sbom-for-docker-images.md) in the image by default, you can retrieve it using the following command:

    ```
    docker sbom wallarm/node:6.6.1
    ```
* Updated the wording on the [Wallarm-branded block page](../admin-en/configuration-guides/configure-block-page-and-code.md), the page now looks as follows:

    ![Wallarm blocking page](../images/configuration-guides/blocking-page-provided-by-wallarm-6.x.png)
* Fixed the following vulnerabilities:

    * [CVE-2025-9230](https://nvd.nist.gov/vuln/detail/CVE-2025-9230)
    * [CVE-2025-9231](https://nvd.nist.gov/vuln/detail/CVE-2025-9231)
    * [CVE-2025-9232](https://nvd.nist.gov/vuln/detail/CVE-2025-9232)
    * [CVE-2025-50181](https://nvd.nist.gov/vuln/detail/CVE-2025-50181)
    * [CVE-2025-50182](https://nvd.nist.gov/vuln/detail/CVE-2025-50182)
    * [CVE-2024-47081](https://nvd.nist.gov/vuln/detail/CVE-2025-47081)
    * [CVE-2025-59375](https://nvd.nist.gov/vuln/detail/CVE-2025-59375)
    * [CVE-2025-8961](https://nvd.nist.gov/vuln/detail/CVE-2025-8961)
    * [CVE-2025-9165](https://nvd.nist.gov/vuln/detail/CVE-2025-9165)

### 6.5.1 (2025-09-09)

* Added support for [blocking attackers by API sessions](../api-sessions/blocking.md)
* Exposed [**wcli** Controller metrics endpoint](../admin-en/wcli-metrics.md) for external monitoring
* Relaxed content-type validation in [API Specification Enforcement](../api-specification-enforcement/overview.md): requests with image MIME types (`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/avif`, `image/heic`, `image/heif`, `image/bmp`, `image/tiff`, `image/svg+xml`) are no longer rejected
* Bumped Go version to 1.24
* Fixed the behavior of the [`wallarm_wstore_throttle_mode`](../admin-en/wstore-metrics.md#wallarm_wstore_throttle_mode) Prometheus metric, which previously did not return to the normal state (`0`) after throttling ended

### 6.4.1 (2025-08-07)

* Added [Prometheus metrics support](../admin-en/apifw-metrics.md) for API Specification Enforcement service operation (based on the built-in API Firewall service):

    * Enable with the environment variable `APIFW_METRICS_ENABLED=true`
    * Default endpoint: `:9010/metrics`
    * Expose the metrics port in your container (e.g., for the default state, use `-p 9010:9010`)
    * Host and endpoint name configurable via variables `APIFW_METRICS_HOST` and `APIFW_METRICS_ENDPOINT_NAME`

### 6.4.0 (2025-07-31)

* Introduced a new `wallarm_block_reason` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable adds information to the log on the reason for request blocking (detected attack, part of bot activity, denylist, etc.)
* Introduced the new [`wallarm_export_streams`](../admin-en/configure-parameters-en.md#wallarm_export_streams) Wallarm directive which controls whether the Node exports information about long-lived streaming connections to the internal postanalytics storage (wstore)

    By default, `wallarm_export_streams` is set to `off`. When enabled, the Node sends stream and message data to wstore, allowing [API Discovery](../api-discovery/overview.md) to build the API inventory and display gRPC/WebSocket endpoints in the Wallarm Console UI.
* Fixed the stuffed credentials export to the Cloud
* Improved GraphQL parser
* Bug fixes and internal improvements

### 6.3.1 (2025-07-23)

* Fixed memory leak

### 6.3.0 (2025-07-08)

* Added support for [file upload restriction policy](../api-protection/file-upload-restriction.md) via mitigation controls
* Added support for [unrestricted resource consumption](../attacks-vulns-list.md#unrestricted-resource-consumption) mitigation by [API Abuse Prevention](../api-abuse-prevention/overview.md)
* In rules, the separator used in [**xml_tag**](../user-guides/rules/request-processing.md#xml) values that combine a URI, namespace, and tag name has been changed from `:` to `|`
* Internal improvements

### 6.2.0 (2025-06-20)

* Added support for [mitigation control-based](../api-protection/graphql-rule.md#mitigation-control-based-protection) **GraphQL API Protection**
* Optimized stream handling for gRPC traffic
* Optimized stream handling for gRPC traffic
* Added the `streams` and `messages` parameters to the [`/wallarm-status` service](../admin-en/configure-statistics-service.md) output to report the number of processed gRPC/WebSocket streams and messages
* Added support for [SSL/TLS and mTLS](../admin-en/installation-postanalytics-en.md#ssltls-and-mtls-between-the-nginx-wallarm-module-and-the-postanalytics-module) between the NGINX-Wallarm module and the postanalytics module when they are installed separately
* Fixed [wstore](../admin-en/wstore-metrics.md#metrics-endpoint) ports binding: now bound to `127.0.0.1` instead of `0.0.0.0`
* Bump Alpine version to 3.22
* Upgrade NGINX to version 1.28.0
* Minor bug fixes

### 6.1.0 (2025-05-09)

* Bugfix: Attacks originating from allowlisted sources are no longer shown in the **Attacks** section
* wstore logs now include `"component": "wstore"` for easier identification

### 6.0.1 (2025-04-22)

* Fixed the [CVE-2024-56406](https://nvd.nist.gov/vuln/detail/CVE-2024-56406), [CVE-2025-31115](https://nvd.nist.gov/vuln/detail/CVE-2025-31115) vulnerabilities

### 6.0.0 (2025-04-03)

* Initial release 6.0, [see changelog](what-is-new.md)

## Amazon Machine Image (AMI)

[How to upgrade](cloud-image.md)

### 6.13.12 (2026-12-17)

* Minor improvements to NGINX patch handling

### 6.13.11 (2026-12-16)

* No changes for this artifact

### 6.13.10 (2026-12-15)

* Added support for NGINX stable 1.30.9
* Made optional the export of [`overlimit_res`](../user-guides/rules/configure-overlimit-res-detection.md) attack hits without other attacks in the request body
* Fixed security vulnerabilities:

    * [CVE-2026-137663](https://nvd.nist.gov/vuln/detail/CVE-2026-137663)
    * [CVE-2026-141128](https://nvd.nist.gov/vuln/detail/CVE-2026-141128)
    * [CVE-2026-141132](https://nvd.nist.gov/vuln/detail/CVE-2026-141132)
    * [CVE-2026-141133](https://nvd.nist.gov/vuln/detail/CVE-2026-141133)
    * [CVE-2026-141135](https://nvd.nist.gov/vuln/detail/CVE-2026-141135)
    * [CVE-2026-141138](https://nvd.nist.gov/vuln/detail/CVE-2026-141138)

### 6.13.8 (2026-11-25)

* Added support for NGINX stable 1.30.8

### 6.13.7 (2026-11-20)

* Fixed [API Sessions](../api-sessions/overview.md) grouping when the session key is a parameter masked by a sensitive data rule — the session ID is now calculated before masking
* Bumped Go version to 1.26.11
* Fixed security vulnerabilities:

    * [CVE-2026-111943](https://nvd.nist.gov/vuln/detail/CVE-2026-111943)
    * [CVE-2026-97054](https://nvd.nist.gov/vuln/detail/CVE-2026-97054)
    * [CVE-2026-114613](https://nvd.nist.gov/vuln/detail/CVE-2026-114613)

### 6.13.5 (2026-11-06)

* Fixed security vulnerabilities:

    * [CVE-2026-78661](https://nvd.nist.gov/vuln/detail/CVE-2026-78661)
    * [CVE-2026-97045](https://nvd.nist.gov/vuln/detail/CVE-2026-97045)

### 6.13.4 (2026-10-26)

* Removed the distrusted eMudhra emSign root certificates (emSign Root CA - C1, emSign ECC Root CA - C3, and emSign ECC Root CA - G3) from the Node's bundled CA certificate store

### 6.13.3 (2026-10-23)

* Bumped Go version to 1.26.9
* Fixed security vulnerabilities:

    * [GHSA-6q48-6c7w-9gw2](https://github.com/advisories/GHSA-6q48-6c7w-9gw2)
    * [CVE-2026-103111](https://nvd.nist.gov/vuln/detail/CVE-2026-103111)
    * [CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497)
    * [CVE-2026-4775](https://nvd.nist.gov/vuln/detail/CVE-2026-4775)
    * [CVE-2026-56851](https://nvd.nist.gov/vuln/detail/CVE-2026-56851)
    * [CVE-2026-77214](https://nvd.nist.gov/vuln/detail/CVE-2026-77214)
    * [CVE-2026-78667](https://nvd.nist.gov/vuln/detail/CVE-2026-78667)
    * [CVE-2026-78669](https://nvd.nist.gov/vuln/detail/CVE-2026-78669)
    * [CVE-2026-97031](https://nvd.nist.gov/vuln/detail/CVE-2026-97031)
    * [CVE-2026-97687](https://nvd.nist.gov/vuln/detail/CVE-2026-97687)
    * [CVE-2026-97689](https://nvd.nist.gov/vuln/detail/CVE-2026-97689)
    * [CVE-2026-102633](https://nvd.nist.gov/vuln/detail/CVE-2026-102633)
    * [CVE-2026-46675](https://nvd.nist.gov/vuln/detail/CVE-2026-46675)
    * [CVE-2026-56866](https://nvd.nist.gov/vuln/detail/CVE-2026-56866)
    * [CVE-2026-78659](https://nvd.nist.gov/vuln/detail/CVE-2026-78659)
    * [CVE-2026-78660](https://nvd.nist.gov/vuln/detail/CVE-2026-78660)
    * [CVE-2026-78663](https://nvd.nist.gov/vuln/detail/CVE-2026-78663)
    * [CVE-2026-85091](https://nvd.nist.gov/vuln/detail/CVE-2026-85091)
    * [CVE-2026-94439](https://nvd.nist.gov/vuln/detail/CVE-2026-94439)
    * [CVE-2026-94440](https://nvd.nist.gov/vuln/detail/CVE-2026-94440)
    * [CVE-2026-94448](https://nvd.nist.gov/vuln/detail/CVE-2026-94448)
    * [CVE-2026-97030](https://nvd.nist.gov/vuln/detail/CVE-2026-97030)
    * [CVE-2026-97032](https://nvd.nist.gov/vuln/detail/CVE-2026-97032)
    * [CVE-2026-97688](https://nvd.nist.gov/vuln/detail/CVE-2026-97688)

### 6.13.2 (2026-09-24)

* Fixed the per-message processing time limit for long-lived streams (WebSocket, gRPC, SSE)
* Fixed security vulnerabilities:

    * [CVE-2026-93990](https://nvd.nist.gov/vuln/detail/CVE-2026-93990)
    * [CVE-2026-76641](https://nvd.nist.gov/vuln/detail/CVE-2026-76641)
    * [CVE-2026-66046](https://nvd.nist.gov/vuln/detail/CVE-2026-66046)
    * [CVE-2026-76642](https://nvd.nist.gov/vuln/detail/CVE-2026-76642)
    * [CVE-2026-78408](https://nvd.nist.gov/vuln/detail/CVE-2026-78408)
    * [CVE-2026-78410](https://nvd.nist.gov/vuln/detail/CVE-2026-78410)
    * [CVE-2026-76956](https://nvd.nist.gov/vuln/detail/CVE-2026-76956)
    * [CVE-2026-76957](https://nvd.nist.gov/vuln/detail/CVE-2026-76957)

### 6.13.1 (2026-08-27)

* Fixed security vulnerabilities:

    * [CVE-2026-63073](https://nvd.nist.gov/vuln/detail/CVE-2026-63073)
    * [CVE-2026-75803](https://nvd.nist.gov/vuln/detail/CVE-2026-75803)
    * [CVE-2026-63076](https://nvd.nist.gov/vuln/detail/CVE-2026-63076)
    * [CVE-2026-63075](https://nvd.nist.gov/vuln/detail/CVE-2026-63075)
    * [CVE-2026-63072](https://nvd.nist.gov/vuln/detail/CVE-2026-63072)
    * [CVE-2026-54874](https://nvd.nist.gov/vuln/detail/CVE-2026-54874)
    * [CVE-2026-18798](https://nvd.nist.gov/vuln/detail/CVE-2026-18798)
    * [CVE-2026-14457](https://nvd.nist.gov/vuln/detail/CVE-2026-14457)
    * [CVE-2026-14456](https://nvd.nist.gov/vuln/detail/CVE-2026-14456)
    * [CVE-2026-63074](https://nvd.nist.gov/vuln/detail/CVE-2026-63074)
    * [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821)
    * [CVE-2026-56862](https://nvd.nist.gov/vuln/detail/CVE-2026-56862)
    * [CVE-2026-56859](https://nvd.nist.gov/vuln/detail/CVE-2026-56859)
    * [CVE-2026-56853](https://nvd.nist.gov/vuln/detail/CVE-2026-56853)
    * [CVE-2026-46600](https://nvd.nist.gov/vuln/detail/CVE-2026-46600)
    * [CVE-2026-33818](https://nvd.nist.gov/vuln/detail/CVE-2026-33818)
    * [CVE-2026-56858](https://nvd.nist.gov/vuln/detail/CVE-2026-56858)
    * [CVE-2026-56860](https://nvd.nist.gov/vuln/detail/CVE-2026-56860)

### 6.13.0 (2026-07-29)

* Added Server-Sent Events (SSE) response analysis, enabled by default and controlled by the [`wallarm_parse_sse`](../admin-en/configure-parameters-en.md#wallarm_parse_sse) directive, improving discovery of [MCP servers](../api-discovery/exploring.md#mcp-servers)
* Improved [DoS protection](../api-protection/dos-protection.md) mitigation control accuracy

### 6.12.7 (2026-06-26)

* Added the [`wallarm_enable_mcp_global`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp_global) directive to enable or disable downloading MCP rules and schemas from the Wallarm Cloud (enabled by default)

### 6.12.6 (2026-06-22)

* Improved [MCP (Model Context Protocol)](../api-discovery/exploring.md#mcp-servers) traffic analysis logging — the Node no longer produces excessive log output when there is no MCP traffic
* Fixed the [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821) vulnerability in [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.12.5 (2026-06-12)

* Fixed the [CVE-2026-49975](https://nvd.nist.gov/vuln/detail/CVE-2026-49975) NGINX vulnerability

### 6.12.4 (2026-06-04)

* Changed the [Limit data export](../admin-en/export-to-cloud.md) rule — when applied, the node now preserves the request structure (parameter names and nesting) and masks only the values, instead of switching the matched traffic to metadata only

### 6.12.3 (2026-05-25)

* Added BoringSSL compatibility — the Wallarm NGINX module can now run on BoringSSL-linked NGINX builds. [JA4 TLS fingerprinting](../admin-en/configure-parameters-en.md#wallarm_fingerprint) and encrypted upstream traffic to the postanalytics service are disabled when the build lacks the required symbols
* Fixed the HEX parser producing false detections on very short alphanumeric inputs such as two-character values
* Fixed HEX-encoded points in serialized requests causing parsing errors in the postanalytics service and [API Discovery](../api-discovery/overview.md)
* Fixed [API Discovery](../api-discovery/overview.md) inferring the wrong content type for responses — the value is now read from request-level metadata instead of the response `Content-Type` header
* Fixed gRPC and WebSocket responses being blocked on detected infoleaks

### 6.12.2 (2026-05-19)

* Pulled in NGINX security patches from the Debian base image: [CVE-2026-27651](https://nvd.nist.gov/vuln/detail/CVE-2026-27651), [CVE-2026-27654](https://nvd.nist.gov/vuln/detail/CVE-2026-27654), [CVE-2026-27784](https://nvd.nist.gov/vuln/detail/CVE-2026-27784), [CVE-2026-28753](https://nvd.nist.gov/vuln/detail/CVE-2026-28753), [CVE-2026-28755](https://nvd.nist.gov/vuln/detail/CVE-2026-28755), [CVE-2026-32647](https://nvd.nist.gov/vuln/detail/CVE-2026-32647), [CVE-2026-40701](https://nvd.nist.gov/vuln/detail/CVE-2026-40701), [CVE-2026-42934](https://nvd.nist.gov/vuln/detail/CVE-2026-42934), [CVE-2026-42945](https://nvd.nist.gov/vuln/detail/CVE-2026-42945), and [CVE-2026-42946](https://nvd.nist.gov/vuln/detail/CVE-2026-42946).

### 6.12.1 (2026-05-12)

* Internal improvements

### 6.12.0 (2026-05-04)

* Added support for [MCP server discovery](../api-discovery/exploring.md#mcp-servers) in API Discovery
* Added support for [MCP Sessions](../api-sessions/mcp-sessions.md)
* Added [MCP mitigation controls](../agentic-ai/mcp-mitigation-controls.md): ACL policy, request verification, and tool input schema enforcement
* Added the [`wallarm_enable_mcp`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp) directive to enable or disable MCP traffic inspection (enabled by default)

    Set it to `off` to stop MCP processing on deployments that do not use MCP discovery and protection.
* Added HEX encoding attack detection — the Node now decodes and analyzes HEX-encoded payloads, improving protection against obfuscation-based bypass techniques
* Added per-tenant statistics and logging in [multi-tenant](../installation/multi-tenant/overview.md) deployments:

    * The [`wallarm_partner_client_uuid`](../admin-en/configure-parameters-en.md#wallarm_partner_client_uuid) directive now accepts an optional human-readable label
    * Two new NGINX variables (`$wallarm_partner_client_uuid`, `$wallarm_partner_client_label`) are available for use in [extended log formats](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)
    * The [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint now includes per-tenant traffic breakdown in both JSON and Prometheus output formats — per-application (`wallarm_*_per_app_total` metrics) and per-group (`wallarm_*_per_group_total` metrics) via the [`wallarm_status_group`](../admin-en/configure-parameters-en.md#wallarm_status_group) directive
* Added `?format=json` and `?format=prometheus` query parameter support to the [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint, allowing the output format to be overridden at request time
* Fixed [API Specification Enforcement](../api-specification-enforcement/overview.md) incorrectly reporting requests as "undefined endpoint" for OpenAPI specs that define a base path in the `servers` block
* Bumped Go version to 1.26.1

### 6.11.2 (2026-03-27)

* Internal improvements

### 6.11.1 (2026-03-25)

* Added [authentication flow detection](../api-discovery/authentication.md) in API Discovery — automatically identifies authentication methods used by each endpoint and highlights unauthenticated endpoints
* Fixed empty response (`000` status code) instead of [custom block page](../admin-en/configuration-guides/configure-block-page-and-code.md) when [`ngx_http_auth_request_module`](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html) is used
* Fixed the [GHSA-6g7g-w4f8-9c9x](https://github.com/advisories/GHSA-6g7g-w4f8-9c9x) vulnerability
* Bumped Go version to 1.26.1

### 6.10.3 (2026-03-16)

* Fixed a memory leak in the [API Specification Enforcement](../api-specification-enforcement/overview.md) component that caused steadily increasing memory consumption and eventual OOMKill pod restarts

### 6.10.2 (2026-03-10)

* Added new traffic metrics to the [`wallarm-status`](../admin-en/configure-statistics-service.md) statistics service: `bytes_blocked_in`, `bytes_blocked_out`, `bytes_blocked_by_acl_in`, and `bytes_blocked_by_acl_out`

    These counters track the volume of incoming and outgoing traffic in blocked requests, split by block reason (attack/overlimit/antibot vs. denylists). Available in JSON, Prometheus, and per-application split formats.
* Fixed a shared memory allocation bug in the statistics service initialization that could lead to data corruption under high load
* Fixed memory limit handling for **wcli** jobs
* Fixed security vulnerabilities:

    * [CVE-2025-68121](https://www.cve.org/CVERecord?id=CVE-2025-68121)
    * [CVE-2026-25646](https://www.cve.org/CVERecord?id=CVE-2026-25646)
    * [CVE-2025-61726](https://www.cve.org/CVERecord?id=CVE-2025-61726)

### 6.10.1 (2026-02-18)

* Added support for circular references in OpenAPI specifications uploaded for [API Specification Enforcement](../api-specification-enforcement/overview.md)

### 6.10.0 (2026-02-09)

* Added support for OpenAPI v3 specifications with non-string (for example, integer) YAML keys in [API Specification Enforcement](../api-specification-enforcement/overview.md). This improves compatibility and prevents schema parsing failures
* Fixed an issue where the Node sent too many requests in a single batch to **wstore**, causing submission failures

### 6.9.0 (2026-01-15)

* Increased the frequency of session updates sent to the Wallarm Cloud. Sessions now appear in the UI faster, closer to real time
* Improved memory usage monitoring and prevention of resource exhaustion
* Fixed the [CVE-2026-21441](https://scout.docker.com/vulnerabilities/id/CVE-2026-21441) vulnerability

### 6.8.1 (2025-12-24)

* Fixed an issue where malformed fuzzing traffic could cause NGINX crashes, as observed in logs
* Added API token masking in Node logs to prevent sensitive data exposure

### 6.8.0 (2025-12-23)

* Bug fixes:
    * Fixed the issue where integers were not being masked when using the ["Mask sensitive data" rule](../user-guides/rules/sensitive-data-rule.md)
    * Fixed the issue where responses containing infoleak stamps were being blocked. Wallarm no longer blocks such responses, as doing so caused false detections and prevented rules from being edited
    * Fixed the issue where the [`wallarm_status` service statistics](../admin-en/configure-statistics-service.md) contained the outdated [`abnormal` metric](../admin-en/configure-statistics-service.md#usage), which was incorrectly increasing with each request. The metric and other outdated fields have been removed

### 6.7.3 (2025-12-11)

* Fixed an issue where large or overlapping denylisted IP ranges were not being blocked in Security Edge-hosted environments

### 6.7.1 (2025-11-17)

* Node installation now requires that no system user named `wallarm` exists
* Introduced JA4 fingerprinting in the [NGINX node](../installation/nginx-native-node-internals.md#nginx-node)

    JA4 fingerprints help detect threats and malicious clients based on TLS handshake characteristics. JA4 fingerprints are used as an additional factor when deciding to block a request.

    The feature is disabled by default. To enable it, add the following [NGINX directive](../admin-en/configure-parameters-en.md#wallarm_fingerprint) inside the `http` or `server` block:
    
    ```
    wallarm_fingerprint on;
    ```
    
* Introduced the `wallarm_fingerprint_ja4_raw` and `wallarm_fingerprint_ja4` variables to [configure extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node) when JA4 fingerprinting is enabled
* Improved Node initialization logs — added detailed information about component type, supported versions, error source, API endpoint, and Node UUID to simplify troubleshooting during the initialization stage
* Fixed the [CVE-2025-58188](https://www.cve.org/CVERecord?id=CVE-2025-58188) vulnerability
* Fixed the issue where the Node raised an error when a JWT token was sent in the `Authorization: Bearer` header
* Fixed invalid type error when editing automatically created rules for attacks detected in gRPC responses
* Fixed `'error: no error'` when processing gRPC/WebSocket response attacks

### 6.6.1 (2025-10-16)

* Introduced support for OpenAPI 3.1 in the [API Specification Enforcement](../api-specification-enforcement/overview.md) feature — you can now upload specifications in version 3.1 format to compare traffic against them, identify mismatches, and mitigate related security risks
* Fixed the following vulnerabilities:
    
    * [CVE-2025-49796](https://nvd.nist.gov/vuln/detail/cve-2025-49796)
    * [CVE-2025-49794](https://nvd.nist.gov/vuln/detail/cve-2025-49794)
    * [CVE-2025-6021](https://nvd.nist.gov/vuln/detail/cve-2025-6021)
    * [CVE-2025-49795](https://nvd.nist.gov/vuln/detail/cve-2025-49795)
    * [CVE-2025-6170](https://nvd.nist.gov/vuln/detail/cve-2025-6170)

### 6.6.0 (2025-10-03)

* Changed the default **wstore** binding to IPv4 (`tcp4`), it now listens only on IPv4 instead of dual‑stack

    If your configuration uses `localhost` for **wstore**, update it to `127.0.0.1`.
* Introduced protocol selection (tcp, tcp4, tcp6) using the `WALLARM_WSTORE__SERVICE__PROTOCOL` environment variable, which can be set in `/opt/wallarm/env.list`

    The default value is `"tcp4"`.
* Fixed an issue where response context parameters configured in API Sessions were not uploaded to the Wallarm Cloud
* Introduced a new Prometheus metric `wallarm_wcli_job_export_lag` to track the average export delay for each wcli job (e.g., `reqexp`, `blkexp`, `botexp`)
* Introduced a new `$wallarm_mode` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable returns the final filtration mode applied to a malicious request, taking into account both local settings and those from the Wallarm Cloud (e.g., rules and mitigation controls) with their prioritization.
* Updated the wording on the [Wallarm-branded block page](../admin-en/configuration-guides/configure-block-page-and-code.md), the page now looks as follows:

    ![Wallarm blocking page](../images/configuration-guides/blocking-page-provided-by-wallarm-6.x.png)

### 6.5.1 (2025-09-09)

* Added support for [blocking attackers by API sessions](../api-sessions/blocking.md)
* Exposed [**wcli** Controller metrics endpoint](../admin-en/wcli-metrics.md) for external monitoring
* Relaxed content-type validation in [API Specification Enforcement](../api-specification-enforcement/overview.md): requests with image MIME types (`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/avif`, `image/heic`, `image/heif`, `image/bmp`, `image/tiff`, `image/svg+xml`) are no longer rejected
* Bumped Go version to 1.24
* Fixed the behavior of the [`wallarm_wstore_throttle_mode`](../admin-en/wstore-metrics.md#wallarm_wstore_throttle_mode) Prometheus metric, which previously did not return to the normal state (`0`) after throttling ended 

### 6.4.0 (2025-07-31)

* Introduced a new `wallarm_block_reason` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable adds information to the log on the reason for request blocking (detected attack, part of bot activity, denylist, etc.)
* Introduced the new [`wallarm_export_streams`](../admin-en/configure-parameters-en.md#wallarm_export_streams) Wallarm directive which controls whether the Node exports information about long-lived streaming connections to the internal postanalytics storage (wstore)

    By default, `wallarm_export_streams` is set to `off`. When enabled, the Node sends stream and message data to wstore, allowing [API Discovery](../api-discovery/overview.md) to build the API inventory and display gRPC/WebSocket endpoints in the Wallarm Console UI.
* Fixed the stuffed credentials export to the Cloud
* Improved GraphQL parser
* Bug fixes and internal improvements

### 6.3.1 (2025-07-23)

* Fixed memory leak

### 6.3.0 (2025-07-08)

* Added support for [file upload restriction policy](../api-protection/file-upload-restriction.md) via mitigation controls
* Added support for [unrestricted resource consumption](../attacks-vulns-list.md#unrestricted-resource-consumption) mitigation by [API Abuse Prevention](../api-abuse-prevention/overview.md)
* In rules, the separator used in [**xml_tag**](../user-guides/rules/request-processing.md#xml) values that combine a URI, namespace, and tag name has been changed from `:` to `|`
* Internal improvements

### 6.2.0 (2025-06-20)

* Added support for [mitigation control-based](../api-protection/graphql-rule.md#mitigation-control-based-protection) **GraphQL API Protection**
* Optimized stream handling for gRPC traffic
* Optimized stream handling for gRPC traffic
* Added the `streams` and `messages` parameters to the [`/wallarm-status` service](../admin-en/configure-statistics-service.md) output to report the number of processed gRPC/WebSocket streams and messages
* Added support for [SSL/TLS and mTLS](../admin-en/installation-postanalytics-en.md#ssltls-and-mtls-between-the-nginx-wallarm-module-and-the-postanalytics-module) between the NGINX-Wallarm module and the postanalytics module when they are installed separately
* Fixed [wstore](../admin-en/wstore-metrics.md#metrics-endpoint) ports binding: now bound to `127.0.0.1` instead of `0.0.0.0`
* Minor bug fixes

### 6.1.0 (2025-05-09)

* Bugfix: Attacks originating from allowlisted sources are no longer shown in the **Attacks** section
* wstore logs now include `"component": "wstore"` for easier identification

### 6.0.1 (2025-04-22)

* Fixed the [CVE-2024-56406](https://nvd.nist.gov/vuln/detail/CVE-2024-56406), [CVE-2025-31115](https://nvd.nist.gov/vuln/detail/CVE-2025-31115) vulnerabilities

### 6.0.0 (2025-04-03)

* Initial release 6.0, [see changelog](what-is-new.md)

## Google Cloud Platform Image

[How to upgrade](cloud-image.md)

### wallarm-node-6-13-5-20261105-160424 (2026-11-06)

* Fixed security vulnerabilities:

    * [CVE-2026-78661](https://nvd.nist.gov/vuln/detail/CVE-2026-78661)
    * [CVE-2026-97045](https://nvd.nist.gov/vuln/detail/CVE-2026-97045)

### wallarm-node-6-13-4-20261026-124042 (2026-10-26)

* Removed the distrusted eMudhra emSign root certificates (emSign Root CA - C1, emSign ECC Root CA - C3, and emSign ECC Root CA - G3) from the Node's bundled CA certificate store

### wallarm-node-6-13-3-20261023-145741 (2026-10-23)

* Bumped Go version to 1.26.9
* Fixed security vulnerabilities:

    * [GHSA-6q48-6c7w-9gw2](https://github.com/advisories/GHSA-6q48-6c7w-9gw2)
    * [CVE-2026-103111](https://nvd.nist.gov/vuln/detail/CVE-2026-103111)
    * [CVE-2026-111497](https://nvd.nist.gov/vuln/detail/CVE-2026-111497)
    * [CVE-2026-4775](https://nvd.nist.gov/vuln/detail/CVE-2026-4775)
    * [CVE-2026-56851](https://nvd.nist.gov/vuln/detail/CVE-2026-56851)
    * [CVE-2026-77214](https://nvd.nist.gov/vuln/detail/CVE-2026-77214)
    * [CVE-2026-78667](https://nvd.nist.gov/vuln/detail/CVE-2026-78667)
    * [CVE-2026-78669](https://nvd.nist.gov/vuln/detail/CVE-2026-78669)
    * [CVE-2026-97031](https://nvd.nist.gov/vuln/detail/CVE-2026-97031)
    * [CVE-2026-97687](https://nvd.nist.gov/vuln/detail/CVE-2026-97687)
    * [CVE-2026-97689](https://nvd.nist.gov/vuln/detail/CVE-2026-97689)
    * [CVE-2026-102633](https://nvd.nist.gov/vuln/detail/CVE-2026-102633)
    * [CVE-2026-46675](https://nvd.nist.gov/vuln/detail/CVE-2026-46675)
    * [CVE-2026-56866](https://nvd.nist.gov/vuln/detail/CVE-2026-56866)
    * [CVE-2026-78659](https://nvd.nist.gov/vuln/detail/CVE-2026-78659)
    * [CVE-2026-78660](https://nvd.nist.gov/vuln/detail/CVE-2026-78660)
    * [CVE-2026-78663](https://nvd.nist.gov/vuln/detail/CVE-2026-78663)
    * [CVE-2026-85091](https://nvd.nist.gov/vuln/detail/CVE-2026-85091)
    * [CVE-2026-94439](https://nvd.nist.gov/vuln/detail/CVE-2026-94439)
    * [CVE-2026-94440](https://nvd.nist.gov/vuln/detail/CVE-2026-94440)
    * [CVE-2026-94448](https://nvd.nist.gov/vuln/detail/CVE-2026-94448)
    * [CVE-2026-97030](https://nvd.nist.gov/vuln/detail/CVE-2026-97030)
    * [CVE-2026-97032](https://nvd.nist.gov/vuln/detail/CVE-2026-97032)
    * [CVE-2026-97688](https://nvd.nist.gov/vuln/detail/CVE-2026-97688)

### wallarm-node-6-13-2-20260924-135220 (2026-09-24)

* Fixed the per-message processing time limit for long-lived streams (WebSocket, gRPC, SSE)
* Fixed security vulnerabilities:

    * [CVE-2026-93990](https://nvd.nist.gov/vuln/detail/CVE-2026-93990)
    * [CVE-2026-76641](https://nvd.nist.gov/vuln/detail/CVE-2026-76641)
    * [CVE-2026-66046](https://nvd.nist.gov/vuln/detail/CVE-2026-66046)
    * [CVE-2026-76642](https://nvd.nist.gov/vuln/detail/CVE-2026-76642)
    * [CVE-2026-78408](https://nvd.nist.gov/vuln/detail/CVE-2026-78408)
    * [CVE-2026-78410](https://nvd.nist.gov/vuln/detail/CVE-2026-78410)
    * [CVE-2026-76956](https://nvd.nist.gov/vuln/detail/CVE-2026-76956)
    * [CVE-2026-76957](https://nvd.nist.gov/vuln/detail/CVE-2026-76957)

### wallarm-node-6-13-1-20260827-130319 (2026-08-27)

* Fixed security vulnerabilities:

    * [CVE-2026-63073](https://nvd.nist.gov/vuln/detail/CVE-2026-63073)
    * [CVE-2026-75803](https://nvd.nist.gov/vuln/detail/CVE-2026-75803)
    * [CVE-2026-63076](https://nvd.nist.gov/vuln/detail/CVE-2026-63076)
    * [CVE-2026-63075](https://nvd.nist.gov/vuln/detail/CVE-2026-63075)
    * [CVE-2026-63072](https://nvd.nist.gov/vuln/detail/CVE-2026-63072)
    * [CVE-2026-54874](https://nvd.nist.gov/vuln/detail/CVE-2026-54874)
    * [CVE-2026-18798](https://nvd.nist.gov/vuln/detail/CVE-2026-18798)
    * [CVE-2026-14457](https://nvd.nist.gov/vuln/detail/CVE-2026-14457)
    * [CVE-2026-14456](https://nvd.nist.gov/vuln/detail/CVE-2026-14456)
    * [CVE-2026-63074](https://nvd.nist.gov/vuln/detail/CVE-2026-63074)
    * [CVE-2026-39821](https://nvd.nist.gov/vuln/detail/CVE-2026-39821)
    * [CVE-2026-56862](https://nvd.nist.gov/vuln/detail/CVE-2026-56862)
    * [CVE-2026-56859](https://nvd.nist.gov/vuln/detail/CVE-2026-56859)
    * [CVE-2026-56853](https://nvd.nist.gov/vuln/detail/CVE-2026-56853)
    * [CVE-2026-46600](https://nvd.nist.gov/vuln/detail/CVE-2026-46600)
    * [CVE-2026-33818](https://nvd.nist.gov/vuln/detail/CVE-2026-33818)
    * [CVE-2026-56858](https://nvd.nist.gov/vuln/detail/CVE-2026-56858)
    * [CVE-2026-56860](https://nvd.nist.gov/vuln/detail/CVE-2026-56860)

### wallarm-node-6-13-0-20260729-094623 (2026-07-29)

* Added Server-Sent Events (SSE) response analysis, enabled by default and controlled by the [`wallarm_parse_sse`](../admin-en/configure-parameters-en.md#wallarm_parse_sse) directive, improving discovery of [MCP servers](../api-discovery/exploring.md#mcp-servers)
* Improved [DoS protection](../api-protection/dos-protection.md) mitigation control accuracy

### wallarm-node-6-12-7-20260625-060642 (2026-06-25)

* Added the [`wallarm_enable_mcp_global`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp_global) directive to enable or disable downloading MCP rules and schemas from the Wallarm Cloud (enabled by default)

### wallarm-node-6-12-6-20260622-033906 (2026-06-22)

* Improved [MCP (Model Context Protocol)](../api-discovery/exploring.md#mcp-servers) traffic analysis logging — the Node no longer produces excessive log output when there is no MCP traffic
* Fixed a vulnerability in [API Specification Enforcement](../api-specification-enforcement/overview.md)

### wallarm-node-6-12-5-20260610-102606 (2026-06-12)

* Fixed the [CVE-2026-49975](https://nvd.nist.gov/vuln/detail/CVE-2026-49975) NGINX vulnerability

### wallarm-node-6-12-4-20260604-145803 (2026-06-04)

* Changed the [Limit data export](../admin-en/export-to-cloud.md) rule — when applied, the node now preserves the request structure (parameter names and nesting) and masks only the values, instead of switching the matched traffic to metadata only

### wallarm-node-6-12-3-20260522-031313 (2026-05-25)

* Added BoringSSL compatibility — the Wallarm NGINX module can now run on BoringSSL-linked NGINX builds. [JA4 TLS fingerprinting](../admin-en/configure-parameters-en.md#wallarm_fingerprint) and encrypted upstream traffic to the postanalytics service are disabled when the build lacks the required symbols
* Fixed the HEX parser producing false detections on very short alphanumeric inputs such as two-character values
* Fixed HEX-encoded points in serialized requests causing parsing errors in the postanalytics service and [API Discovery](../api-discovery/overview.md)
* Fixed [API Discovery](../api-discovery/overview.md) inferring the wrong content type for responses — the value is now read from request-level metadata instead of the response `Content-Type` header
* Fixed gRPC and WebSocket responses being blocked on detected infoleaks

### wallarm-node-6-12-2-20260518-171044 (2026-05-19)

* Pulled in NGINX security patches from the Debian base image: [CVE-2026-27651](https://nvd.nist.gov/vuln/detail/CVE-2026-27651), [CVE-2026-27654](https://nvd.nist.gov/vuln/detail/CVE-2026-27654), [CVE-2026-27784](https://nvd.nist.gov/vuln/detail/CVE-2026-27784), [CVE-2026-28753](https://nvd.nist.gov/vuln/detail/CVE-2026-28753), [CVE-2026-28755](https://nvd.nist.gov/vuln/detail/CVE-2026-28755), [CVE-2026-32647](https://nvd.nist.gov/vuln/detail/CVE-2026-32647), [CVE-2026-40701](https://nvd.nist.gov/vuln/detail/CVE-2026-40701), [CVE-2026-42934](https://nvd.nist.gov/vuln/detail/CVE-2026-42934), [CVE-2026-42945](https://nvd.nist.gov/vuln/detail/CVE-2026-42945), and [CVE-2026-42946](https://nvd.nist.gov/vuln/detail/CVE-2026-42946).

### wallarm-node-6-12-1-20260512-212132 (2026-05-12)

* Internal improvements

### wallarm-node-6-12-0-20260501-220140 (2026-05-04)

* Added support for [MCP server discovery](../api-discovery/exploring.md#mcp-servers) in API Discovery
* Added support for [MCP Sessions](../api-sessions/mcp-sessions.md)
* Added [MCP mitigation controls](../agentic-ai/mcp-mitigation-controls.md): ACL policy, request verification, and tool input schema enforcement
* Added the [`wallarm_enable_mcp`](../admin-en/configure-parameters-en.md#wallarm_enable_mcp) directive to enable or disable MCP traffic inspection (enabled by default)

    Set it to `off` to stop MCP processing on deployments that do not use MCP discovery and protection.
* Added HEX encoding attack detection — the Node now decodes and analyzes HEX-encoded payloads, improving protection against obfuscation-based bypass techniques
* Added per-tenant statistics and logging in [multi-tenant](../installation/multi-tenant/overview.md) deployments:

    * The [`wallarm_partner_client_uuid`](../admin-en/configure-parameters-en.md#wallarm_partner_client_uuid) directive now accepts an optional human-readable label
    * Two new NGINX variables (`$wallarm_partner_client_uuid`, `$wallarm_partner_client_label`) are available for use in [extended log formats](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)
    * The [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint now includes per-tenant traffic breakdown in both JSON and Prometheus output formats — per-application (`wallarm_*_per_app_total` metrics) and per-group (`wallarm_*_per_group_total` metrics) via the [`wallarm_status_group`](../admin-en/configure-parameters-en.md#wallarm_status_group) directive
* Added `?format=json` and `?format=prometheus` query parameter support to the [`wallarm_status`](../admin-en/configure-statistics-service.md) endpoint, allowing the output format to be overridden at request time
* Fixed [API Specification Enforcement](../api-specification-enforcement/overview.md) incorrectly reporting requests as "undefined endpoint" for OpenAPI specs that define a base path in the `servers` block
* Bumped Go version to 1.26.1

### wallarm-node-6-11-3-20260422-125758 (2026-04-29)

* Fixed intermittent errors in custom ruleset loading and GraphQL processing
* Fixed NGINX worker crash (signal 11) when serving [custom blocking pages](../admin-en/configuration-guides/configure-block-page-and-code.md) configured via file path while response header modification rules were active

### wallarm-node-6-11-2-20260327-122303 (2026-03-27)

* Internal improvements

### wallarm-node-6-11-1-20260325-092834 (2026-03-25)

* Added [authentication flow detection](../api-discovery/authentication.md) in API Discovery — automatically identifies authentication methods used by each endpoint and highlights unauthenticated endpoints
* Fixed empty response (`000` status code) instead of [custom block page](../admin-en/configuration-guides/configure-block-page-and-code.md) when [`ngx_http_auth_request_module`](https://nginx.org/en/docs/http/ngx_http_auth_request_module.html) is used
* Fixed the [GHSA-6g7g-w4f8-9c9x](https://github.com/advisories/GHSA-6g7g-w4f8-9c9x) vulnerability
* Bumped Go version to 1.26.1

### wallarm-node-6-10-3-20260312-143020 (2026-03-16)

* Fixed a memory leak in the [API Specification Enforcement](../api-specification-enforcement/overview.md) component that caused steadily increasing memory consumption and eventual OOMKill pod restarts

### wallarm-node-6-10-2-20260310-115237 (2026-03-10)

* Added new traffic metrics to the [`wallarm-status`](../admin-en/configure-statistics-service.md) statistics service: `bytes_blocked_in`, `bytes_blocked_out`, `bytes_blocked_by_acl_in`, and `bytes_blocked_by_acl_out`

    These counters track the volume of incoming and outgoing traffic in blocked requests, split by block reason (attack/overlimit/antibot vs. denylists). Available in JSON, Prometheus, and per-application split formats.
* Fixed a shared memory allocation bug in the statistics service initialization that could lead to data corruption under high load
* Fixed memory limit handling for **wcli** jobs
* Fixed security vulnerabilities:

    * [CVE-2025-68121](https://www.cve.org/CVERecord?id=CVE-2025-68121)
    * [CVE-2026-25646](https://www.cve.org/CVERecord?id=CVE-2026-25646)
    * [CVE-2025-61726](https://www.cve.org/CVERecord?id=CVE-2025-61726)

### wallarm-node-6-10-1-20260218-104823 (2026-02-18)

* Added support for circular references in OpenAPI specifications uploaded for [API Specification Enforcement](../api-specification-enforcement/overview.md)

### wallarm-node-6-10-0-20260206-084755 (2026-02-09)

* Added support for OpenAPI v3 specifications with non-string (for example, integer) YAML keys in [API Specification Enforcement](../api-specification-enforcement/overview.md). This improves compatibility and prevents schema parsing failures
* Fixed an issue where the Node sent too many requests in a single batch to **wstore**, causing submission failures

### wallarm-node-6-9-0-20260113-150813 (2026-01-15)

* Increased the frequency of session updates sent to the Wallarm Cloud. Sessions now appear in the UI faster, closer to real time
* Improved memory usage monitoring and prevention of resource exhaustion
* Fixed the [CVE-2026-21441](https://scout.docker.com/vulnerabilities/id/CVE-2026-21441) vulnerability

### wallarm-node-6-8-1-20251224-110807 (2025-12-24)

* Fixed an issue where malformed fuzzing traffic could cause NGINX crashes, as observed in logs
* Added API token masking in Node logs to prevent sensitive data exposure

### wallarm-node-6-8-0-20251219-144249 (2025-12-23)

* Bug fixes:
    * Fixed the issue where integers were not being masked when using the ["Mask sensitive data" rule](../user-guides/rules/sensitive-data-rule.md)
    * Fixed the issue where responses containing infoleak stamps were being blocked. Wallarm no longer blocks such responses, as doing so caused false detections and prevented rules from being edited
    * Fixed the issue where the [`wallarm_status` service statistics](../admin-en/configure-statistics-service.md) contained the outdated [`abnormal` metric](../admin-en/configure-statistics-service.md#usage), which was incorrectly increasing with each request. The metric and other outdated fields have been removed

### wallarm-node-6-7-3-20251211-112314 (2025-12-11)

* Fixed an issue where large or overlapping denylisted IP ranges were not being blocked in Security Edge-hosted environments

### wallarm-node-6-7-1-20251114-111054 (2025-11-17)

* Node installation now requires that no system user named `wallarm` exists
* Introduced JA4 fingerprinting in the [NGINX node](../installation/nginx-native-node-internals.md#nginx-node)

    JA4 fingerprints help detect threats and malicious clients based on TLS handshake characteristics. JA4 fingerprints are used as an additional factor when deciding to block a request.

    The feature is disabled by default. To enable it, add the following [NGINX directive](../admin-en/configure-parameters-en.md#wallarm_fingerprint) inside the `http` or `server` block:
    
    ```
    wallarm_fingerprint on;
    ```
    
* Introduced the `wallarm_fingerprint_ja4_raw` and `wallarm_fingerprint_ja4` variables to [configure extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node) when JA4 fingerprinting is enabled
* Improved Node initialization logs — added detailed information about component type, supported versions, error source, API endpoint, and Node UUID to simplify troubleshooting during the initialization stage
* Fixed the [CVE-2025-58188](https://www.cve.org/CVERecord?id=CVE-2025-58188) vulnerability
* Fixed the issue where the Node raised an error when a JWT token was sent in the `Authorization: Bearer` header
* Fixed invalid type error when editing automatically created rules for attacks detected in gRPC responses
* Fixed `'error: no error'` when processing gRPC/WebSocket response attacks

### wallarm-node-6-6-1-20251015-165327 (2025-10-16)

* Introduced support for OpenAPI 3.1 in the [API Specification Enforcement](../api-specification-enforcement/overview.md) feature — you can now upload specifications in version 3.1 format to compare traffic against them, identify mismatches, and mitigate related security risks
* Fixed the following vulnerabilities:
    
    * [CVE-2025-49796](https://nvd.nist.gov/vuln/detail/cve-2025-49796)
    * [CVE-2025-49794](https://nvd.nist.gov/vuln/detail/cve-2025-49794)
    * [CVE-2025-6021](https://nvd.nist.gov/vuln/detail/cve-2025-6021)
    * [CVE-2025-49795](https://nvd.nist.gov/vuln/detail/cve-2025-49795)
    * [CVE-2025-6170](https://nvd.nist.gov/vuln/detail/cve-2025-6170)

### wallarm-node-6-6-0-20251005-044509 (2025-10-03)

* Changed the default **wstore** binding to IPv4 (`tcp4`), it now listens only on IPv4 instead of dual‑stack

    If your configuration uses `localhost` for **wstore**, update it to `127.0.0.1`.
* Introduced protocol selection (tcp, tcp4, tcp6) using the `WALLARM_WSTORE__SERVICE__PROTOCOL` environment variable, which can be set in `/opt/wallarm/env.list`

    The default value is `"tcp4"`.
* Fixed an issue where response context parameters configured in API Sessions were not uploaded to the Wallarm Cloud
* Introduced a new Prometheus metric `wallarm_wcli_job_export_lag` to track the average export delay for each wcli job (e.g., `reqexp`, `blkexp`, `botexp`)
* Introduced a new `$wallarm_mode` variable for [extended logging](../admin-en/configure-logging.md#configuring-extended-logging-for-the-nginxbased-filter-node)

    This variable returns the final filtration mode applied to a malicious request, taking into account both local settings and those from the Wallarm Cloud (e.g., rules and mitigation controls) with their prioritization.
* Updated the wording on the [Wallarm-branded block page](../admin-en/configuration-guides/configure-block-page-and-code.md), the page now looks as follows:

    ![Wallarm blocking page](../images/configuration-guides/blocking-page-provided-by-wallarm-6.x.png)

### wallarm-node-6-5-1-20250908-174655 (2025-09-09)

* Added support for [blocking attackers by API sessions](../api-sessions/blocking.md)
* Relaxed content-type validation in [API Specification Enforcement](../api-specification-enforcement/overview.md): requests with image MIME types (`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/avif`, `image/heic`, `image/heif`, `image/bmp`, `image/tiff`, `image/svg+xml`) are no longer rejected
* Bumped Go version to 1.24
* Fixed the behavior of the [`wallarm_wstore_throttle_mode`](../admin-en/wstore-metrics.md#wallarm_wstore_throttle_mode) Prometheus metric, which previously did not return to the normal state (`0`) after throttling ended

### wallarm-node-6-4-0-20250730-083353 (2025-07-31)

* Introduced the new [`wallarm_export_streams`](../admin-en/configure-parameters-en.md#wallarm_export_streams) Wallarm directive which controls whether the Node exports information about long-lived streaming connections to the internal postanalytics storage (wstore)

    By default, `wallarm_export_streams` is set to `off`. When enabled, the Node sends stream and message data to wstore, allowing [API Discovery](../api-discovery/overview.md) to build the API inventory and display gRPC/WebSocket endpoints in the Wallarm Console UI.
* Fixed the stuffed credentials export to the Cloud
* Improved GraphQL parser
* Bug fixes and internal improvements

### wallarm-node-6-3-1-20250721-082413 (2025-07-23)

* Fixed memory leak

### wallarm-node-6-3-0-20250708-175541 (2025-07-08)

* In rules, the separator used in [**xml_tag**](../user-guides/rules/request-processing.md#xml) values that combine a URI, namespace, and tag name has been changed from `:` to `|`
* Internal improvements

### wallarm-node-6-2-0-20250618-150224 (2025-06-20)

* Optimized stream handling for gRPC traffic
* Added the `streams` and `messages` parameters to the [`/wallarm-status` service](../admin-en/configure-statistics-service.md) output to report the number of processed gRPC/WebSocket streams and messages
* Added support for [SSL/TLS and mTLS](../admin-en/installation-postanalytics-en.md#ssltls-and-mtls-between-the-nginx-wallarm-module-and-the-postanalytics-module) between the NGINX-Wallarm module and the postanalytics module when they are installed separately
* Fixed [wstore](../admin-en/wstore-metrics.md#metrics-endpoint) ports binding: now bound to `127.0.0.1` instead of `0.0.0.0`
* Minor bug fixes

### wallarm-node-6-1-0-20250508-144827 (2025-05-09)

* Bugfix: Attacks originating from allowlisted sources are no longer shown in the **Attacks** section
* wstore logs now include `"component": "wstore"` for easier identification

### wallarm-node-6-0-1-20250422-104749 (2025-04-22)

* Fixed the [CVE-2024-56406](https://nvd.nist.gov/vuln/detail/CVE-2024-56406), [CVE-2025-31115](https://nvd.nist.gov/vuln/detail/CVE-2025-31115) vulnerabilities

### wallarm-node-6-0-0-20250403-102125 (2025-04-03)

* Initial release 6.0, [see changelog](what-is-new.md)
