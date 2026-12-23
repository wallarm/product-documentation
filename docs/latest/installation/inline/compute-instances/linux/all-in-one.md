# Deploying NGINX Node with All-in-One Installer

An **all-in-one installer** is designed for installing Wallarm node as a dynamic module for NGINX in Linux-based environments for [inline traffic filtration][inline-docs]. NGINX must be installed before you run the installer: the installer identifies your operating system and NGINX version, and picks the Wallarm module that matches your NGINX build. All Wallarm components are bundled in the installer.

The **all-in-one installer** provides a simple node installation process by automatically performing the following actions:

1. Checking your OS and NGINX version.
1. Selecting the Wallarm module that matches your NGINX build.
1. Copying the bundled Wallarm components to `/opt/wallarm`.
1. Connecting the installed Wallarm module to your NGINX.
1. Connecting the filtering node to Wallarm Cloud using the provided token.

## Use cases

--8<-- "../include/waf/installation/all-in-one/use-cases.md"

## Requirements

--8<-- "../include/waf/installation/all-in-one-requirements-latest.md"

## Step 1: Install NGINX and dependencies

--8<-- "../include/waf/installation/all-in-one-nginx-latest.md"

## Step 2: Prepare Wallarm token

--8<-- "../include/waf/installation/all-in-one-token.md"

## Step 3: Download all-in-one Wallarm installer

--8<-- "../include/waf/installation/all-in-one-installer-download.md"

## Step 4: Run all-in-one Wallarm installer

--8<-- "../include/waf/installation/all-in-one-installer-run.md"

Commands in the further steps are the same for x86_64 and ARM64 installations.

## Step 5: Enable Wallarm node to analyze traffic

--8<-- "../include/waf/installation/common-steps-to-enable-traffic-analysis-inline.md"

## Step 6: Restart NGINX

--8<-- "../include/waf/installation/restart-nginx-systemctl.md"

## Step 7: Configure sending traffic to Wallarm node

--8<-- "../include/waf/installation/sending-traffic-to-node-inline.md"

## Step 8: Test Wallarm node operation

--8<-- "../include/waf/installation/test-waf-operation-no-stats.md"

## Step 9: Fine-tune deployed solution

The dynamic Wallarm module with default settings is installed. The filtering node may require some additional configuration after deployment.

Wallarm settings are defined using the [NGINX directives][waf-directives-instr] or the Wallarm Console UI. Directives should be set in the following files on the machine with the Wallarm node:

* `/etc/nginx/sites-available/default` (Debian and Ubuntu distribution packages), `/etc/nginx/conf.d/default.conf` (NGINX packages from nginx.org) or `/etc/nginx/nginx.conf` (RHEL-based distribution packages) for the settings on the server and location levels
* `/etc/nginx/nginx.conf` for the settings on the http level
* `/etc/nginx/wallarm-status.conf` with Wallarm node monitoring settings. Detailed description is available within the [link][wallarm-status-instr]

Below there are a few of the typical settings that you can apply if needed:

* [Configuration of the filtration mode][waf-mode-instr]
* [Allocating resources for Wallarm nodes][memory-instr]
* [Logging Wallarm node variables][logging-instr]
* [Using the balancer of the proxy server behind the filtering node][proxy-balancer-instr]
* [Limiting the single request processing time in the directive `wallarm_process_time_limit`][process-time-limit-instr]
* [Limiting the server reply waiting time in the NGINX directive `proxy_read_timeout`](https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_read_timeout)
* [Limiting the maximum request size in the NGINX directive `client_max_body_size`](https://nginx.org/en/docs/http/ngx_http_core_module.html#client_max_body_size)
* [Configuring dynamic DNS resolution in NGINX][dynamic-dns-resolution-nginx]

## Launch options

--8<-- "../include/waf/installation/all-in-one/launch-options.md"

## Starting the installation over

If you need to delete the Wallarm node installation and start again, follow the steps below.

!!! warning "Impact of starting the installation over"
    Starting the installation over involves stopping and deleting already running Wallarm services, thus pausing traffic filtering until reinstallation. Exercise caution in production or critical traffic environments, as this leaves traffic unfiltered and at risk.

    To upgrade an existing node (e.g., from 4.10 to 5.0), see the [upgrade instructions][upgrade-docs].

1. Remove the Wallarm settings from the NGINX configuration. Otherwise, NGINX does not start after the Wallarm files are deleted.

    * In the main NGINX configuration file (usually `/etc/nginx/nginx.conf`), delete the lines that the installer added:

        ```
        load_module /opt/wallarm/modules/<MODULE_DIRECTORY>/ngx_http_wallarm_module.so;
        include /etc/nginx/wallarm-status.conf;
        wallarm_srv_include /etc/nginx/wallarm-apifw-loc.conf;
        ```
    * Delete the `wallarm_*` directives that you added to the NGINX configuration files, for example, `wallarm_mode`.
1. Check the NGINX configuration and restart NGINX:

    ```
    sudo nginx -t
    sudo systemctl restart nginx
    ```
1. Stop the Wallarm service and delete the Wallarm files, including the file with the token, and the `wallarm` user and group:

    ```
    sudo systemctl disable --now wallarm
    sudo rm -f /usr/lib/systemd/system/wallarm.service /etc/systemd/system/wallarm.service
    sudo systemctl daemon-reload
    sudo rm -rf /opt/wallarm /etc/wallarm-override
    sudo rm -f /etc/nginx/wallarm-status.conf /etc/nginx/wallarm-apifw-loc.conf
    sudo userdel wallarm
    sudo groupdel wallarm
    ```

    If `userdel` has already deleted the `wallarm` group, `groupdel` reports that the group does not exist. You can ignore this message.
1. Continue with the reinstallation process by following the setup instructions from the [2nd step](#step-2-prepare-wallarm-token).