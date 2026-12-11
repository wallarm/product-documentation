* [Docker](https://docs.docker.com/engine/install/) installed on your host system
* Access to Docker Hub to download the [`wallarm/node`](https://hub.docker.com/r/wallarm/node) Docker image: `https://auth.docker.io`, `https://registry-1.docker.io` and `https://production.cloudfront.docker.com`. Please ensure the access is not blocked by a firewall. For the full list of Docker domains, see the [Docker documentation](https://docs.docker.com/desktop/setup/allow-list/)
* Access to the account with the **Administrator** role in Wallarm Console in the [US Cloud](https://us1.my.wallarm.com/) or [EU Cloud](https://my.wallarm.com/)
* Access to `https://us1.api.wallarm.com` if working with US Wallarm Cloud or to `https://api.wallarm.com` if working with EU Wallarm Cloud. Please ensure the access is not blocked by a firewall
* Access to the IP addresses and their corresponding hostnames (if any) listed below. This is needed for downloading updates to attack detection rules and [API specifications][api-policy-enf-docs], as well as retrieving precise IPs for your [allowlisted, denylisted, or graylisted][ip-lists-docs] countries, regions, or data centers

    --8<-- "../include/wallarm-cloud-ips.md"
