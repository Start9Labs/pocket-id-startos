import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.0.0:0',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.0.0, a major release.

**Before updating**

- Take a backup. The first start upgrades Pocket ID's database, and the only way back to version 2 is restoring that backup.
- The first start downloads Pocket ID's database upgrade tool from GitHub, so the server needs internet access. Do not stop Pocket ID while the database upgrade is in progress.

**Features**

- Redesigned interface with four layouts and adjustable colors, fonts and corners
- Activity → Devices lists every browser you're signed in on, and you can sign any of them out
- Optional features, such as LDAP sync and API keys, stay hidden until enabled under Administration → Configuration → Features
- Built-in MCP server, scoped API keys, and a choice of token signing algorithm per client

**Breaking changes**

- Plain \`http://\` callback URLs are refused, except to localhost; serve those services over HTTPS
- Email addresses are case-insensitive: where accounts share an address apart from letter case, only the verified or oldest one keeps it
- Custom claims named \`picture\`, \`at_hash\`, \`c_hash\`, \`rat\`, \`sid\`, \`scope\` or \`scp\` are deleted
- Admins get login codes by email only with **Include admins** turned on
- Admin API endpoints moved under \`/api/admin/\`, and "OIDC Clients" are now "Clients"

[Upgrade guide](https://pocket-id.org/docs/setup/upgrade-to-v3) · [Full release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0)`,
    es_ES: `Pocket ID actualizado a 3.0.0, una versión mayor.

**Antes de actualizar**

- Haga una copia de seguridad. El primer inicio actualiza la base de datos de Pocket ID y la única forma de volver a la versión 2 es restaurar esa copia.
- El primer inicio descarga de GitHub la herramienta de actualización de la base de datos, así que el servidor necesita acceso a internet. No detenga Pocket ID mientras se actualiza la base de datos.

**Novedades**

- Interfaz rediseñada con cuatro diseños y colores, fuentes y esquinas ajustables
- Activity → Devices muestra cada navegador con sesión iniciada y permite cerrar la sesión en cualquiera
- Las funciones opcionales, como la sincronización LDAP y las claves de API, permanecen ocultas hasta activarlas en Administration → Configuration → Features
- Servidor MCP integrado, claves de API con alcance y algoritmo de firma de tokens elegible por cliente

**Cambios incompatibles**

- Se rechazan las URL de retorno con \`http://\` sin cifrar, salvo a localhost; sirva esos servicios por HTTPS
- Las direcciones de correo no distinguen mayúsculas: si varias cuentas comparten una dirección salvo por mayúsculas, solo la verificada o la más antigua la conserva
- Se eliminan los claims personalizados llamados \`picture\`, \`at_hash\`, \`c_hash\`, \`rat\`, \`sid\`, \`scope\` o \`scp\`
- Los administradores reciben códigos de inicio de sesión por correo solo con **Include admins** activado
- Los endpoints de administración de la API pasan a \`/api/admin/\`, y "OIDC Clients" ahora se llama "Clients"

[Guía de actualización](https://pocket-id.org/docs/setup/upgrade-to-v3) · [Notas completas](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0)`,
    de_DE: `Pocket ID auf 3.0.0 aktualisiert, eine Hauptversion.

**Vor dem Update**

- Erstellen Sie ein Backup. Der erste Start aktualisiert die Datenbank von Pocket ID, und zurück zu Version 2 geht es nur durch Wiederherstellen dieses Backups.
- Der erste Start lädt das Datenbank-Upgrade-Werkzeug von Pocket ID von GitHub herunter, daher braucht der Server Internetzugang. Beenden Sie Pocket ID während des Datenbank-Upgrades nicht.

**Neuerungen**

- Neu gestaltete Oberfläche mit vier Layouts sowie anpassbaren Farben, Schriften und Ecken
- Activity → Devices listet jeden angemeldeten Browser auf, und Sie können jeden davon abmelden
- Optionale Funktionen wie LDAP-Synchronisierung und API-Schlüssel bleiben verborgen, bis sie unter Administration → Configuration → Features aktiviert werden
- Integrierter MCP-Server, API-Schlüssel mit Berechtigungsumfang und wählbarer Token-Signaturalgorithmus pro Client

**Inkompatible Änderungen**

- Unverschlüsselte \`http://\`-Callback-URLs werden abgelehnt, außer zu localhost; stellen Sie diese Dienste auf HTTPS um
- E-Mail-Adressen unterscheiden keine Groß- und Kleinschreibung: Teilen sich Konten eine Adresse bis auf die Schreibweise, behält sie nur das verifizierte oder älteste
- Benutzerdefinierte Claims namens \`picture\`, \`at_hash\`, \`c_hash\`, \`rat\`, \`sid\`, \`scope\` oder \`scp\` werden gelöscht
- Administratoren erhalten Anmeldecodes per E-Mail nur mit aktiviertem **Include admins**
- Admin-Endpunkte der API liegen jetzt unter \`/api/admin/\`, und "OIDC Clients" heißen jetzt "Clients"

[Upgrade-Anleitung](https://pocket-id.org/docs/setup/upgrade-to-v3) · [Vollständige Versionshinweise](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0)`,
    pl_PL: `Zaktualizowano Pocket ID do 3.0.0, wersji głównej.

**Przed aktualizacją**

- Wykonaj kopię zapasową. Pierwsze uruchomienie aktualizuje bazę danych Pocket ID, a powrót do wersji 2 jest możliwy tylko przez przywrócenie tej kopii.
- Pierwsze uruchomienie pobiera z GitHuba narzędzie do aktualizacji bazy danych, więc serwer potrzebuje dostępu do internetu. Nie zatrzymuj Pocket ID podczas aktualizacji bazy danych.

**Nowości**

- Przeprojektowany interfejs z czterema układami oraz regulowanymi kolorami, czcionkami i narożnikami
- Activity → Devices pokazuje każdą przeglądarkę, w której jesteś zalogowany, i pozwala wylogować dowolną z nich
- Funkcje opcjonalne, takie jak synchronizacja LDAP i klucze API, pozostają ukryte do czasu włączenia w Administration → Configuration → Features
- Wbudowany serwer MCP, klucze API z zakresem uprawnień i wybór algorytmu podpisu tokenów dla każdego klienta

**Zmiany niezgodne wstecz**

- Nieszyfrowane adresy zwrotne \`http://\` są odrzucane, z wyjątkiem localhost; udostępnij te usługi przez HTTPS
- Adresy e-mail nie rozróżniają wielkości liter: gdy konta dzielą adres różniący się tylko wielkością liter, zachowuje go tylko konto zweryfikowane lub najstarsze
- Niestandardowe claimy o nazwach \`picture\`, \`at_hash\`, \`c_hash\`, \`rat\`, \`sid\`, \`scope\` lub \`scp\` są usuwane
- Administratorzy otrzymują kody logowania e-mailem tylko przy włączonej opcji **Include admins**
- Administracyjne endpointy API przeniesiono pod \`/api/admin/\`, a "OIDC Clients" nazywają się teraz "Clients"

[Przewodnik aktualizacji](https://pocket-id.org/docs/setup/upgrade-to-v3) · [Pełne informacje o wydaniu](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0)`,
    fr_FR: `Pocket ID mis à jour vers 3.0.0, une version majeure.

**Avant la mise à jour**

- Faites une sauvegarde. Le premier démarrage met à niveau la base de données de Pocket ID, et le seul retour possible à la version 2 est la restauration de cette sauvegarde.
- Le premier démarrage télécharge depuis GitHub l’outil de mise à niveau de la base de données : le serveur doit avoir accès à internet. N’arrêtez pas Pocket ID pendant la mise à niveau de la base de données.

**Nouveautés**

- Interface repensée, avec quatre mises en page et des couleurs, polices et coins ajustables
- Activity → Devices liste chaque navigateur connecté, et vous pouvez déconnecter n’importe lequel
- Les fonctions optionnelles, comme la synchronisation LDAP et les clés d’API, restent masquées jusqu’à leur activation dans Administration → Configuration → Features
- Serveur MCP intégré, clés d’API à portée limitée et choix de l’algorithme de signature des jetons par client

**Changements incompatibles**

- Les URL de rappel en \`http://\` non chiffré sont refusées, sauf vers localhost ; servez ces services en HTTPS
- Les adresses e-mail ne tiennent plus compte de la casse : si des comptes partagent une adresse à la casse près, seul le compte vérifié ou le plus ancien la conserve
- Les claims personnalisés nommés \`picture\`, \`at_hash\`, \`c_hash\`, \`rat\`, \`sid\`, \`scope\` ou \`scp\` sont supprimés
- Les administrateurs ne reçoivent les codes de connexion par e-mail que si **Include admins** est activé
- Les endpoints d’administration de l’API sont déplacés sous \`/api/admin/\`, et « OIDC Clients » s’appellent désormais « Clients »

[Guide de mise à niveau](https://pocket-id.org/docs/setup/upgrade-to-v3) · [Notes de version complètes](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
