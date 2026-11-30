[link-audit-log]:               audit-log.md

[link-glossary-incident]:       ../../user-guides/events/check-incident.md
[link-glossary-vulnerability]:  ../../about-wallarm/detecting-vulnerabilities.md#what-is-security-issue

[img-configure-user]:       ../../images/user-guides/settings/configure-user.png
[img-disabled-users]:       ../../images/user-guides/settings/disabled-users.png
[img-search-user]:          ../../images/user-guides/settings/search-users.png
[img-add-user]:             ../../images/user-guides/settings/integrations/webhook-examples/adding-user.png
[img-add-user-invitation-link]: ../../images/user-guides/settings/invite-user-by-link.png
[img-user-menu]:            ../../images/user-guides/settings/user-menu.png
[img-disabled-user-menu]:   ../../images/user-guides/settings/disabled-user-menu.png
[img-edit-user]:            ../../images/user-guides/settings/edit-user.png
[img-user-disable-2fa]:     ../../images/user-guides/settings/users-disable-2fa.png
[img-user-menu-disable-2fa]:    ../../images/user-guides/settings/disable-2fa-button.png
[img-disable-delete-multi]:     ../../images/user-guides/settings/users-multi-disable-access.png
[img-enable-delete-multi]:      ../../images/user-guides/settings/users-multi-enable-access.png    

# Managing Users

Invite your team members to your Wallarm account and assign each one a specific role to safeguard sensitive information and limit account actions. Manage users under **Settings** → **Users**.

Only **Administrator** and **Global Administrator** roles have user management privileges.

## User roles

Users of Wallarm clients can have the following roles:

