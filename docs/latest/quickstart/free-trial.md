# Wallarm Free Trial

The Wallarm free trial is a trial subscription that lets you evaluate Wallarm API Security on a demo API or on your own traffic, on your own schedule. The trial lasts **30 days or 500,000 requests, whichever comes first**. It starts with the first request to any Wallarm Node of your account, including the live demo, so the time you spend reading or preparing your environment does not count.

## Signing up for the free trial

To start the trial, sign up for Wallarm in the [US Cloud](https://us1.my.wallarm.com/signup/?utm_source=wallarm_docs&utm_campaign=free_trial_guide) or the [EU Cloud](https://my.wallarm.com/signup/?utm_source=wallarm_docs&utm_campaign=free_trial_guide). The Cloud you choose is where Wallarm stores your data.

The trial requires a work email. Sign-up does not accept free email services or disposable mailboxes.

Each company email domain can have one trial account. If a colleague has already started the trial, ask them to invite you to their account. A trial account can invite users with email addresses at its sign-up domain and the subdomains of that domain.

## Choosing a way to try Wallarm

After you sign up, the **Get started** page offers three ways to try Wallarm. Each way lists what you need before you start, so pick the one that matches where your API traffic runs and what you can change today:

* **Live demo**: a Wallarm Node in front of a demo API receives test attacks and normal requests. Nothing in your environment changes.
* **Out-of-Band**: your API gateway, CDN, or network sends your API traffic to a Wallarm Node. The Node records attacks without blocking them.
* **Inline**: your API traffic passes through a Wallarm Node before it reaches your applications. The Node records attacks and blocks nothing until you switch it to blocking.

![Get started page with the three ways to try Wallarm](../images/quickstart/free-trial-get-started.png)

To change the way you picked, use **Start over**. If your setup already routes traffic to a Wallarm Node, Wallarm Console first tells you what to undo, for example, to point your host back to your origin.

### Live demo

The live demo shows Wallarm detecting attacks before you connect anything of your own. You choose where the demo runs:

* **Wallarm-hosted**: Wallarm runs the Node on [Security Edge](../installation/security-edge/overview.md), runs the demo API, and sends the traffic. You install nothing.
* **Self-hosted: Docker**: one file runs the Node, a demo API, and the test traffic in [Docker](../admin-en/installation-docker-en.md) on your machine. You need Docker with Compose and outbound access to Wallarm and Docker Hub. Run the file yourself or give the setup prompt to your [AI agent](#setting-up-with-an-ai-agent).

![Live demo with its two hosting options](../images/quickstart/free-trial-live-demo.png)

The test attacks appear in the [**Attacks**](../user-guides/events/check-attack.md) section within minutes. [API Discovery](../api-discovery/overview.md) needs a few more minutes to build the inventory of the demo API. The Node starts in monitoring [mode](../admin-en/configure-wallarm-mode.md). To see the same attacks blocked, switch the demo host to blocking from the demo page and send the traffic again.

The first request of the demo starts your free trial, and your own traffic later counts toward the same trial. When you click **Finish**, Wallarm removes the demo Node and its blocking rule. If you do not finish the demo, Wallarm removes its Node 24 hours after the demo starts.

### Out-of-Band

In an Out-of-Band (OOB) setup, the platform that already handles your API traffic sends that traffic to a Wallarm Node. Most platforms send a copy of each request, so nothing waits for the Node and nothing is blocked. [IBM API Connect](../installation/connectors/ibm-api-connect.md), [MuleSoft Mule Gateway](../installation/connectors/mulesoft.md), and [Gloo Gateway](../installation/connectors/gloo.md) send each request to the Node and wait for its verdict instead. In monitoring mode, the Node records attacks and blocks nothing.

![Out-of-Band with the gateway, CDN, or traffic mirror selector](../images/quickstart/free-trial-out-of-band.png)

The trial supports the following platforms. Amazon API Gateway and eBPF in Kubernetes give API Discovery only: Wallarm builds your API inventory from their traffic but does not look for attacks in it.

| Platform | Hosted by Wallarm: Security Edge | Self-hosted: your infrastructure |
| --- | --- | --- |
| [Amazon API Gateway](../installation/connectors/aws-api-gateway.md) (API Discovery only) | Yes | Yes |
| [Apigee](../installation/connectors/apigee.md) | Yes | Yes |
| [Azure API Management](../installation/connectors/azure-api-management.md) | Yes | Yes |
| [Gloo Gateway](../installation/connectors/gloo.md) | No | Yes |
| [IBM API Connect](../installation/connectors/ibm-api-connect.md) | Yes | Yes |
| [Istio Ingress](../installation/connectors/istio.md) | No | Yes |
| [MuleSoft Flex Gateway](../installation/connectors/mulesoft-flex.md) | Yes | Yes |
| [MuleSoft Mule Gateway](../installation/connectors/mulesoft.md) | Yes | Yes |
| [Akamai](../installation/connectors/akamai-edgeworkers.md) | Yes | Yes |
| [Amazon CloudFront](../installation/connectors/aws-lambda.md) | Yes | Yes |
| [Cloudflare](../installation/connectors/cloudflare.md) | Yes | Yes |
| [Fastly](../installation/connectors/fastly.md) | Yes | Yes |
| [eBPF in Kubernetes](../installation/oob/ebpf/deployment.md) (API Discovery only) | No | Yes |
| [TCP traffic mirror](../installation/oob/tcp-traffic-mirror/deployment.md) | No | Yes |

With **Hosted by Wallarm: Security Edge**, Wallarm hosts the Node in AWS, in the region that serves your Wallarm Cloud, as a [Security Edge connector](../installation/security-edge/se-connector.md). You only change your platform: download the Wallarm code for it and install that code. With **Self-hosted: your infrastructure**, you install the Node, yourself or with an AI agent that has access to that machine or cluster.

### Inline

In an inline setup, the Wallarm Node sits in front of your application and every request passes through it. This is the setup that can block attacks once you switch the Node to blocking mode. You choose where the Node runs:

* **Hosted by Wallarm: Security Edge**: your host's DNS points at [Security Edge Inline](../installation/security-edge/inline/overview.md), where Wallarm hosts the Node in AWS, in the region that serves your Wallarm Cloud. You need two DNS records for your domain, added by you or by whoever manages its DNS, and a host whose servers are reachable from the internet.
* **Self-hosted: your infrastructure**: the Node runs on [Docker](../admin-en/installation-docker-en.md), [Linux](../installation/nginx/all-in-one.md), or [Kubernetes](../admin-en/installation-kubernetes-en.md). You need a machine or cluster that can reach your application.

!!! warning "Point DNS back before the trial ends"
    When the trial ends, Wallarm deletes the Security Edge Node. Requests to your host then go nowhere until DNS points back to your origin, or until your CDN or WAF sends them to your servers again. Wallarm emails you 7 days and 1 day before the trial ends.

## Setting up with an AI agent

Every step that installs or connects a Wallarm Node has two tabs: **Prompt for your AI agent** and **Manual**. The prompt tab gives a ready-made prompt for the AI agent you already use, such as a coding agent in your terminal. Wallarm does not run the agent: you choose it, run it, and decide what it may do.

![Install step with the prompt for your AI agent](../images/quickstart/free-trial-ai-prompt.png)

The agent can only do what you set it up for. Each prompt names the access it needs, for example, a shell on the machine where the Node runs with Docker on it, and outbound access to the Wallarm Cloud. Wallarm gives the agent only the node token. The prompt also tells the agent to confirm the machine or cluster with you before it installs anything, to ask you for any value it cannot find instead of inventing it, and to stop with the exact error when a step fails.

The **Include node token** option puts the [node token](../user-guides/settings/api-tokens.md) into the prompt, so the token also stays in the chat history of your agent. Leave the option off when your agent can get the token outside the chat.

## Tracking the trial

Before the first request, the trial counter in Wallarm Console shows that the trial starts with the first request to a Wallarm Node. After that, it shows the days and requests left, for example, 29 days left and 1,240 of 500K requests used. In Wallarm Console → **Settings** → **Subscriptions**, the subscription list shows the trial with its request limit and its trial period of 30 days since the first request.

Wallarm emails you 7 days and 1 day before the trial ends.

## When the trial ends

The trial ends after 30 days or 500,000 requests, whichever comes first. To keep using Wallarm, contact [sales@wallarm.com](mailto:sales@wallarm.com) to upgrade. Until you upgrade, the following applies:

* You cannot use Wallarm Console.
* Wallarm deletes the Security Edge Nodes of the trial. Traffic still sent to a Security Edge Inline Node goes nowhere, so point DNS back to your origin before the trial ends. If you use a Security Edge connector, remove the Wallarm code from your platform before the trial ends.
* Self-hosted Nodes stay installed and keep their tokens. A self-hosted inline Node keeps passing traffic to your application, without protection.
* Wallarm revokes the other [API tokens](../user-guides/settings/api-tokens.md) of the account.
