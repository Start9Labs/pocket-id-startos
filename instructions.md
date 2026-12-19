# Pocket ID

## Documentation

- [Pocket ID documentation](https://pocket-id.org/docs/introduction) — administering users, groups and OIDC clients, with setup examples for individual services.

## What you get on StartOS

- A **Web UI** interface serving the Pocket ID admin and user pages and its OIDC endpoints.
- Data, including the SQLite database, stored on the service's volume and included in StartOS backups.

## Choosing a domain

Pocket ID needs a domain on its Web UI interface before it can start. Its primary URL is where users register passkeys and where every connected service signs them in, so `.local`, IP and Tor addresses aren't offered.

- **Public domain with Let's Encrypt** — works from anywhere and with every service that supports OIDC. Recommended.
- **Private domain** — works only on your LAN or over a VPN such as StartTunnel. Your devices must trust your server's Root CA, and so must each connected service; check that service's instructions before relying on it.

Once it is set, **Open UI** opens Pocket ID at that domain. Passkeys are bound to the domain you choose. Changing it later means every user re-registers their passkeys and every connected service is set up again with the new URL.

## Getting set up

1. Add a public or private domain to the Web UI interface.
2. Run the **Set Primary URL** task and choose that domain.
3. Start the service. On its first start, Pocket ID creates one account, with the username `admin`. It has no passkey yet.
4. Run the **Create Login Link** task with the `admin` account selected. Open the link it shows within an hour, in a browser on a device that supports passkeys; it signs you in to that account, and Pocket ID asks you to register a passkey.
5. In Pocket ID, open **My account** and change the username and the placeholder email (`admin@` followed by your domain) to your own. Do this before you connect any services: some match accounts by username or email.

If you remove the primary URL's domain, Pocket ID can't start until you either add it back or run **Set Primary URL** and choose a new one.

## Getting back in

If someone you've invited loses every passkey, give them a login code from Pocket ID's admin UI.

If an admin loses every passkey, run the **Create Login Link** action and choose their account. The one-time link it returns signs them in once so they can register a new passkey.

## Sending email

Pocket ID signs everyone in with passkeys and needs no mail server. Set one up with **Configure SMTP** to send login codes, signup invitations, email verification messages, and alerts when someone signs in from a new device. Choose **System Credentials** for the server set in StartOS's system settings, or **Custom** for your own. Both need a username and password. When editing Custom settings, leave the password blank to keep it. Enter a password if you change the host, port, connection security, or username. Turn on the email features themselves in Pocket ID's admin UI.

If you remove the system SMTP server while **System Credentials** is selected, Pocket ID stops sending email until you restore the system settings or choose another mode. Choose **Disabled** to manage SMTP in Pocket ID's admin UI instead, including for a relay that does not require authentication.

## Connecting a service

If a service on this server raises a **Register an App** task, check the client ID, callback URLs and groups before running it. The service's own groups are created with its name in front, such as **Start9 Ops: Books controller**. Shared groups, such as company-wide **staff** or **admins**, are only admitted: create them under **Groups** first, or the registration stops and names the one missing. Pocket ID can update a client the service previously registered, but does not take over a manually created one. Keep the **StartOS registration** line in the client's Notes to allow future updates. The service can supply its logo for an app that has no light or dark logo in Pocket ID. If the form includes a SCIM endpoint, Pocket ID sends it the admitted users and groups. If you uninstall the service while Pocket ID is stopped, the old client stays in Pocket ID. Check the client’s Notes and remove it in the admin UI if it is no longer needed.

For a service that doesn't raise a task:

1. In Pocket ID's admin UI, open **Clients** and add a client. Enter the service's callback URL, found in its own documentation or in Pocket ID's [client examples](https://pocket-id.org/docs/client-examples). Use `https://` for callbacks outside localhost. Optionally restrict the client to a user group.
2. Copy the client ID and client secret that Pocket ID shows.
3. In the service's own settings, enter the client ID, the client secret, and the discovery URL: your primary URL followed by `/.well-known/openid-configuration`.
