# Pocket ID

## Documentation

- [Pocket ID documentation](https://pocket-id.org/docs) — administering users, groups and OIDC clients, with setup examples for individual services.

## What you get on StartOS

- A **Web UI** interface serving the Pocket ID admin and user pages and its OIDC endpoints.
- Data, including the SQLite database, stored on the service's volume and included in StartOS backups.

## Choosing a domain

Pocket ID needs a domain on its Web UI interface before it can start. Its primary URL is where users register passkeys and where every connected service signs them in, so `.local`, IP and Tor addresses aren't offered.

- **Public domain with Let's Encrypt** — works from anywhere and with every service that supports OIDC. Recommended.
- **Private domain** — works only on your LAN or over a VPN such as StartTunnel. Your devices must trust your server's Root CA, and so must each connected service; check that service's instructions before relying on it.

Once it is set, **Open UI** opens Pocket ID at that domain. Passkeys are bound to the domain you choose, and every connected service uses it. You can [move to a new domain](#moving-to-a-new-domain) later, but everyone then needs a new passkey and every service needs the new URL.

## Getting set up

1. Add a public or private domain to the Web UI interface.
2. Run the **Set Primary URL** task and choose that domain.
3. Start the service. On its first start, Pocket ID creates one account, with the username `admin`. It has no passkey yet.
4. Run the **Create Login Link** task with the `admin` account selected. Open the link it shows within an hour, in a browser on a device that supports passkeys; it signs you in to that account, and Pocket ID asks you to register a passkey.
5. In Pocket ID, open **My account** and change the username and the placeholder email (`admin@` followed by your domain) to your own. Do this before you connect any services: some match accounts by username or email. If a service matches accounts by verified email, see [Verifying email addresses](#verifying-email-addresses) before signing in.
6. Create your shared groups and add your people, as described below. Then connect your services.

If you remove the primary URL's domain, Pocket ID can't start until you either add it back or run **Set Primary URL** and choose a new one.

## Creating groups

Groups decide who can sign in to each service, and often what they can do there. There are two kinds:

- **Shared groups** are yours, and several services can use them. Create them under **Groups** with **Add group**. Services on this server that connect themselves look for these by **Name**, so enter it exactly:
  - Friendly name **Admins**, name `admins`: people who should be an admin of every service that uses the group.
  - Friendly name **Staff**, name `staff`: everyone on your team.

  Create **Admins** before you connect your first service. Create **Staff** when a service asks for it.

- **A service's own groups** are created for you when it connects, one for each role, such as **Start9 Ops: Books controller**.

Don't change a group's **Name** once a service uses it. Being in **Admins** doesn't make someone an admin of Pocket ID itself: that is the **Admin privileges** setting on their account. Give it to as few people as you can, since a Pocket ID admin can sign in as anyone.

## Adding people

Either create each account yourself or send a link:

- **Create the account.** Under **Users**, choose **Add user**. Then open the new user, choose **Login code**, and send them the code. They sign in with it once and add a passkey.
- **Send a signup link.** Under **Configuration**, open **Sign-up**, choose **People with a signup token** and save. Then, under **Users**, open **Signup tokens** and create one, with the groups its users join. Anyone with the link can create an account until it expires or is used up, so keep the usage limit low.

Then open each new user:

1. Check that the email address is theirs. If a service matches accounts by verified email, follow the next section before they sign in.
2. Add them to groups: **Admins** or **Staff** if they apply, and the group for their role in each service they need.

## Verifying email addresses

Some services use a verified address to match people to accounts they already have there. If the address isn't verified, the service may give the person a second account. Addresses start unverified. Do this before someone signs in to a service they already use:

- **With email set up** (see [Sending email](#sending-email)): under **Configuration → Email**, if **Email verification** is disabled, set it to **Optional** and save. Leave it as is if verification is already on. Once you've confirmed that the address belongs to the person, open their account under **Users**, tick **Email address is verified** and save.
- **Without email:** the tick box isn't shown. Leave **Treat new addresses as verified** off; it trusts new addresses for everyone without checking who owns them. If a service needs a verified address to match an existing account, set up email first or follow that service's instructions for linking an existing account, if it supports manual linking.

## Removing people

When someone leaves, open them under **Users** and choose **Disable user** from the menu. They can no longer sign in to Pocket ID or start a new sign-in to a service through it.

To block new sign-ins to just one service, check **Who can sign in** on its client in Pocket ID. If the client relies on groups, make sure the person no longer belongs to any group it allows. If everyone can sign in, removing group memberships won't help: restrict sign-in to groups that exclude them, or block their account in the service itself.

A service may keep them signed in until their session there ends, and Pocket ID can't block a separate password they have in a service. For anything sensitive, check their account in the service too.

## Getting back in

If someone you've invited loses every passkey, give them a login code from Pocket ID's admin UI.

If an admin loses every passkey, run the **Create Login Link** action and choose their account. The one-time link it returns signs them in once so they can register a new passkey.

## Moving to a new domain

Passkeys for your old domain keep working during a move, so nobody has to be locked out.

1. Add the new domain to the Web UI interface. Leave the old one there, on its standard HTTPS address, until the move is finished.
2. Run **Set Primary URL** and choose the new domain. Visitors to the old one are sent to the new one.
3. Sign in at the new domain. If your passkey isn't offered, choose **Passkey not showing up?** Pocket ID then asks you to create a new one. Some browsers can't use the old passkey; if so, run **Create Login Link** to sign in as an admin.
4. In Pocket ID, open **Configuration → General** and, next to **Address**, choose **Continue the move**. This page checks that the old domain still works, shows who still needs a new passkey, and can email them a reminder.
5. Give each connected service its new discovery URL. Its client ID and secret stay the same. A service can't sign anyone in until you do.
6. When everyone has a new passkey, run **Finish Domain Move**. Anyone without one needs a login code from then on. You can now delete the old passkeys on Pocket ID's move page and remove the old domain.

To cancel a move, run **Set Primary URL** and choose the old domain again, then point your services back to it. Passkeys made at the new domain work until you run **Finish Domain Move**.

## Sending email

Pocket ID signs everyone in with passkeys and needs no mail server. Set one up with **Configure SMTP** to send login codes, signup invitations, email verification messages, and alerts when someone signs in from a new device. Choose **System Credentials** for the server set in StartOS's system settings, or **Custom** for your own. Both need a username and password. When editing Custom settings, leave the password blank to keep it. Enter a password if you change the host, port, connection security, or username. Turn on the email features themselves in Pocket ID's admin UI.

If you remove the system SMTP server while **System Credentials** is selected, Pocket ID stops sending email until you restore the system settings or choose another mode. Choose **Disabled** to manage SMTP in Pocket ID's admin UI instead, including for a relay that does not require authentication.

## Connecting a service

Some services on this server connect themselves. Turn on sign-in with Pocket ID in the service, and it raises a **Register an App** task here with everything filled in:

1. Create any shared group the service uses, such as **Admins**. If one is missing, the task stops and names it.
2. Open the task, check the client ID, callback URLs and groups, and run it.
3. Put people in the service's groups. Only members of the groups it lists can sign in; if it lists none, everyone can.

The task comes back when something Pocket ID needs to know changes, such as the service's address. Run it again then.

- Keep the **StartOS registration** line in the client's Notes, or the service can't update its client. It also can't take over a client you created by hand.
- If the form includes a SCIM endpoint, Pocket ID sets up user and group provisioning for the service. The task tells you if the first sync is paused or incomplete.
- To change the service's logo, set it on the client in Pocket ID. A service only supplies its own while the client has none.
- Uninstalling the service attempts to remove its client, but leaves its groups. If cleanup fails, for example because Pocket ID was stopped, remove the unused client under **Clients**.

For a service that doesn't raise a task:

1. In Pocket ID's admin UI, open **Clients** and add a client. Enter the service's callback URL, found in its own documentation or in Pocket ID's [client examples](https://pocket-id.org/docs/client-examples). Use `https://` for callbacks outside localhost. To limit who can sign in, allow only selected groups under **Who can sign in**.
2. Copy the client ID and client secret that Pocket ID shows.
3. In the service's own settings, enter the client ID, the client secret, and the discovery URL: your primary URL followed by `/.well-known/openid-configuration`.
