# Scanner Alerts <img src="../../images/ai-hypervisor-tag.svg" class="non-zoomable" style="border: none;">

<a id="intro"></a>
## What this page is for

The scanner chart ships its own Prometheus alert rules. This page is the runbook for them: for each alert, what it
means, how to confirm it, and what fixes it. Every alert asks for an action — none of them is "for information only"
except `AIHScannerBlockingActive`, which tells you enforcement is on.

The examples use the default namespace `higgs-system` and release name `aih-scanner`. Replace them with yours.

<a id="enable"></a>
## Turn the alerts on

The rules need [prometheus-operator](https://prometheus-operator.dev/) (the `PrometheusRule` resource) and
kube-state-metrics in the cluster.

```yaml
prometheus:
  enabled: true          # the scanner serves /metrics on the node IP, port 19093
  rules:
    enabled: true        # renders the PrometheusRule
    labels:
      release: kube-prometheus-stack   # whatever your Prometheus' ruleSelector matches
```

Check that Prometheus loaded them: open Prometheus → **Alerts** → the group **aih-scanner** lists 12 rules.

<a id="severities"></a>
## Severities and who acts

| Severity | Alerts | Who acts |
|---|---|---|
| `critical` | `AIHScannerKernelLaneOutsideEnforce` | the on-call engineer, at once: workload traffic on that node may be dropped |
| `error` | `AIHNodeProbesFailing`, `AIHScannerOOMKilled` | the on-call engineer, the same working day. Raise `AIHNodeProbesFailing` to `critical` on production clusters where a node's pods failing their probes should page |
| `warning` | `AIHScannerMemoryHigh`, `AIHScannerDaemonSetUnavailable`, `AIHScannerRolloutStuck`, `AIHScannerNotReporting`, `AIHScannerReportsDropped`, `AIHScannerLoopStalled`, `AIHScannerPaused`, `AIHPodsPreemptedByScheduler` | the team that owns the cluster, in working hours |
| `info` | `AIHScannerBlockingActive` | nobody, on an enforce install; on a monitor-only install, find who turned enforcement on |

Change any severity per alert:

```yaml
prometheus:
  rules:
    severity:
      AIHNodeProbesFailing: critical
```

Route staging and test clusters to a channel, not a pager: give their Prometheus an external label (for example
`environment: staging`) and match on it in Alertmanager.

<a id="one-cause-one-alert"></a>
## One cause, one notification

Add these inhibit rules and this route to your Alertmanager configuration. A rollout that touches every node then
raises one notification per cluster, and an alert whose cause is already firing stays quiet:

```yaml
inhibit_rules:
  # Filters outside enforce explain the probe failures and the "blocking" signal on that node.
  - source_matchers: [alertname="AIHScannerKernelLaneOutsideEnforce"]
    target_matchers: [alertname=~"AIHScannerBlockingActive|AIHNodeProbesFailing"]
    equal: [node]
  # An OOM kill explains the memory warning before it.
  - source_matchers: [alertname="AIHScannerOOMKilled"]
    target_matchers: [alertname="AIHScannerMemoryHigh"]
    equal: [pod]
  # A stuck rollout explains the unavailable pods.
  - source_matchers: [alertname="AIHScannerRolloutStuck"]
    target_matchers: [alertname="AIHScannerDaemonSetUnavailable"]
route:
  routes:
    - matchers: [alertname=~"AIH.*"]
      group_by: [alertname, cluster]
      group_interval: 15m
      repeat_interval: 12h
```

<a id="kernel-lane-outside-enforce"></a>
## AIHScannerKernelLaneOutsideEnforce — critical

**Means:** a scanner has kernel drop filters (tc) attached on a node where this install is not allowed to block
(`aih_scanner_tc_filters_attached > 0` while `aih_scanner_enforce_capable == 0`, for 2 minutes). Pods on that node
may lose connections.

**Confirm:** list what the scanner attached on that node:

```bash
kubectl -n higgs-system get pods -l app=aih-scanner -o wide          # find the scanner pod on the node
kubectl -n higgs-system exec <scanner-pod> -c scanner -- /usr/local/bin/higgs-scanner --node-check
```

**Fix:**

1. If workload traffic is affected, set `paused: true` in your chart values and apply them (or run
   `kubectl -n higgs-system patch configmap aih-scanner-control -p '{"data":{"paused":"true"}}'`). Every scanner
   restarts within seconds into the paused state and removes its tc filters and pinned BPF objects.
2. Send the `--node-check` output and the scanner log (`kubectl -n higgs-system logs <scanner-pod> -c scanner`) to
   Wallarm support.
3. Set `paused: false` once support confirms the fix in your scanner version.

<a id="node-probes-failing"></a>
## AIHNodeProbesFailing — error

**Means:** on a node that runs the scanner, readiness probes fail for at least 30 % of the other pods (at least 5
pods) for 10 minutes. Pods that are restarting themselves are left out, so a crash-looping app does not raise it.

**Confirm:**

```bash
kubectl get pods -A -o wide --field-selector spec.nodeName=<node> | grep -v Running
kubectl get events -A --field-selector involvedObject.kind=Pod,reason=Unhealthy | grep <node>
kubectl -n higgs-system exec <scanner-pod-on-node> -c scanner -- /usr/local/bin/higgs-scanner --node-check
```

**Fix:**

- `--node-check` lists drop filters or block rules → the scanner is blocking: see
  [AIHScannerKernelLaneOutsideEnforce](#kernel-lane-outside-enforce) on a monitor install; on an enforce install,
  check **Enforcement** for the rule that matches those pods.
- Nothing listed → the cause is on the node (CPU, disk, network). Check `kubectl describe node <node>`
  (**Conditions**, **Allocated resources**).

<a id="oom-killed"></a>
## AIHScannerOOMKilled — error

**Means:** the scanner container restarted in the last 30 minutes and its last state is `OOMKilled`: it used its
whole memory limit. The restarted scanner removes whatever the old one left attached, so workload traffic is not
affected; capture on that node has a gap of about a minute.

**Confirm:**

```bash
kubectl -n higgs-system get pod <scanner-pod> -o jsonpath='{.status.containerStatuses[?(@.name=="scanner")].lastState}'
```

**Fix:** find what grew before you raise the limit. When its working set passes 85 % of the limit, the scanner
writes a heap profile (at most one an hour, the newest three kept) — the profile written before the kill is
still in the pod:

```bash
kubectl -n higgs-system cp <scanner-pod>:/tmp/aih-memprofiles ./aih-memprofiles -c scanner
go tool pprof -top ./aih-memprofiles/memprofile-<time>-heap.pb.gz
```

Send the profile and the number of scanned pods on that node to Wallarm support. Raise
`resources.limits.memory` only when the profile shows the memory is needed (for example, a node with many more
scanned pods than the others).

<a id="memory-high"></a>
## AIHScannerMemoryHigh — warning

**Means:** the scanner's working set has been above 85 % of its memory limit for 15 minutes. If it keeps growing,
[AIHScannerOOMKilled](#oom-killed) follows.

**Confirm and fix:** the scanner has already written a heap profile at this threshold. Copy and read it as for
[AIHScannerOOMKilled](#oom-killed). The metric `aih_scanner_memory_profiles_written_total` counts the profiles
written.

<a id="daemonset-unavailable"></a>
## AIHScannerDaemonSetUnavailable — warning

**Means:** some scanner pods have not been available for 15 minutes.

**Confirm:**

```bash
kubectl -n higgs-system get pods -l app=aih-scanner -o wide | grep -v Running
kubectl -n higgs-system get events --field-selector reason=Failed
kubectl -n higgs-system describe pod <pending-or-failing-pod>
```

**Fix:** the events name the cause. The usual ones: the image cannot be pulled (registry access, a mirror
missing the tag), the node has no room for the scanner's requests, or a node security policy (AppArmor, SELinux,
Pod Security) refuses the pod — [Install the Scanner](deploy.md) lists what each platform needs.

<a id="rollout-stuck"></a>
## AIHScannerRolloutStuck — warning

**Means:** two scanner versions have been running side by side for 2 hours: an upgrade started and stopped on some
nodes.

**Confirm:**

```bash
kubectl -n higgs-system rollout status ds/aih-scanner --timeout=10s
kubectl -n higgs-system get pods -l app=aih-scanner -o custom-columns=NODE:.spec.nodeName,IMAGE:.spec.containers[0].image,READY:.status.containerStatuses[0].ready
```

**Fix:** describe a pod of the new version that is not Ready; its events name the cause, as for
[AIHScannerDaemonSetUnavailable](#daemonset-unavailable). To go back, install the previous chart version.

<a id="not-reporting"></a>
## AIHScannerNotReporting — warning

**Means:** a scanner that is not paused has not finished a report cycle to the AI Hypervisor platform for 15
minutes. Its node is missing from the product's views.

**Confirm:**

```bash
kubectl -n higgs-system logs <scanner-pod> -c scanner --since=30m | grep -i -E 'pulse|error'
```

**Fix:** the scanner needs outbound HTTPS to the platform address in its values (`backendUrl`). Check the
cluster's egress (network policies, a proxy, a firewall). Reports queue in memory during an outage and are sent
when the platform is reachable again; [AIHScannerReportsDropped](#reports-dropped) fires if that queue overflows.

<a id="reports-dropped"></a>
## AIHScannerReportsDropped — warning

**Means:** in the last 30 minutes the scanner's outage queue was full and it dropped reports: that data will not
reach the platform.

**Fix:** restore the platform connection as for [AIHScannerNotReporting](#not-reporting). The queue's fill level
is `aih_scanner_pulse_retry_queued_bytes`.

<a id="loop-stalled"></a>
## AIHScannerLoopStalled — warning

**Means:** one of the scanner's main loops has made no progress for 30 minutes. The liveness probe restarts a
hung scanner; this alert says it happened, or that the restart did not help.

**Fix:** send the scanner log from before the restart (`kubectl -n higgs-system logs <scanner-pod> -c scanner
--previous`) to Wallarm support. The log line carries `event=scanner.loop_stalled` and the loop's name.

<a id="paused"></a>
## AIHScannerPaused — warning

**Means:** the kill switch has been on for 30 minutes: no capture, no discovery, no enforcement, no reports.

**Fix:** if nobody meant to keep it on, set `paused: false` in the chart values and apply them. Every scanner
resumes within seconds. Change how long a pause may last before the alert with
`prometheus.rules.pausedFor` (default `30m`).

<a id="pods-preempted"></a>
## AIHPodsPreemptedByScheduler — warning

**Means:** in the last 15 minutes Kubernetes evicted pods in a namespace to make room for higher-priority pods.
The scanner never causes this: its PriorityClass has `preemptionPolicy: Never`.

**Confirm:**

```bash
kubectl get events -A --field-selector reason=Preempted
```

**Fix:** the events name the pod that took the room. Give the cluster the capacity it lacks, or correct the
priorities of your own workloads.

<a id="blocking-active"></a>
## AIHScannerBlockingActive — info

**Means:** a scanner has block rules or kernel drop filters: enforcement is on for that node.

**Fix:** nothing on an enforce install. On a monitor-only install, check **Enforcement** for who turned the rules
on; on a node where the install may not block, [AIHScannerKernelLaneOutsideEnforce](#kernel-lane-outside-enforce)
fires as well.

<a id="logs"></a>
## Alerting on logs

If you alert on logs instead of metrics, match the stable `event=` key of a log line, never its message text:

| `event=` | When |
|---|---|
| `kernel_block_applied` | the kernel lane started dropping traffic |
| `kernel_block_lifted` | a block was removed |
| `kernel_lane_cleanup` | kernel objects of an earlier scanner version were removed |
| `scanner_paused`, `scanner_pause_changed` | the kill switch |
| `scanner.loop_stalled` | liveness is failing |
| `memory_pressure` | the working set passed the profile threshold; the line names the profile written |
