# Chart Values <img src="../../images/ai-hypervisor-tag.svg" class="non-zoomable" style="border: none;">

The scanner ships as a Helm chart (`wallarm/aih-scanner`, current version `2.11.1`). The tables below cover the values most customers tune. Everything else in the [chart's `values.yaml`](https://github.com/wallarm/helm-charts/tree/main/aih-scanner) has a default that rarely needs overriding.

For pod and namespace labels that control which workloads the scanner observes, see [Labels and Annotations](annotations.md).

## Required values

| Key | Description |
|---|---|
| `config.backendUrl` | URL of the AI Hypervisor backend (your tenant). Provided in the install commands on your tenant's empty-state screen. |
| `scannerPrivateKey` | HMAC private key the scanner uses to authenticate to the backend. Provided alongside `backendUrl`. Mutually exclusive with `existingSecret.name`. |
| `existingSecret.name` | Name of a pre-existing Kubernetes Secret in the scanner namespace that holds the private key. Use instead of `scannerPrivateKey` when you manage secrets externally (External Secrets Operator, sealed secrets, and so on). The scanners mount it as a file and re-read it when it changes, so a [key rotation](settings.md#rotate-the-scanner-key) needs only a new value in the Secret — no restart. Recommended: it keeps the key out of your Helm values and Git. |
| `existingSecret.key` | Key inside that Secret that holds the private key. Default `scanner-private-key`. |

## GitOps and secret tooling

Values for installs that ArgoCD or Flux render with `helm template`, and for teams that deliver
secrets with their own tooling. All are optional; the defaults behave as before. Set exactly one key
source: `scannerPrivateKey`, `existingSecret.name` or one `scannerKey.*` — the chart refuses two. See
[Kubernetes with GitOps](deploy.md#kubernetes-with-gitops-argocd-flux).

| Key | Default | Description |
|---|---|---|
| `gitops` | `false` | From 2.17.0; use 2.17.2 or later, where a default install reports Healthy. For ArgoCD: every render is identical. The proxy CA and the internal proxy and classifier tokens are created once by a PreSync Job instead of in the templates, and an existing Secret of the same name is left as it is. Requires `namespace.create: false` (ArgoCD creates the namespace) and a stable webhook certificate (`webhook.tls.certManager` or `webhook.tls.existingSecret`); the render fails with a message otherwise. Flux and plain `helm install` do not need it. |
| `upgrader.enabled` | `true` | The in-cluster upgrader patches the scanner image. Set `false` when Git owns the version (ArgoCD self-heal would revert the patch). |
| `webhook.tls.existingSecret` | (empty) | From 2.17.0. A `kubernetes.io/tls` Secret you provide (`tls.crt`, `tls.key`) for the webhook; nothing is generated. Requires `webhook.caBundle`. `webhook.tls.secretName` is an older name for it. |
| `webhook.caBundle` | (empty) | With `webhook.tls.existingSecret`: the base64 PEM of the CA that signed its certificate (public; safe to commit). |
| `webhook.tls.certManager.enabled` | `false` | From 2.17.0. cert-manager issues the webhook certificate and its CA injector fills the `caBundle`. Set `webhook.tls.certManager.issuerRef.name` (and `.kind`: `Issuer` or `ClusterIssuer`). |
| `proxy.ca.existingSecret` | (empty) | With `proxy.enabled`: a Secret with the proxy's CA (`ca.crt`, `ca.key`); nothing is generated. |
| `secret.annotations`, `secret.labels` | `{}` | From 2.17.0. Metadata on the key Secret the chart creates from `scannerPrivateKey` (none is created with `existingSecret.name`). |
| `podAnnotations`, `podLabels` | `{}` | From 2.17.0. Added to the pods of every scanner workload — for example Vault injector annotations or mesh opt-outs. `webhook.`, `upgrader.`, `collector.` and `classifier.pool.` each take their own `podAnnotations` / `podLabels` on top. Selector labels cannot be overridden. |
| `extraEnvFrom` | `[]` | From 2.17.0. Extra `envFrom` sources (Secret or ConfigMap references) for the scanner, webhook, upgrader and collector. A key passed this way is read at start; with `existingSecret.name` it is mounted as a file and a new key is picked up without a restart. |
| `scannerKey.externalSecret.*` | off | From 2.17.3. The key from your secret manager through the External Secrets Operator: `enabled: true`, `secretStoreRef.name` (and `.kind`), `remoteRef.key` (and `.property`). The operator writes the key Secret the scanners read. |
| `scannerKey.vaultStaticSecret.*` | off | From 2.17.3. The key from Vault through the Vault Secrets Operator: `enabled: true`, `path`, `property` (the key's field name), optional `vaultAuthRef`. |
| `scannerKey.sealedSecret.*` | off | From 2.17.3. The key sealed for your cluster: `enabled: true`, `encryptedKey` — the output of `kubeseal --raw --scope strict --name aih-scanner-private-key --namespace <namespace>`. Safe to commit. |
| `scannerKey.file.path`, `scannerKey.file.csi.secretProviderClass` | (empty) | From 2.17.3. The key as a file already in every scanner pod: the Vault agent injector (annotations through `podAnnotations`) or the Secrets Store CSI driver (set `csi.secretProviderClass`; the chart mounts it). |
| `scannerKey.delivery.enabled` | `true` | From 2.18.0. Scanners take a rotated key by themselves (**Rotate key** in Settings): the chart creates an empty Secret `<release>-delivered-key` and a Role that lets the scanners get and update that one Secret; every scanner component mounts it. Your key source is never written. Needs `rbac.create`; with `false`, deliver a rotated key to your key source yourself. |
| `extraImagePullSecrets` | `[]` | Names of pull Secrets that already exist in the scanner namespace (a private registry mirror), added to every scanner workload. Hooks and the admission webhook use them from 2.17.1. |
| `classifier.pool.autoscaling` | `auto` | From 2.17.2. The classifier pool's HorizontalPodAutoscaler: `auto` creates it only where the cluster serves the metrics API (metrics-server) — without it an autoscaler cannot scale and ArgoCD reports the install Degraded; `true` always; `false` never (the pool runs `classifier.pool.minReplicas`). |

## Capture

| Key | Default | Description |
|---|---|---|
| `config.scanAllPods` | `false` | When `false`, the scanner observes only pods that opted in via the labels described in [Labels and Annotations](annotations.md). When `true`, the scanner observes every pod on the node (anti-loop exclusions still apply). Use `true` for short-lived investigations only. Opt-in is the production pattern. |
| `config.continuousScanEnabled` | `false` | When `true`, the scanner re-scans labeled pods continuously. When `false`, it scans once per pod lifecycle event. |

## Profile and capabilities

| Key | Default | Description |
|---|---|---|
| `profile` | `monitor` | A preset of capabilities: `monitor` (read-only), `enforce`, or `full` (2.x behaviour). See [Scanner permissions and data](scanner-permissions.md). |
| `capabilities.<name>` | (unset) | Overrides one capability of the profile: `capture`, `inventory`, `shadowAI`, `coreDNSPatch`, `onboard`, `adopt`, `podSecurity`, `enforce`, `proxy`, `webhook`, `agents`, `selfUpgrade`, `broker`. A 2.x key you set explicitly (`proxy.enabled`, `webhook.enabled`, `coreDNS.enableLogPlugin`, `upgrader.enabled`, `agents.enabled`) takes precedence. |

| `broker.secrets` | `[]` | Secrets the `broker` capability may read, as `[{namespace, name}]`. One Role per namespace grants `get` on exactly these Secrets. Used for credential brokering (see [Behavior Cert](behavior-cert.md#kubernetes-api-and-secrets)). |

## Enforcement lanes

Three independent switches — see [Enforcement → Enforcement lanes](enforcement.md#enforcement-lanes).

| Key | Default | Description |
|---|---|---|
| `proxy.enabled` | (from the profile: on in `enforce` and `full`) | The proxy lane: inline refusals for pods in Enforce scope. Does **not** switch off the kernel lane. |
| `enforcement.kernelLane.enabled` | `true` (needs the `enforce` capability) | The kernel lane: eBPF drops and TCP resets on the scanner's node, only on pods in Enforce scope. `false` loads none of it, and on start the scanner removes any eBPF objects an earlier version left on the node. |
| `agents.runtimePolicy` | `false` | In-process runtime policy for Python and Node.js, in Enforce scope only. |

## Image and namespace

| Key | Default | Description |
|---|---|---|
| `image.tag` | the scanner release the chart ships (chart `2.11.1` ships `2.11.0`) | Override only to pin a specific scanner version. |
| `image.pullPolicy` | `IfNotPresent` | Standard image-pull semantics. |
| `imagePullSecretData` | (empty) | Base64-encoded `.dockerconfigjson` for the scanner pull secret. When set, the chart creates the secret automatically. Use when pulling from a private mirror. |
| `namespace.name` | `higgs-system` | The namespace the scanner runs in. Change when `higgs-system` collides with an existing resource. |
| `namespace.create` | `true` | Set to `false` if the namespace already exists and you do not want Helm to take ownership. |
| `clusterName` | (empty) | From 2.19.0. What AI Hypervisor calls this cluster everywhere (Infrastructure, graphs, filters, reports), for example `audit`. Empty keeps the name the scanner detects. 1-63 characters: letters, digits, space, `.`, `_`, `-`; the render fails otherwise. A label only: renaming a cluster later never splits or merges its data. Not a Kubernetes namespace. |

## Resource limits and lifecycle

| Key | Default | Description |
|---|---|---|
| `resources.requests.cpu` | `50m` (monitor), `200m` (enforce / full / proxy) | Per-scanner-pod CPU request. From 3.15.0 the default follows the profile: a monitor scanner measured under 25m at p95. |
| `resources.limits.cpu` | `2` | Per-scanner-pod CPU limit. Under burst load (50+ concurrent users with full DNAT) the scanner can reach ~950m; the limit gives headroom. |
| `resources.requests.memory` | `256Mi` (monitor), `512Mi` (enforce / full / proxy) | Per-scanner-pod memory request. |
| `resources.limits.memory` | `1536Mi` | Per-scanner-pod memory limit. |

A partial `resources` value merges over these defaults: `--set resources.requests.memory=300Mi` keeps the CPU request
and both limits.
| `terminationGracePeriodSeconds` | `75` | Must exceed `config.uploadTimeoutSeconds` so in-flight uploads complete during graceful shutdown. |
| `priorityClassName` | `""` | Empty: the chart's own PriorityClass (high priority, `preemptionPolicy: Never`), so the scanner never evicts other pods to fit on a node. Any other name is used as is, and that class decides whether the scanner preempts other pods: a class with the default `preemptionPolicy: PreemptLowerPriority` (for example a cluster-wide `high`) lets the scanner evict them. The chart prints a warning on install and upgrade when it is set. See [Nodes without room for a scanner](deploy.md#nodes-without-room-for-a-scanner). |
| `scheduling.evictToFit` | `false` | `true` uses `system-node-critical`: the scanner evicts lower-priority pods to fit on a full node (behavior before 3.7.0). Ignored when `priorityClassName` is set. |
| `rollout.maxSurge` | `1` | From 3.16.0. How many nodes start their new scanner at once during an upgrade: a number or a percentage of the nodes (`"25%"`). `1` rolls one node at a time, about a minute each. `updateStrategy` applies only with `rollout.surge: false`. |
| `scheduling.fullNodeFallbackSeconds` | `60` | Upgrade on a node too full for a second scanner pod: seconds the new pod waits for room before the old pod steps aside. `0` = never step aside. |

## Disk and retention

| Key | Default | Description |
|---|---|---|
| `config.maxDumpFiles` | `50` | Maximum scan dumps kept on disk per node before pruning. |
| `config.maxDumpAgeHours` | `12` | Maximum age before a dump is pruned. |
| `config.maxDumpSizeMb` | `200` | Maximum total dump size per node. |
| `scanOutputSizeLimit` | `1Gi` | Hard limit on the scanner's `emptyDir` volume. |

## Optional features

| Key | Default | Description |
|---|---|---|
| `agents.enabled` | `true` | Enables in-process language agents. Required for accurate user attribution on multi-hop calls. |
| `prometheus.enabled` | `false` | From 3.15.0: serves Prometheus metrics (`GET /metrics`, text format) on their own port and adds the `prometheus.io/*` scrape annotations for it. Counts and states only. See [Metrics and alerts](#metrics-and-alerts). |
| `prometheus.port` | `19093` | Port of the metrics endpoint. The scanner uses the host network, so the port opens on the node IP. |
| `prometheus.rules.enabled` | `false` | With `prometheus.enabled`: renders a `PrometheusRule` (prometheus-operator) with the scanner alerts below. |
| `prometheus.rules.labels` | `{}` | Extra labels for the `PrometheusRule`, for example the rule selector of your Prometheus. |
| `paused` | `false` | From 3.15.0: the kill switch. See [Pausing every scanner](#pausing-every-scanner). |
| `compatCheck.enabled` | `true` | From 3.15.0: the pre-upgrade compatibility check. See [Upgrade compatibility check](#upgrade-compatibility-check). |
| `compatCheck.timeoutSeconds` | `180` | Seconds all compatibility probes together may take. |
| `networkPolicy.enabled` | `false` | Creates a `NetworkPolicy` restricting scanner egress to the backend URL only. |
| `proxy.handoff.enabled` | `true` | From 3.7.0, with `proxy.enabled`. On an upgrade, the new scanner pod takes over the open connections of the old one on the same node, so database, queue and stream connections survive. Uses the host path `/run/higgs-proxy`. Set `false` to drain connections instead. See [Open connections during an upgrade](deploy.md#open-connections-during-an-upgrade). |

## Metrics and alerts

With `prometheus.enabled: true` every scanner serves these metrics at `http://<node IP>:19093/metrics`:

| Metric | Meaning |
|---|---|
| `aih_scanner_build_info{version,commit}` | Always 1. Two versions side by side for hours means a stuck rollout. |
| `aih_scanner_ready`, `aih_scanner_paused` | Start-up finished; the kill switch is on. |
| `aih_scanner_enforce_capable`, `aih_scanner_kernel_lane_enabled` | The installation may block; the kernel enforcement lane is loaded (0 in the monitor profile). |
| `aih_scanner_tc_filters_attached`, `aih_scanner_block_rules_active`, `aih_scanner_bpf_pins` | Enforcement on the node now. |
| `aih_scanner_loop_heartbeat_age_seconds{loop}` | Seconds since a main loop made progress. |
| `aih_scanner_last_pulse_timestamp_seconds`, `aih_scanner_pulses_total` | Reporting to AI Hypervisor. |
| `aih_scanner_pulse_retry_queued_bytes`, `aih_scanner_pulse_retry_dropped_total` | Reports waiting during an outage; reports lost because the buffer was full. |
| `aih_scanner_scans_total`, `aih_scanner_scans_failed_total` | Container scans. |

`prometheus.rules.enabled: true` adds these alerts:

| Alert | Fires when |
|---|---|
| `AIHScannerKernelLaneOutsideEnforce` (critical) | A node carries the scanner's traffic-drop filters while the installation may not block. |
| `AIHScannerBlockingActive` (info) | The scanner enforces a block. |
| `AIHScannerPaused` | The kill switch has been on for 30 minutes. |
| `AIHScannerNotReporting` | A scanner finished no reporting cycle for 15 minutes. |
| `AIHScannerReportsDropped` | Reports were lost because the outage buffer was full. |
| `AIHScannerRolloutStuck` | More than one scanner version has run for 2 hours. |

Alert on these metrics rather than on log text. Log lines about blocking carry a stable `event=` key —
`kernel_block_applied`, `kernel_block_lifted`, `kernel_lane_cleanup`, `scanner_paused`, `scanner_pause_changed`,
`scanner.loop_stalled` — for log-based tooling.

## Liveness

From 3.15.0 the liveness probe calls `/livez`. It fails when one of the scanner's main loops stops making progress,
so Kubernetes restarts a hung scanner. A slow or unreachable AI Hypervisor never fails it. The readiness probe still
reports start-up only.

## Pausing every scanner

`paused: true` stops every scanner without deleting anything:

1. Set `paused: true` in your values (GitOps: commit it; Helm: `helm upgrade … --reuse-values --set paused=true`).
2. The chart changes only the `<release>-control` ConfigMap. The DaemonSet does not roll out.
3. Within seconds each scanner restarts its container in the paused state: it removes its traffic-drop filters and
   pinned BPF objects, captures nothing, discovers nothing, reports nothing, and is Ready again.
4. To resume, set `paused: false` the same way.

Without GitOps you can also patch the ConfigMap directly:

```bash
kubectl -n higgs-system patch configmap aih-scanner-control -p '{"data":{"paused":"true"}}'
```

With Argo CD self-heal on, a direct patch is put back to the Git value: change the value in Git instead.

## Node check

To confirm what the scanner leaves in the kernel of each node, run the read-only node check in every scanner pod:

```bash
kubectl -n higgs-system get pods -l higgs.wallarm.com/name=aih-scanner -o name \
  | xargs -I{} kubectl -n higgs-system exec {} -c scanner -- /usr/local/bin/higgs-scanner --node-check
```

Each node prints one line, `NODE-CHECK <node> PASS` or `FAIL`, followed by every traffic-drop filter, pinned BPF
object and egress program it found. In the monitor profile, or while paused, any finding is a defect; in the enforce
and full profiles they are expected while something is blocked.

## Upgrade compatibility check

From 3.15.0 an upgrade first runs the `<release>-compat-check` Job (a Helm pre-upgrade hook; Argo CD runs it as a
PreSync hook). For every distinct node build (OS image, kernel, container runtime, architecture) it starts one
short-lived pod with the new image and the scanner's exact security settings. If a node would reject the new scanner
pods — for example `Cannot enforce AppArmor` on nodes without AppArmor — the upgrade or the sync fails with that
reason, and the running scanners stay untouched. Read the reason with:

```bash
kubectl -n higgs-system logs job/aih-scanner-compat-check
```

The probe pods are deleted after the check. The check is skipped on a first installation. It needs `rbac.create`;
`compatCheck.enabled: false` turns it off.

## Editions

From 3.16.0 the chart installs one of two editions of the same release:

| `edition` | Image | What it does |
|---|---|---|
| `full` (default) | `wallarm/aih-scanner:<version>` | Every capability the profile enables, including enforcement |
| `promo` | `wallarm/aih-scanner:<version>-sensor` | Observation only. The image contains no enforcement code; the chart uses the monitor profile and refuses to render if any action (enforce, proxy, webhook, agents, onboard, adopt, podSecurity, coreDNSPatch, broker) is turned on |

Automatic updates keep the edition: a `promo` installation moves to the next `-sensor` release, never to the `full`
image.

### Upgrading from Promo to Full without running a command

With `edition: promo` and `preconsent: true`, the scanner becomes Full on its own when your subscription includes
it. Everything Full uses is created at installation time, so a security review covers it:

| Object | State until Full |
|---|---|
| `<release>-enforcer-<capability>` ClusterRoles | Not bound: they grant nothing |
| `<release>-webhook` Deployment and MutatingWebhookConfiguration | 0 replicas; the webhook matches no pod |
| `<release>-full-edition` ConfigMap | The Full pod template and configuration, as `profile: full` renders them |
| Classifier, token and CA objects the Full pods mount; `<release>-classifier-scorer` | Present but unused; the classifier pool runs 0 replicas |
| `<release>-bpf-pin-cleanup` pre-delete hooks | Run on `helm uninstall` and remove the scanner's kernel objects and tagged iptables rules |
| `<release>-installer` ClusterRole and Role | The upgrader may bind only the roles above and update the scanner, webhook and classifier pool, each by name |

The upgrader switches to Full only when the signed configuration bundle names the Full edition, the scanners run the
`-sensor` image, and scanner rollouts are not paused in **Settings → Scanners**. If the new pods are not ready in
time, it restores the previous pod template and configuration exactly. Each step is reported in **Settings →
Scanners**. Full is never switched back to Promo automatically, and `gitops: true` turns this off (Git owns the
specification).

To see what was bound:

```bash
kubectl get clusterrolebinding -l higgs.wallarm.com/installed-by=installer
```

`helm uninstall` removes these bindings with their roles.

## Running when the platform is unreachable

With `configBundle.enabled: true`, every scanner also reads its configuration (enforcement rules, DLP policy, blocks,
runtime settings) from a signed, encrypted bundle on a CDN, and keeps the last bundle it accepted. While the platform
answers, the platform wins; the scanner checks the bundle every 15 minutes so that the fallback is known to work. A
bundle is accepted only if it is signed by your tenant's key, names your tenant, is not older than the one already
applied, and every part decrypts with the scanner's key.

### Serving a mirror

If your clusters cannot reach the CDN, serve a copy of the bundle from your own S3 bucket, MinIO or web server. The
copy needs no protection: it is signed and encrypted.

1. Export the bundle from any running scanner (it has one within 15 minutes of reaching the CDN):

    ```bash
    kubectl -n higgs-system exec <scanner pod> -c scanner -- /usr/local/bin/higgs-scanner --bundle-export > bundle.tar
    ```

    The command ends with `bundle-export: tenant <id> seq <n>, <k> objects + manifest`.
1. Unpack the archive at the root of your mirror, keeping its paths, for example `tar -xf bundle.tar -C <web root>`.
1. Add the mirror to the scanner values:

    ```yaml
    configBundle:
      enabled: true
      mirrors: ["https://mirror.example.internal"]
    ```

1. Repeat the export after rule changes that the mirror should carry. A scanner that already holds a newer bundle
   ignores an older mirror.

## Inspecting current configuration

To see what values your existing install was deployed with:

```bash
helm get values aih-scanner -n higgs-system
```

To see the rendered manifests:

```bash
helm get manifest aih-scanner -n higgs-system
```

## Updating configuration

To change Helm values, re-run `helm upgrade`:

```bash
helm upgrade aih-scanner wallarm/aih-scanner \
  --namespace higgs-system \
  --version 3.15.0 \
  --reuse-values \
  --set <KEY>=<NEW_VALUE>
```

The DaemonSet rolls out one node at a time. Scanner restarts do not interrupt observation; events buffer in memory until the new scanner attaches.