* **Administrator** with access to all Wallarm settings.
* **Analyst** with access to view main Wallarm settings, and manage information about [attacks](../events/check-attack.md), [incidents][link-glossary-incident] and [vulnerabilities][link-glossary-vulnerability].
* **Read Only** with access to view main Wallarm settings.
* **API Developer** with access to view and download the API inventory discovered by the [API Discovery](../../api-discovery/overview.md) module. This role allows distinguishing users whose tasks only require using Wallarm to get actual data on company APIs. These users do not have access to any Wallarm Console sections except for **API Discovery**, its dashboard, and **Settings → Profile**.
* **Deploy** with access to create Wallarm filtering nodes using the `addnode` script and with no access to Wallarm Console.

    !!! warning "Using the Deploy role to install the Wallarm node 4.0"
        The **Deploy** user role is recommended to be used to install only nodes 3.6 and lower since the [`addnode` script is deprecated in the release of version 4.0](../../updating-migrating/older-versions/what-is-new.md#unified-registration-of-nodes-in-the-wallarm-cloud-by-api-tokens).

The [multitenancy](../../installation/multi-tenant/overview.md) feature also enables you to use the global roles **Global Administrator**, **Global Analyst**, **Global Read Only**. Global roles provide users with access to the technical tenant account and linked tenant accounts, regular roles provide users with access only to the technical tenant account.

More detailed information about access of different user roles to the Wallarm entities is provided in the table below. Entity management covers creating, editing, and deleting entities.

| Entity              | Administrator / Global Administrator | Analyst / Global Analyst | Read Only / Global Read Only | API Developer |
|---------------------|--------------------------------------|--------------------------|------------------------------|---|
| **Filtering nodes**       | View and manage                      | View                     | View                         | - |
| **Dashboard**       | View                                 | View                     | View                         | - |
| **Attacks**          | View and manage                      | View and manage          | View                         | - |
| **Incidents**          | View and manage                      | View and manage          | View                         | - |
| **API Sessions**          | View and manage                      | View          | View                         | - |
| **Security Issues** | View and manage                      | View and manage          | View              | - |
| **API inventory by API Discovery**   | View and manage                      | View and manage          | -                            | View and download |
| **API Specifications**   | View and manage                      | View          | View                            | View |
| **Infrastructure Discovery**   | View and manage                      | View and manage          | View                            | - |
| **Triggers**        | View and manage                      | -                        | -                            | - |
| **IP lists**       | View, manage, and export             | View, manage, and export | View and export              | - |
| **WAF Rules**           | View and manage                      | View and manage          | View                         | - |
| **Mitigation Controls**           | View and manage                      | View          | View                         | - |
| **Credential Stuffing Detection**           | View and manage                      | View and manage          | View                         | - |
| **Security Edge**    | View and manage                      | View                        | -                            | - |
| **Integrations**    | View and manage                      | -                        | -                            | - |
| **Filtration mode**        | View and manage                      | View                     | View                         | - |
| **Applications**    | View and manage                      | View                     | View                         | - |
| **Users**           | View and manage                      | -                        | View                         | - |
| **API tokens**           | Manage personal and shared tokens | Manage personal tokens | - | - |
| **Activity log**    | View                                 | -                        | View                         | - |

## Custom permissions

While standard role-based access control (RBAC) provides a helpful, high-level structure, in Wallarm, for the selected user, you can define a custom, individual permission set where every position and action is manually and individually configured. This moves control from broad buckets to precise, fine-grained settings.

To define custom permissions:

1. Select **Edit user settings** from the user's menu.
1. In the role field, select **Custom permissions**, set and save.

![User - custom permissions](../../images/user-guides/settings/user-custom-permissions.png)

Note that:

* When a new user is created and **Custom permissions** are selected, they are all denied by default, and you need to specify explicitly what to allow.
* If new features appear in the list (new releases), they will initially all be denied, and you need to allow them manually.
* If **View** permission is not selected, the user will not see the corresponding interface element and will not be able to use other permissions even if they are allowed.

## Inviting users

You can add a user to your account in two ways, both involving the creation and sharing of an invitation link. You can either have Wallarm automatically send the invitation link to the user's specified email or share the link directly with the user.

### Automatic email invitation

For this method, set up the user's role, email, and names in advance, and Wallarm will automatically send an invitation email with a link to log in and set a password to the specified user's email. The user should then follow the link to complete the signup process.

To send an invitation link automatically, click the **Add user** button and complete the form:

![New user form][img-add-user]

After submitting the form, the user will be added to your list of users and receive an email with the invitation link.

### Manual invitation link sharing

Generate an invitation link by selecting your team member's email, their role, and the link's duration using the **Invite by link** option. Then, share this link with the intended user.

![New user inv link][img-add-user-invitation-link]

This link leads them to the Wallarm signup page to create their account by choosing a password and entering their name.

After signup, they will be added to your user list and will receive a confirmation email.

### Password policy

By default, Wallarm's user password must contain:

* 8 characters
* 1 number (0-9)
* 1 lowercase letter (a-z)
* 1 uppercase letter (A-Z)
* No rotation required

A user also cannot reuse any of the 13 most recent passwords, the current one included. Administrators can change these rules for the whole company account in the [password policy settings](#password-policy-settings).

You can also contact the [Wallarm support team](https://support.wallarm.com/) to apply a stricter policy to your account.

## Automatic creation with SSO

You can manage Wallarm Console users and their permissions directly from your SAML SSO solution. In this case, in your SAML SSO solution, you have groups mapped to Wallarm roles - when you create new users inside these groups, they are automatically created in Wallarm and get: 

* Corresponding Wallarm role.
* Immediate access to Wallarm Console under SSO credentials.
* Permissions specified by the role.

For this to work, you need to configure integration between Wallarm and your SAML SSO solution with **provisioning** option enabled as described [here](../../admin-en/configuration-guides/sso/setup.md#step-4-saml-sso-solution-configure-provisioning).

## Changing user settings

Once a user appears in the user list, you can edit their settings using the **Edit user settings** option from the corresponding user menu. This allows you to change their assigned [user role](#user-roles) or [custom permissions](#custom-permissions), first name, and last name.

## Managing 2FA

### Enforcing for all users

You can enforce all company users to use two-factor authentication (2FA). To do so:

1. Open Wallarm Console → **Settings** → **General**.
1. In the **Sign-in management** section, select the **Enforce two-factor authentication for all company users** option and confirm.

![2FA - Enabling for all company users](../../images/user-guides/settings/2fa-enforce.png)

Once enabled, all users of your company account will have to set up 2FA before they can log in without an option of bypassing: on the next login they will be informed about 2FA set to be obligatory and will be provided with the 2FA configuration options. However, enabling the option does not affect the current user sessions.

You can disable the enforcement mode at any moment later. After disabling, users are not notified and continue to use 2FA until [they](account.md#enabling-two-factor-authentication) or [you (administrator)](#disabling-for-selected-users) disable it manually for this particular user.

### Disabling for selected users

If a user has [two-factor authentication (2FA) enabled](account.md#enabling-two-factor-authentication) and you need to reset it, select the **Disable 2FA** option from the user menu. Confirm the action by entering your Wallarm administrator account password. You cannot disable 2FA for individual users when the [2FA enforcement mode](#enforcing-for-all-users) is active.

![User actions menu][img-user-menu-disable-2fa]

This will disable 2FA for the selected user. The user can re-enable 2FA through their profile settings.

## Password policy settings

The password policy is the set of rules for user passwords: what a new password must contain, how long a password stays valid, and how many recent passwords a user cannot reuse. **Administrator** and **Global Administrator** [roles](#user-roles) set the password policy of the company account in Wallarm Console → **Settings** → **General** → **Sign-in management**. The policy applies to all users of the company account. The same section holds the [account lockout settings](#account-lockout-settings).

![Password policy and account lockout settings in the Sign-in management section](../../images/user-guides/settings/sign-in-password-policy.png)

| Setting | Description | Default |
| --- | --- | --- |
| **Maximum password age (days)** | Number of days a password stays valid, from 30 to 365. Leave the field empty to keep passwords valid without a time limit. | Empty, passwords do not expire |
| **Minimum password length (characters)** | Minimum number of characters in a new password, from 8 to 64. | 8 |
| **Require in passwords** | Character types that every new password must contain: **Uppercase letter (A–Z)**, **Lowercase letter (a–z)**, **Number (0–9)**, **Symbol**. | **Uppercase letter (A–Z)**, **Lowercase letter (a–z)**, **Number (0–9)** |
| **Password history (recent passwords that cannot be reused, current one included)** | Number of the most recent passwords that a user cannot reuse, from 1 to 24. With 1, a user can reuse any password except the current one. | 13 |

To change the policy, set the new values and click **Save**. Wallarm Console lists the changes for your confirmation, and the new policy applies once you click **Save settings**. The [Activity Log][link-audit-log] records each change with its old and new value.

![Confirmation of the password policy changes](../../images/user-guides/settings/sign-in-password-policy-confirm.png)

A new minimum length, required character types, and password history apply the next time a user sets a password: when changing it, resetting it, or signing up by invitation. Existing passwords stay valid, and no user has to change a password because the policy changed. The password forms list the rules of the company account.

When a maximum password age is set, Wallarm emails each user 10 days, 5 days, and 1 day before the password expires. A user who signs in with an expired password is asked to reset it.

The settings are inactive for company accounts whose users sign in only through [SSO](../../admin-en/configuration-guides/sso/intro.md), and the maximum password age does not apply to users who sign in through SSO.

## Account lockout settings

Account lockout protects user passwords from guessing: after a set number of incorrect passwords in a row, Wallarm locks password sign-in for the user. **Administrator** and **Global Administrator** [roles](#user-roles) set the lockout for the company account in Wallarm Console → **Settings** → **General** → **Sign-in management**, below the [password policy settings](#password-policy-settings). The lockout applies to all users of the company account and is off by default.

| Setting | Description | Default |
| --- | --- | --- |
| **Lockout threshold (consecutive incorrect passwords)** | Number of incorrect passwords in a row that locks password sign-in for the user, from 3 to 20. Leave the field empty to turn the lockout off. | Empty, the lockout is off |
| **Unlock method** | How a locked user gets password sign-in back:<br>**Automatic, after the lockout duration**: the lock ends by itself, and an administrator can also [unlock the user](#unlocking-users) earlier.<br>**Manual, by an administrator**: the lock stays until an administrator unlocks the user.<br>The setting appears once the lockout threshold is set. | **Automatic, after the lockout duration** |
| **Lockout duration (minutes)** | Number of minutes the lock lasts, from 5 to 1440 (24 hours). The setting appears for the automatic unlock method. | 30 |

The changes are saved in the same way as the password policy: click **Save**, review the list of changes, and confirm with **Save settings**. The [Activity Log][link-audit-log] records each change with its old and new value.

A new threshold or duration applies to the locks that happen after the change. The end time of an existing lock stays as it was set. Emptying the lockout threshold turns the lockout off and unlocks all locked users.

The settings are inactive for company accounts whose users sign in only through [SSO](../../admin-en/configuration-guides/sso/intro.md).

### How the lockout works

Wallarm counts the incorrect passwords a user enters in a row when signing in to Wallarm Console. A correct password resets the count. When the count reaches the lockout threshold:

* Password sign-in is locked for the user. Until the lock ends, every sign-in attempt with the password is rejected, with the correct password as well. The sign-in page shows the same message as for an incorrect email or password and does not tell that the user is locked. Attempts during the lock do not extend it.
* The user receives the **Password sign-in locked** email.
* The [Activity Log][link-audit-log] records the lock.

The lock covers password sign-in only:

* Sessions the user already has open stay active, and the user's [API tokens](api-tokens.md) keep working.
* The user can still sign in through [SSO](../../admin-en/configuration-guides/sso/intro.md), and users who sign in only through SSO are never locked.
* The user stays enabled. The lock is separate from the [**Disable access**](#disabling-and-deleting-users) option.

Resetting the password does not remove the lock: the user can sign in with the new password only after the lock ends.

### Unlocking users

In **Settings** → **Users**, the **Status** column shows **Locked** for each locked user together with the end of the lock: either the date and time, or **Until an administrator unlocks** for the manual unlock method.

<!-- TODO: add screenshot -->

With the automatic unlock method, the lock ends by itself after the lockout duration, and the user can sign in again. The user is not notified about it.

To unlock a user manually, or before the lockout duration is over, select **Unlock** from the user menu. To unlock several users at once, select them in the list and click **Unlock**. Unlocked users can sign in with the password right away and receive the **Password sign-in restored** email. The [Activity Log][link-audit-log] records who unlocked the user.

A user who is both disabled and locked has the **Disabled** status. The **Enable access** option for such a user restores the access and removes the lock at once.

If the lock leaves no administrator able to sign in to unlock the others, contact the [Wallarm support team](https://support.wallarm.com/).

## Disabling and deleting users

* To temporarily suspend a user's Wallarm account login capability without deleting their account information, use the **Disable access** option next to their name. This action marks them in gray in the main user list and lists them under the **Disabled** tab. Reactivate their account by choosing **Enable access**, allowing them to log in and access Wallarm again.
* For permanent removal and to revoke login access forever, select **Delete** user from the user menu. This action permanently removes them from the user list and cannot be undone.

## New user alerts

Receive instant alerts when new users are added to your Wallarm account by setting up a [trigger](../triggers/triggers.md) with the **User added** condition. Choose to be notified about specific roles or any new user addition.

Team members interested in these notifications must set up their own triggers.

**Trigger example: new user alerts to Slack**

If a new user with the **Administrator** or **Analyst** role is added to the company account in Wallarm Console, a notification about this event will be sent to the email address specified in the integration and to the Slack channel.

![Example of a trigger sending the notification to Slack and by email](../../images/user-guides/triggers/trigger-example2.png)

**To test the trigger:**

1. Open the Wallarm Console → **Settings** → **Users** and add a new user.
2. Open your email Inbox and check that the following message is received:

    ![Email about new user added](../../images/user-guides/triggers/test-new-user-email-message.png)
3. Open the Slack channel and check that the following notification from the user **wallarm** is received:

    ```
    [Wallarm] Trigger: New user was added to the company account
    
    Notification type: create_user
    
    A new user John Smith <johnsmith@example.com> with the role Analyst was added to the company account by John Doe <johndoe@example.com>.
    This notification was triggered by the "Added user" trigger.

    Client: TestCompany
    Cloud: EU
    ```

    * `John Smith` and `johnsmith@example.com` is information about the added user
    * `Analyst` is the role of the added user
    * `John Doe` and `johndoe@example.com` is information about the user who added a new user
    * `Added user` is the trigger name
    * `TestCompany` is the name of your company account in Wallarm Console
    * `EU` is the Wallarm Cloud where your company account is registered

## Logout management

**Administrator** and **Global Administrator** [roles](users.md#user-roles) can set up logout timeouts for the company account in **Settings** → **General**. Settings will affect all account users. Idle and absolute timeouts can be set.

![General tab](../../images/user-guides/settings/general-tab.png)
