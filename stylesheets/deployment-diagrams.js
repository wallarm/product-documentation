// Interactive deployment diagrams for installation/deployment-diagrams.md
(function () {
const root = document.getElementById('deployment-diagrams');
if (!root) return;
const BASE = location.pathname.replace(/installation\/deployment-diagrams\/?.*$/, '');
root.innerHTML = `
  <div class="dd-filters">
    <div class="dd-filter" id="dd-f-host"><span class="dd-filter-label">Hosted by</span></div>
    <div class="dd-filter" id="dd-f-via"><span class="dd-filter-label">Platform</span></div>
  </div>
  <div class="dd-options" id="dd-options" role="group" aria-label="Deployment options"></div>
  <div class="dd-panel" id="dd-panel"></div>`;

const CLIENT = { id: 'client', x: 30, y: 180, w: 160, h: 80, kind: 'ext', t: ['Clients'], s: ['apps, AI agents'] };
const ORIGIN = { id: 'origin', x: 1020, y: 180, w: 150, h: 80, kind: 'ext', t: ['Your apps'], s: ['and APIs'] };
const CLOUD  = { id: 'cloud', x: 870, y: 440, w: 300, h: 80, kind: 'cloud', t: ['Wallarm Cloud'], s: ['Console, rules, analytics'] };

const CLOUD_T = { ...CLOUD, y: 345 };  // straight-through layouts are shorter

// Blocked request returned to the client by a Node that sits in the traffic path
const blocked = (x, lx = 350, label = 'blocked') => ({ d: `M ${x},260 V 335 H 110 V 263`, kind: 'block', label, lx, ly: 329 });

function sideTopology(o) {
  return {
    groups: [
      { x: 220, y: 110, w: 770, h: 200, label: o.pathLabel, sub: o.pathSub, tag: 'you' },
      { x: 300, y: 360, w: 540, h: 175, label: o.nodeLabel, sub: o.nodeSub, tag: o.nodeTag, tagAt: 'bottom' },
    ],
    boxes: [
      CLIENT, ORIGIN, CLOUD,
      ...(o.route ? [{ id: 'route', x: 245, y: 180, w: 220, h: 80, kind: 'plain', t: o.route.t, s: o.route.s }] : []),
      { id: 'conn', x: 520, y: 180, w: 250, h: 80, kind: 'wallarm', t: o.conn.t, s: o.conn.s },
      { id: 'node', x: 520, y: 430, w: 250, h: 80, kind: 'wallarm', t: o.node.t, s: o.node.s },
    ],
    arrows: [
      ...(o.route
        ? [{ a: 'client', b: 'route', n: 1 }, { a: 'route', b: 'conn' }]
        : [{ a: 'client', b: 'conn', n: 1 }]),
      { a: 'conn', b: 'node', dir: 'down', dx: -50, n: 2, label: 'request', lside: 'left' },
      { a: 'node', b: 'conn', dir: 'up', dx: 20, kind: 'data', n: 3, label: 'pass or block', lside: 'right' },
      { a: 'conn', b: 'origin', n: 4, label: 'pass' },
      { d: 'M 540,260 V 335 H 110 V 263', kind: 'block', n: 5, nx: 330, ny: 335, label: o.mixed ? 'blocked, in-line only' : 'blocked', lx: 350, ly: 329 },
      { a: 'node', b: 'cloud', kind: 'data', y: 480 },
      // connectors that also forward the response to the Node
      ...(o.resp ? [{ d: 'M 800,287 V 450 H 773', kind: 'data', label: o.resp, lx: 812, ly: 345 }] : []),
    ],
  };
}

const OPTIONS = [
  {
    id: 'connector-basics', platforms: [["CDN", [["Cloudflare", "installation/connectors/cloudflare/"], ["CloudFront", "installation/connectors/aws-lambda/"], ["Akamai EdgeWorkers", "installation/connectors/akamai-edgeworkers/"], ["Fastly", "installation/connectors/fastly/"], ["Azion Edge", "installation/connectors/azion-edge/"]]], ["API gateways", [["Amazon API Gateway", "installation/connectors/aws-api-gateway/"], ["Kong API Gateway", "installation/connectors/standalone-kong-api-gateway/"], ["Broadcom Layer7", "installation/connectors/layer7-api-gateway/"]]], ["API management", [["MuleSoft Flex Gateway", "installation/connectors/mulesoft-flex/"], ["MuleSoft Mule Gateway", "installation/connectors/mulesoft/"], ["Apigee", "installation/connectors/apigee/"], ["Azure API Management", "installation/connectors/azure-api-management/"], ["IBM API Connect", "installation/connectors/ibm-api-connect/"], ["SAP API Management", "installation/connectors/sap-api-management/"]]], ["Kubernetes", [["Istio", "installation/connectors/istio/"], ["Kong Ingress Controller", "installation/connectors/kong-ingress-controller/"]]]], docs: [['Connectors overview', 'installation/connectors/overview/'], ['Filtration modes', 'admin-en/configure-wallarm-mode/']], name: 'How a connector works', host: 'both', via: ['any'],
    mode: 'In-line or Out-of-Band',
    summary: 'The basic pattern behind every connector: your CDN or gateway asks a Wallarm Native Node about each request.',
    change: ['Add the Wallarm connector to the CDN or gateway you already run.', 'Point it at a Wallarm Native Node, hosted by Wallarm or by you.'],
    flow: ['A request reaches your CDN or gateway.', 'The connector sends the request to the Native Node.', 'The Node answers pass or block.', 'Passed requests continue to your apps.', 'Blocked requests never reach your apps.'],
    good: ['In-line (hold and check): the request waits for the answer; attacks are blocked when the Node is set to blocking mode.', 'Out-of-Band: the Node gets a copy and nothing is held; monitoring only.'],
    draw: sideTopology({
      mixed: true, pathLabel: 'Your CDN, API gateway or proxy', pathSub: 'already in your traffic path',
      nodeLabel: 'Wallarm-hosted or yours', nodeTag: null,
      conn: { t: ['Wallarm connector'], s: ['plugin or edge code'] },
      node: { t: ['Native Node'], s: ['inspects the request'] },
    }),
  },
  {
    id: 'self-hosted-node', docs: [['All deployment options', 'installation/supported-deployment-options/'], ['In-line overview', 'installation/inline/overview/'], ['NGINX and Native Node', 'installation/nginx-native-node-internals/']], name: 'Self-hosted Node, all options', host: 'you', via: ['any'],
    mode: 'In-line or Out-of-Band',
    summary: 'You run the Wallarm Node in your own environment: in the traffic path, or beside it on a traffic copy. Pick the form that matches your platform.',
    linkGroups: [["Kubernetes", [["NGINX Ingress Controller", "admin-en/installation-kubernetes-en/"], ["Sidecar proxy", "installation/kubernetes/sidecar-proxy/deployment/"], ["Istio connector", "installation/connectors/istio/"], ["Kong Ingress Controller", "installation/connectors/kong-ingress-controller/"], ["Helm chart for Native Node", "installation/native-node/helm-chart/"], ["eBPF, Out-of-Band (beta)", "installation/oob/ebpf/deployment/"]]], ["AWS", [["AMI for NGINX Node", "installation/cloud-platforms/aws/ami/"], ["AMI for Native Node", "installation/native-node/aws-ami/"], ["Docker on ECS", "installation/cloud-platforms/aws/docker-container/"], ["Terraform module", "installation/cloud-platforms/aws/terraform-module/overview/"], ["Terraform: proxy in AWS VPC", "installation/cloud-platforms/aws/terraform-module/proxy-in-aws-vpc/"], ["Terraform: proxy for API Gateway", "installation/cloud-platforms/aws/terraform-module/proxy-for-aws-api-gateway/"]]], ["Other clouds", [["Google Cloud machine image", "installation/cloud-platforms/gcp/machine-image/"], ["Docker on Google Compute Engine", "installation/cloud-platforms/gcp/docker-container/"], ["Azure Container Instances", "installation/cloud-platforms/azure/docker-container/"], ["Alibaba Cloud ECS", "installation/cloud-platforms/alibaba-cloud/docker-container/"], ["Heroku", "installation/heroku/docker-image/"], ["Private cloud", "installation/cloud-platforms/private-cloud/"]]], ["Linux and Docker", [["All-in-one installer, NGINX Node", "installation/nginx/all-in-one/"], ["All-in-one installer, Native Node", "installation/native-node/all-in-one/"], ["Docker image, NGINX Node", "admin-en/installation-docker-en/"], ["Docker image, Native Node", "installation/native-node/docker-image/"]]], ["Out-of-Band", [["TCP traffic mirror", "installation/oob/tcp-traffic-mirror/deployment/"], ["eBPF on Kubernetes (beta)", "installation/oob/ebpf/deployment/"], ["Out-of-Band overview", "installation/oob/overview/"]]]],
    draw: {
      groups: [{ x: 220, y: 110, w: 620, h: 425, label: 'Your environment', sub: 'Kubernetes, cloud or data center', tag: 'you' }],
      boxes: [CLIENT, ORIGIN, CLOUD,
        { id: 'lb', x: 245, y: 180, w: 200, h: 80, kind: 'plain', t: ['Load balancer'], s: ['or ingress'] },
        { id: 'node', x: 520, y: 180, w: 250, h: 80, kind: 'wallarm', t: ['Wallarm Node'], s: ['in the traffic path'] },
        { id: 'oob', x: 520, y: 430, w: 250, h: 80, kind: 'wallarm', t: ['Wallarm Node'], s: ['Out-of-Band, on a copy'] }],
      arrows: [{ a: 'client', b: 'lb' }, { a: 'lb', b: 'node' }, { a: 'node', b: 'origin' }, blocked(540, 360, 'blocked, in-line only'),
        { d: 'M 345,260 V 470 H 517', kind: 'data', label: 'traffic copy', lx: 357, ly: 462 },
        { d: 'M 745,260 V 395 H 1020 V 437', kind: 'data' },
        { a: 'oob', b: 'cloud', kind: 'data', y: 470 }],
    },
  },
  {
    id: 'security-edge-inline', docs: [['Security Edge in-line overview', 'installation/security-edge/inline/overview/'], ['Deployment steps', 'installation/security-edge/inline/deployment/']], name: 'Security Edge, in-line', host: 'wallarm', via: ['dns'],
    mode: 'In-line, first hop',
    summary: 'Wallarm hosts the Nodes. You change DNS so traffic passes Security Edge before your origin.',
    change: ['Give Wallarm your origin: the address the DNS record points to today.', 'Add the certificate CNAME, one per DNS zone.', 'Add the traffic CNAME: <code>api.example.com</code> → the address Wallarm provides. Apex domains use A records.'],
    flow: ['DNS sends clients to Security Edge.', 'Wallarm Nodes inspect the request in-line.', 'Clean requests are forwarded to your origin.'],
    good: ['Nothing to install or operate.', 'Nodes run in several regions.', 'Blocked requests get a 403.', 'Before: <code>api.example.com</code> pointed straight at your origin.'],
    draw: {
      groups: [{ x: 220, y: 110, w: 770, h: 200, label: 'Security Edge', sub: 'hosted by Wallarm, multi-region', tag: 'wallarm' }],
      boxes: [CLIENT, ORIGIN, CLOUD_T,
        { id: 'edge', x: 250, y: 180, w: 290, h: 80, kind: 'plain', t: ['Wallarm edge address'], s: ['provided for your host'] },
        { id: 'node', x: 610, y: 180, w: 250, h: 80, kind: 'wallarm', t: ['Wallarm Nodes'], s: ['in-line, multi-region'] }],
      arrows: [{ a: 'client', b: 'edge', n: 1 }, { a: 'edge', b: 'node', n: 2 }, { a: 'node', b: 'origin', n: 3 }, blocked(630),
        { a: 'node', b: 'cloud', dir: 'elbow', kind: 'data' }],
    },
  },
  {
    id: 'cloudflare-security-edge', docs: [['Cloudflare connector', 'installation/connectors/cloudflare/'], ['Security Edge connectors', 'installation/security-edge/se-connector/']], name: 'Cloudflare + Security Edge', host: 'wallarm', via: ['cloudflare'],
    mode: 'In-line or Out-of-Band',
    summary: 'A Wallarm Worker in your Cloudflare zone checks each request with Wallarm-hosted Native Nodes.',
    change: ['Deploy the Wallarm Worker in Cloudflare.', 'Add a Worker route for <code>api.example.com/*</code>.', 'DNS records stay as they are.'],
    flow: ['A request reaches Cloudflare; the Worker route hands it to the Wallarm Worker.', 'The Worker sends the request to Native Nodes on Security Edge.', 'The Node answers pass or block.', 'Pass: Cloudflare forwards the request to your origin.', 'Block: the client gets a 403 at the edge.'],
    good: ['Your apps and APIs are not touched.', 'Attacks stop at the edge and never enter your environment.', 'Nodes are managed in the Wallarm Console.', 'Out-of-Band: the Node gets a copy and nothing is held or blocked; monitoring only.'],
    draw: sideTopology({
      mixed: true, resp: 'response copy', pathLabel: 'Cloudflare', pathSub: 'your zone',
      nodeLabel: 'Security Edge', nodeSub: 'hosted by Wallarm', nodeTag: 'wallarm',
      route: { t: ['Worker route'], s: ['api.example.com/*'] },
      conn: { t: ['Wallarm Worker'], s: ['connector code'] },
      node: { t: ['Native Nodes'], s: ['multi-region'] },
    }),
  },
  {
    id: 'cloudflare-your-node', docs: [['Cloudflare connector', 'installation/connectors/cloudflare/'], ['Native Node Docker image', 'installation/native-node/docker-image/']], name: 'Cloudflare + your Node', host: 'you', via: ['cloudflare'],
    mode: 'In-line or Out-of-Band',
    summary: 'The same Wallarm Worker, checking requests with a Native Node you run in your own AWS account.',
    change: ['Deploy the Wallarm Worker and a Worker route in Cloudflare.', 'Run the Wallarm Native Node Docker image, for example on ECS.', 'Put it behind a load balancer with a trusted certificate.'],
    flow: ['A request reaches Cloudflare; the Worker route hands it to the Wallarm Worker.', 'The Worker sends the request to your Native Node.', 'The Node answers pass or block.', 'Pass: Cloudflare forwards the request to your origin.', 'Block: the client gets a 403 at the edge.'],
    good: ['Your apps and APIs are not touched.', 'Out-of-Band: client traffic is not held, and a Node outage does not affect your apps.'],
    draw: sideTopology({
      mixed: true, resp: 'response copy', pathLabel: 'Cloudflare', pathSub: 'your zone',
      nodeLabel: 'Your AWS account', nodeSub: 'for example ECS', nodeTag: 'you',
      route: { t: ['Worker route'], s: ['api.example.com/*'] },
      conn: { t: ['Wallarm Worker'], s: ['connector code'] },
      node: { t: ['Native Node'], s: ['Docker image'] },
    }),
  },
  {
    id: 'cloudfront-connector', docs: [['CloudFront connector', 'installation/connectors/aws-lambda/'], ['Security Edge connectors', 'installation/security-edge/se-connector/']], name: 'CloudFront connector', host: 'both', via: ['cloudfront', 'aws'],
    mode: 'In-line or Out-of-Band',
    summary: 'Wallarm Lambda@Edge functions on your CloudFront distribution check each request with a Native Node.',
    change: ['Deploy the two Wallarm Lambda@Edge functions, request and response, in <code>us-east-1</code>.', 'Attach them to your CloudFront distribution.', 'Point them at a Wallarm Native Node, hosted by Wallarm or by you.'],
    flow: ['A request reaches CloudFront.', 'The Wallarm function sends the request to the Native Node.', 'The Node answers pass or block.', 'Passed requests continue to your origin.', 'Blocked requests never reach your origin.'],
    good: ['DNS and your origin stay as they are.', 'Requests served from the CloudFront cache are not inspected when the function runs at origin level.', 'Response bodies are not analysed.', 'Out-of-Band: the Node gets a copy and nothing is held or blocked; monitoring only.'],
    draw: sideTopology({
      mixed: true, resp: 'response metadata', pathLabel: 'Amazon CloudFront', pathSub: 'your distribution',
      nodeLabel: 'Security Edge or yours', nodeTag: null,
      conn: { t: ['Wallarm functions'], s: ['Lambda@Edge'] },
      node: { t: ['Native Node'], s: ['inspects the request'] },
    }),
  },
  {
    id: 'cloudfront-ecs', docs: [['NGINX Node on ECS', 'installation/cloud-platforms/aws/docker-container/'], ['CloudFront connector', 'installation/connectors/aws-lambda/']], name: 'CloudFront + NGINX Node on ECS', host: 'you', via: ['cloudfront', 'aws'],
    mode: 'In-line',
    summary: 'CloudFront sends traffic to a Wallarm NGINX Node in your account, which forwards it to your app load balancer.',
    change: ['Run the Wallarm NGINX Node Docker image on ECS behind its own load balancer.', 'In CloudFront, change the origin from the app load balancer to the Wallarm one.', 'DNS stays pointed at CloudFront.'],
    flow: ['Clients reach CloudFront as before.', 'CloudFront forwards to the Wallarm load balancer and Node.', 'The Node inspects the request; in blocking mode an attack gets a 403.', 'The Node forwards clean requests to your app load balancer.'],
    good: ['The Node works as an in-line reverse proxy.', 'For a setup without a proxy in the path, see the CloudFront connector option.'],
    draw: {
      groups: [{ x: 420, y: 110, w: 580, h: 200, label: 'Your AWS account', sub: 'ECS', tag: 'you' }],
      boxes: [CLIENT, CLOUD_T, { ...ORIGIN, t: ['App load'], s: ['balancer, apps'] },
        { id: 'cf', x: 225, y: 180, w: 165, h: 80, kind: 'plain', t: ['CloudFront'], s: ['DNS unchanged'] },
        { id: 'alb', x: 445, y: 180, w: 165, h: 80, kind: 'plain', t: ['Wallarm ALB'], s: ['new origin'] },
        { id: 'node', x: 655, y: 180, w: 250, h: 80, kind: 'wallarm', t: ['Wallarm NGINX Node'], s: ['Docker image on ECS'] }],
      arrows: [{ a: 'client', b: 'cf', n: 1 }, { a: 'cf', b: 'alb', n: 2 }, { a: 'alb', b: 'node', n: 3 }, { a: 'node', b: 'origin', n: 4 }, blocked(675),
        { a: 'node', b: 'cloud', dir: 'elbow', kind: 'data' }],
    },
  },
  {
    id: 'aws-api-gateway', docs: [['Amazon API Gateway connector', 'installation/connectors/aws-api-gateway/'], ['API Discovery', 'api-discovery/overview/']], name: 'Amazon API Gateway, from logs', host: 'both', via: ['apigw', 'aws'],
    mode: 'API Discovery only',
    summary: 'Wallarm builds your API inventory from API Gateway access logs in CloudWatch. Nothing is added to the traffic path.',
    change: ['Turn on CloudWatch access logging for your API Gateway stage, with the Wallarm log format.', 'Create a Lambda function with the Wallarm code and subscribe it to the log group.', 'Point it at a Wallarm Native Node, hosted by Wallarm or by you.'],
    flow: ['Clients call your APIs through API Gateway as before.', 'API Gateway forwards requests to your backends.', 'API Gateway writes an access log entry to CloudWatch Logs.', 'The Wallarm function reads new entries and sends API metadata to the Native Node.'],
    good: ['Builds the API inventory only: this connector does not detect or block attacks.', 'Works from log metadata, not from request bodies.', 'To inspect and block traffic, see the Amazon API Gateway, in-line proxy option.'],
    draw: {
      groups: [{ x: 220, y: 110, w: 465, h: 425, label: 'Your AWS account', sub: null, tag: 'you' }],
      boxes: [CLIENT, ORIGIN, { ...CLOUD, x: 975, y: 430, w: 195, s: ['API inventory'] },
        { id: 'gw', x: 245, y: 180, w: 250, h: 80, kind: 'plain', t: ['Amazon API Gateway'], s: ['your APIs'] },
        { id: 'logs', x: 235, y: 430, w: 200, h: 80, kind: 'plain', t: ['CloudWatch Logs'], s: ['access logs'] },
        { id: 'fn', x: 475, y: 430, w: 190, h: 80, kind: 'wallarm', t: ['Wallarm code'], s: ['AWS Lambda'] },
        { id: 'node', x: 730, y: 430, w: 215, h: 80, kind: 'wallarm', t: ['Native Node'], s: ['Edge or yours'] }],
      arrows: [{ a: 'client', b: 'gw', n: 1 }, { a: 'gw', b: 'origin', n: 2 },
        { a: 'gw', b: 'logs', dir: 'down', dx: -35, kind: 'data', n: 3, label: 'log entry', lside: 'right' },
        { a: 'logs', b: 'fn', kind: 'data' }, { a: 'fn', b: 'node', kind: 'data', n: 4 }, { a: 'node', b: 'cloud', kind: 'data' }],
    },
  },
  {
    id: 'aws-api-gateway-proxy', docs: [['Proxy for Amazon API Gateway', 'installation/cloud-platforms/aws/terraform-module/proxy-for-aws-api-gateway/'], ['Terraform module', 'installation/cloud-platforms/aws/terraform-module/overview/']], name: 'Amazon API Gateway, in-line proxy', host: 'you', via: ['apigw', 'aws'],
    mode: 'In-line',
    summary: 'Wallarm Nodes run as an in-line proxy in your VPC, in front of Amazon API Gateway.',
    change: ['Deploy the Wallarm Terraform module: a load balancer and Wallarm Node instances in your VPC.', 'Point the Nodes at your API Gateway.', 'For production, make the API Gateway endpoint private so traffic stays off the public network.'],
    flow: ['Clients reach the internet-facing load balancer.', 'It routes to the Wallarm Nodes, which inspect the request.', 'The Nodes proxy requests to API Gateway.', 'API Gateway calls your backends as before.'],
    good: ['Nodes run in monitoring or blocking mode.', 'API Gateway keeps all its capabilities.', 'For the API inventory alone, without a proxy, see the Amazon API Gateway, from logs option.'],
    draw: {
      groups: [{ x: 220, y: 110, w: 785, h: 200, label: 'Your AWS account', sub: 'Nodes in your VPC', tag: 'you' }],
      boxes: [CLIENT, CLOUD_T, { ...ORIGIN, x: 1025, t: ['Your'], s: ['backends'] },
        { id: 'alb', x: 240, y: 180, w: 190, h: 80, kind: 'plain', t: ['Load balancer'], s: ['internet-facing'] },
        { id: 'node', x: 475, y: 180, w: 250, h: 80, kind: 'wallarm', t: ['Wallarm Nodes'], s: ['in-line proxy'] },
        { id: 'gw', x: 770, y: 180, w: 215, h: 80, kind: 'plain', t: ['API Gateway'], s: ['regional or private'] }],
      arrows: [{ a: 'client', b: 'alb', n: 1 }, { a: 'alb', b: 'node', n: 2 }, { a: 'node', b: 'gw', n: 3 }, { a: 'gw', b: 'origin', n: 4 }, blocked(495),
        { a: 'node', b: 'cloud', dir: 'elbow', kind: 'data' }],
    },
  },
  {
    id: 'kubernetes-ingress', docs: [['Wallarm Ingress Controller', 'admin-en/installation-kubernetes-en/'], ['Annotations', 'admin-en/configure-kubernetes-annotations/']], name: 'Kubernetes ingress', host: 'you', via: ['kubernetes'],
    mode: 'In-line',
    summary: 'The Wallarm Ingress Controller, based on F5 NGINX Ingress Controller, inspects traffic inside your cluster.',
    change: ['Install the Wallarm Ingress Controller with Helm.', 'Set the mode per ingress with the <code>nginx.org/wallarm-mode</code> annotation: <code>monitoring</code> or <code>block</code>.'],
    flow: ['Clients reach the cluster load balancer.', 'The ingress controller receives the request and the Wallarm module inspects it.', 'The ingress forwards the request to the service and pod.', 'Results go to Wallarm Cloud.'],
    good: ['Covers every service exposed through the ingress.', 'Monitoring is the default mode.'],
    draw: {
      groups: [{ x: 220, y: 110, w: 965, h: 200, label: 'Your Kubernetes cluster', sub: 'for example Amazon EKS', tag: 'you' }],
      boxes: [CLIENT, CLOUD_T, { ...ORIGIN, x: 1010, t: ['Services'], s: ['and pods'] },
        { id: 'lb', x: 240, y: 180, w: 180, h: 80, kind: 'plain', t: ['Load balancer'], s: ['cluster entry'] },
        { id: 'node', x: 480, y: 180, w: 270, h: 80, kind: 'wallarm', t: ['Wallarm Ingress', 'Controller'], s: ['based on F5 NGINX'] }],
      arrows: [{ a: 'client', b: 'lb', n: 1 }, { a: 'lb', b: 'node', n: 2 }, { a: 'node', b: 'origin', n: 3 }, blocked(500),
        { a: 'node', b: 'cloud', dir: 'elbow', kind: 'data', n: 4 }],
    },
  },
  {
    id: 'kong-plugin', docs: [['Kong API Gateway connector', 'installation/connectors/standalone-kong-api-gateway/']], name: 'Kong API Gateway plugin', host: 'both', via: ['kong'],
    mode: 'In-line or Out-of-Band',
    summary: 'A Wallarm plugin in Kong checks each request with a Native Node, hosted by Wallarm or by you.',
    change: ['Enable the Wallarm Lua plugin in Kong, globally or per service.', 'Point it at a Wallarm Native Node.'],
    flow: ['A request reaches Kong.', 'The plugin sends the request to the Native Node.', 'The Node answers pass or block.', 'Passed requests continue to your services.', 'Blocked requests never reach your services.'],
    good: ['Enabled globally, it also sees service-to-service calls that go through the gateway.', 'For Kong in Kubernetes, see the Kong Ingress Controller option.', 'Out-of-Band: the Node gets a copy and nothing is held or blocked; monitoring only.'],
    draw: sideTopology({
      mixed: true, pathLabel: 'Kong API Gateway', pathSub: 'your gateway',
      nodeLabel: 'Security Edge or yours', nodeTag: null,
      conn: { t: ['Wallarm plugin'], s: ['Lua, in Kong'] },
      node: { t: ['Native Node'], s: ['inspects the request'] },
    }),
  },
  {
    id: 'kong-ingress-controller', docs: [['Kong Ingress Controller connector', 'installation/connectors/kong-ingress-controller/'], ['Helm chart for Native Node', 'installation/native-node/helm-chart/']], name: 'Kong Ingress Controller', host: 'you', via: ['kong', 'kubernetes'],
    mode: 'In-line',
    summary: 'In Kubernetes, the Wallarm plugin in Kong Ingress Controller checks each request with a Native Node running in the cluster.',
    change: ['Deploy the Wallarm Native Node in the cluster with its Helm chart.', 'Create the Wallarm plugin as a <code>KongClusterPlugin</code>.', 'Annotate each Ingress or route with <code>konghq.com/plugins</code>.'],
    flow: ['A request reaches Kong Ingress Controller.', 'The plugin sends the request to the Native Node.', 'The Node answers pass or block.', 'Passed requests continue to your services.', 'Blocked requests never reach your services.'],
    good: ['In-line only.', 'The Node is self-hosted only.', 'For Kong outside Kubernetes, see the Kong API Gateway plugin option.'],
    draw: sideTopology({
      resp: 'response copy', pathLabel: 'Kong Ingress Controller', pathSub: 'in your Kubernetes cluster',
      nodeLabel: 'Same cluster', nodeSub: 'Native Node Helm chart', nodeTag: 'you',
      conn: { t: ['Wallarm plugin'], s: ['Lua, KongClusterPlugin'] },
      node: { t: ['Native Node'], s: ['self-hosted'] },
    }),
  },
  {
    id: 'layer7-gateway', docs: [['Layer7 API Gateway connector', 'installation/connectors/layer7-api-gateway/']], name: 'Broadcom Layer7 gateway', host: 'you', via: ['layer7'],
    mode: 'In-line',
    summary: 'Wallarm policies in the Layer7 API Gateway check each request with a Native Node you run.',
    change: ['Import the two Wallarm policies, request and response, in Layer7 Policy Manager.', 'Run a Wallarm Native Node in your environment: installer, Docker image, AMI or Helm chart.', 'Add the node\'s trusted TLS certificate to Policy Manager.'],
    flow: ['A request reaches the Layer7 gateway.', 'The Wallarm policy sends the request to the Native Node.', 'The Node answers pass or block.', 'Passed requests continue to your services.', 'Blocked requests get a 403.'],
    good: ['In-line only.', 'The Node is self-hosted; on-premises it can run on a Docker host.'],
    draw: sideTopology({
      resp: 'response copy', pathLabel: 'Broadcom Layer7 API Gateway', pathSub: 'your gateway',
      nodeLabel: 'Your environment', nodeSub: 'for example a Docker host', nodeTag: 'you',
      conn: { t: ['Wallarm policies'], s: ['request and response'] },
      node: { t: ['Native Node'], s: ['self-hosted'] },
    }),
  },
];

const HOSTS = [['all', 'All'], ['wallarm', 'Wallarm'], ['you', 'You']];
const VIAS = [['all', 'All'], ['aws', 'AWS'], ['dns', 'DNS only'], ['cloudflare', 'Cloudflare'], ['cloudfront', 'CloudFront'], ['apigw', 'API Gateway'],
  ['kubernetes', 'Kubernetes'], ['kong', 'Kong'], ['layer7', 'Layer7']];
const HOST_TEXT = { wallarm: 'Wallarm-hosted', you: 'You host the Node', both: 'Wallarm-hosted or yours' };
const state = { host: 'all', via: 'all', id: OPTIONS[0].id };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function drawBox(b) {
  const cls = { ext: 'd-ext', plain: 'd-plain', wallarm: 'd-wallarm', cloud: 'd-cloud' }[b.kind];
  let tx = b.x + 16, out = `<rect class="dd-${cls}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="14"/>`;
  if (b.kind === 'wallarm') {
    const cx = b.x + 28, cy = b.y + 28;
    out += `<polygon class="dd-c-blue" points="${cx},${cy - 11} ${cx + 9.6},${cy - 5.5} ${cx},${cy} ${cx - 9.6},${cy - 5.5}"/>`
        + `<polygon class="dd-c-yellow" points="${cx - 9.6},${cy - 5.5} ${cx},${cy} ${cx},${cy + 11} ${cx - 9.6},${cy + 5.5}"/>`
        + `<polygon class="dd-c-orange" points="${cx},${cy} ${cx + 9.6},${cy - 5.5} ${cx + 9.6},${cy + 5.5} ${cx},${cy + 11}"/>`;
    tx = b.x + 50;
  }
  const lines = b.t.length + b.s.length;
  let y = b.y + b.h / 2 - (lines * 21) / 2 + 17;
  b.t.forEach(l => { out += `<text class="dd-d-title" x="${tx}" y="${y}">${esc(l)}</text>`; y += 22; });
  b.s.forEach(l => { out += `<text class="dd-d-sub" x="${tx}" y="${y}">${esc(l)}</text>`; y += 19; });
  return out;
}

function drawGroup(g) {
  let out = `<rect class="dd-d-group" x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="16"/>`
    + `<text class="dd-d-glabel" x="${g.x + 20}" y="${g.y + 32}">${esc(g.label)}</text>`;
  if (g.sub) out += `<text class="dd-d-gsub" x="${g.x + 20}" y="${g.y + 54}">${esc(g.sub)}</text>`;
  if (g.tag) {
    const text = g.tag === 'wallarm' ? 'WALLARM-HOSTED' : 'YOUR ENVIRONMENT';
    const w = text.length * 8.5 + 24, x = g.tagAt ? g.x + 18 : g.x + g.w - w - 14, y = g.tagAt ? g.y + g.h - 40 : g.y + 14;
    out += `<rect class="dd-d-tag-${g.tag[0]}" x="${x}" y="${y}" width="${w}" height="24" rx="12"/>`
      + `<text class="dd-d-tag-t dd-d-tag-${g.tag[0]}-t" x="${x + w / 2}" y="${y + 16.5}" text-anchor="middle">${text}</text>`;
  }
  return out;
}

function drawArrow(a, boxes) {
  const kind = a.kind || 'traffic', A = boxes[a.a], B = boxes[a.b];
  let d, mx, my;
  if (a.d) { d = a.d; }
  else if (a.dir === 'down') { const x = A.x + A.w / 2 + a.dx; d = `M ${x},${A.y + A.h} V ${B.y - 3}`; mx = x; my = (A.y + A.h + B.y) / 2; }
  else if (a.dir === 'up') { const x = A.x + A.w / 2 + a.dx; d = `M ${x},${A.y} V ${B.y + B.h + 3}`; mx = x; my = (A.y + B.y + B.h) / 2; }
  else if (a.dir === 'elbow') { const x = A.x + A.w / 2, y = B.y + B.h / 2; d = `M ${x},${A.y + A.h} V ${y} H ${B.x - 3}`; mx = x; my = (A.y + A.h + y) / 2; }
  else { const y = a.y || A.y + A.h / 2; d = `M ${A.x + A.w},${y} H ${B.x - 3}`; mx = (A.x + A.w + B.x) / 2; my = y; }
  let out = `<path class="dd-d-${kind}" d="${d}" marker-end="url(#dd-m-${kind})"/>`;
  if (a.label) {
    let lx = a.lx, ly = a.ly, anchor = 'middle';
    if (lx === undefined) {
      if (a.lside === 'left') { lx = mx - 20; ly = my + 4; anchor = 'end'; }
      else if (a.lside === 'right') { lx = mx + 20; ly = my + 4; anchor = 'start'; }
      else { lx = mx; ly = my - 18; }
    } else anchor = 'start';
    out += `<text class="dd-d-alabel dd-${kind}" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(a.label)}</text>`;
  }
  if (a.n) {
    const nx = a.nx ?? mx, ny = a.ny ?? my;
    out += `<circle class="dd-d-badge" cx="${nx}" cy="${ny}" r="13"/><text class="dd-d-badge-t" x="${nx}" y="${ny + 5}" text-anchor="middle">${a.n}</text>`;
  }
  return out;
}

function drawResponse(boxes) {
  const o = boxes.origin, c = boxes.client, y = 286;
  return `<path class="dd-d-resp" d="M ${o.x + o.w / 2},${o.y + o.h} V ${y} H ${c.x + c.w - 22} V ${c.y + c.h + 3}" marker-end="url(#dd-m-resp)"/>`
    + `<text class="dd-d-resp-t" x="${o.x - 12}" y="${y - 6}" text-anchor="end">response</text>`;
}

function drawDiagram(spec) {
  const boxes = Object.fromEntries(spec.boxes.map(b => [b.id, b]));
  const marker = k => `<marker id="dd-m-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path class="dd-m-${k}" d="M0,0 L10,5 L0,10 z"/></marker>`;
  const height = Math.max(...spec.boxes.concat(spec.groups).map(b => b.y + b.h)) - 60;
  return `<svg viewBox="15 85 1170 ${height}" role="img" aria-label="Deployment diagram">`
    + `<defs>${marker('traffic')}${marker('data')}${marker('block')}${marker('resp')}</defs>`
    + spec.groups.map(drawGroup).join('') + drawResponse(boxes) + spec.boxes.map(drawBox).join('')
    + spec.arrows.map(a => drawArrow(a, boxes)).join('') + `</svg>`;
}

const LEGEND = `<div class="dd-legend">
  <span><svg width="44" height="10"><path d="M0,5 H36" stroke="var(--dd-blue)" stroke-width="2.5"/><path d="M36,1 L44,5 L36,9 z" fill="var(--dd-blue)"/></svg>API traffic</span>
  <span><svg width="44" height="10"><path d="M0,5 H36" stroke="var(--dd-grey-arrow)" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M36,1 L44,5 L36,9 z" fill="var(--dd-grey-arrow)"/></svg>Wallarm data exchange</span>
  <span><svg width="44" height="10"><path d="M0,5 H36" stroke="var(--dd-red)" stroke-width="2.5"/><path d="M36,1 L44,5 L36,9 z" fill="var(--dd-red)"/></svg>Blocked request</span>
  <span><svg width="44" height="10"><path d="M0,5 H36" stroke="var(--dd-line)" stroke-width="1.5"/><path d="M36,1 L44,5 L36,9 z" fill="var(--dd-line)"/></svg>Response</span>
  <span><svg width="22" height="16"><rect x="1.5" y="1.5" width="19" height="13" rx="4" fill="none" stroke="var(--dd-orange)" stroke-width="2.5"/></svg>Wallarm component</span>
</div>`;

// The diagrams switch automatically until the reader selects an option or a filter, or presses Pause.
const LOOP_MS = 8000;
const ICON_PREV = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>';
const ICON_NEXT = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>';
function step(d) {
  const list = visible(); if (list.length < 2) return;
  state.id = list[(list.findIndex(o => o.id === state.id) + d + list.length) % list.length].id; render();
}
const ICON_PAUSE = '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="0.5" width="3" height="9" rx="0.8"/><rect x="6" y="0.5" width="3" height="9" rx="0.8"/></svg>';
const ICON_PLAY = '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 0.8v8.4a0.5 0.5 0 0 0 0.76 0.43l7-4.2a0.5 0.5 0 0 0 0-0.86l-7-4.2A0.5 0.5 0 0 0 1.5 0.8z"/></svg>';
let timer = null, hover = false;
function setLoop(on) {
  clearInterval(timer); timer = null;
  if (on) timer = setInterval(() => {
    if (hover || document.hidden) return;
    step(1);
  }, LOOP_MS);
}

function visible() {
  return OPTIONS.filter(o => (state.host === 'all' || o.host === state.host || o.host === 'both')
    && (state.via === 'all' || o.via.includes(state.via) || o.via.includes('any')));
}
const link = ([l, u]) => `<a href="${BASE}${u}">${esc(l)}</a>`;

function render() {
  const list = visible();
  if (list.length && !list.some(o => o.id === state.id)) state.id = list[0].id;
  document.getElementById('dd-options').innerHTML = list.length
    ? list.map(o => `<button type="button" class="dd-option" data-id="${o.id}" aria-current="${o.id === state.id}">${esc(o.name)}</button>`).join('')
    : `<div class="dd-empty">No option matches both filters. Clear one of them.</div>`;
  const box = document.getElementById('dd-options'), first = box.querySelector('.dd-option');
  box.classList.remove('dd-one-row');
  if (first && box.offsetHeight < first.offsetHeight * 1.5) box.classList.add('dd-one-row');
  const o = list.find(x => x.id === state.id);
  document.getElementById('dd-panel').innerHTML = !o ? '' : `
    <div class="dd-head"><div class="dd-name">${esc(o.name)}</div><div class="dd-pills"><span class="dd-pill dd-host-${o.host === 'wallarm' ? 'wallarm' : 'you'}">${HOST_TEXT[o.host]}</span><span class="dd-pill dd-mode">${esc(o.mode)}</span></div><button type="button" class="dd-chip dd-loop" id="dd-loop" aria-pressed="${!!timer}">${timer ? ICON_PAUSE + 'Pause' : ICON_PLAY + 'Play'}</button></div>
    <p class="dd-summary">${esc(o.summary)}</p>
    <div class="dd-stage"><div class="dd-canvas">${drawDiagram(o.draw)}</div>${list.length > 1 ? `<button type="button" class="dd-nav dd-prev" data-step="-1" aria-label="Previous option">${ICON_PREV}</button><button type="button" class="dd-nav dd-next" data-step="1" aria-label="Next option">${ICON_NEXT}</button>` : ''}</div>
    ${LEGEND}
    <div class="dd-docs"><span class="dd-docs-label">Guides</span>${o.docs.map(link).join('')}</div>
    ${o.linkGroups ? `<div class="dd-notes dd-links">${o.linkGroups.map(([t, items]) => `<section class="dd-note"><div class="dd-note-title">${esc(t)}</div><ul class="dd-plain">${items.map(i => `<li>${link(i)}</li>`).join('')}</ul></section>`).join('')}</div>` : `
    <div class="dd-notes">
      <section class="dd-note"><div class="dd-note-title">What you change</div><ul>${o.change.map(c => `<li>${c}</li>`).join('')}</ul></section>
      <section class="dd-note"><div class="dd-note-title">Flow</div><ol>${o.flow.map((f, i) => `<li><span class="dd-num">${i + 1}</span><span>${esc(f)}</span></li>`).join('')}</ol></section>
      <section class="dd-note"><div class="dd-note-title">Good to know</div><ul>${o.good.map(g => `<li>${g}</li>`).join('')}</ul></section>
      ${o.platforms ? `<section class="dd-note dd-wide"><div class="dd-note-title">Connectors available</div>${o.platforms.map(([t, items]) => `<p class="dd-plat"><b>${esc(t)}</b> ${items.map(link).join(', ')}</p>`).join('')}</section>` : ''}
    </div>`}`;
  for (const [key, el] of [['host', 'dd-f-host'], ['via', 'dd-f-via']])
    document.querySelectorAll(`#${el} .dd-chip`).forEach(c => c.setAttribute('aria-pressed', c.dataset.v === state[key]));
  if (o && !timer) history.replaceState(null, '', '#' + o.id);
}

function chips(el, items, key) {
  const box = document.getElementById(el);
  items.forEach(([v, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dd-chip'; b.dataset.v = v; b.textContent = label;
    b.addEventListener('click', () => { setLoop(false); state[key] = v; render(); });
    box.appendChild(b);
  });
}

chips('dd-f-host', HOSTS, 'host'); chips('dd-f-via', VIAS, 'via');
document.getElementById('dd-options').addEventListener('click', e => {
  const b = e.target.closest('.dd-option'); if (b) { setLoop(false); state.id = b.dataset.id; render(); }
});
const fromHash = location.hash.slice(1);
if (OPTIONS.some(o => o.id === fromHash)) state.id = fromHash;
else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setLoop(true);
root.addEventListener('mouseenter', () => { hover = true; });
root.addEventListener('mouseleave', () => { hover = false; });
document.getElementById('dd-panel').addEventListener('click', e => {
  if (e.target.closest('#dd-loop')) { setLoop(!timer); render(); return; }
  const nav = e.target.closest('.dd-nav');
  if (nav) { setLoop(false); step(+nav.dataset.step); document.querySelector(nav.dataset.step === '1' ? '.dd-next' : '.dd-prev').focus(); }
});
render();
})();
