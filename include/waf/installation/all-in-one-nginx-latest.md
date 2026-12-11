Install an NGINX version that the all-in-one installer supports. The latest NGINX release may not be supported yet: before you install NGINX, check the versions supported by the installer version in [NGINX version compatibility](../nginx-compatibility.md).

* **NGINX `stable`** - see how to install it in the NGINX [documentation](https://docs.nginx.com/nginx/admin-guide/installing-nginx/installing-nginx-open-source/).
* **NGINX Mainline** - see how to install it in the NGINX [documentation](https://docs.nginx.com/nginx/admin-guide/installing-nginx/installing-nginx-open-source/).
* **NGINX Plus** - see how to install it in the NGINX [documentation](https://docs.nginx.com/nginx/admin-guide/installing-nginx/installing-nginx-plus/).
* **Distribution-Provided NGINX** - to install, use the following commands:

    === "Debian"
        ```bash
        sudo apt update 
        sudo apt -y install --no-install-recommends nginx
        ```
    === "Ubuntu"
        ```bash
        sudo apt-get update
        sudo apt-get install nginx
        ```
    === "CentOS"
        ```bash
        sudo yum -y update 
        sudo yum install -y nginx
        ```
    === "AlmaLinux, Rocky Linux or Oracle Linux"
        ```bash
        sudo yum -y update 
        sudo yum install -y nginx
        ```
    === "RHEL"
        ```bash
        sudo yum -y update 
        sudo yum install -y nginx
        ```

    !!! warning "Distribution NGINX on Debian 12, Debian 13 and Ubuntu 25.10"
        Each installer version accepts only the distribution NGINX builds from its list of known builds. On Debian 12, Debian 13 and Ubuntu 25.10, the latest NGINX security update may not be on this list yet. In this case, the installer stops with the `Could not find the Wallarm module compatible with your NGINX version` message.
