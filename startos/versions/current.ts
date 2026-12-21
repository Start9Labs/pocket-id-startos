import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.3.0:0',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.3.0.

- New: API keys, client secrets and tokens Pocket ID generates start with \`pid_\`, so they are easy to recognize
- New: the device sign-in QR code shows on phones
- New: an API's resource URI can be changed
- New: an admin who asks for a login code while login codes are off for admins gets an email saying so
- Fix: disabling a user ends their sessions and app sign-ins
- Fix: passkey prompts wait up to 5 minutes before timing out
- Security: tighter admin checks on login codes, SCIM settings and app clients, plus limits on device-code guessing and oversized requests

[Full release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.3.0)`,
    es_ES: `Pocket ID actualizado a 3.3.0.

- Nuevo: las claves de API, los secretos de cliente y los tokens que genera Pocket ID empiezan por \`pid_\`, para reconocerlos fácilmente
- Nuevo: el código QR de inicio de sesión de dispositivos se muestra en teléfonos
- Nuevo: se puede cambiar el URI de recurso de una API
- Nuevo: un administrador que pide un código de inicio de sesión mientras están desactivados para administradores recibe un correo que lo indica
- Corrección: desactivar un usuario cierra sus sesiones y sus inicios de sesión en aplicaciones
- Corrección: las solicitudes de passkey esperan hasta 5 minutos antes de caducar
- Seguridad: comprobaciones de administrador más estrictas en los códigos de inicio de sesión, la configuración de SCIM y los clientes de aplicaciones, además de límites a la adivinación de códigos de dispositivo y a las solicitudes demasiado grandes

[Notas de la versión completas](https://github.com/pocket-id/pocket-id/releases/tag/v3.3.0)`,
    de_DE: `Pocket ID auf 3.3.0 aktualisiert.

- Neu: Von Pocket ID erzeugte API-Schlüssel, Client-Geheimnisse und Tokens beginnen mit \`pid_\` und sind so leicht zu erkennen
- Neu: Der QR-Code für die Geräteanmeldung wird auf Smartphones angezeigt
- Neu: Der Ressourcen-URI einer API lässt sich ändern
- Neu: Ein Administrator, der einen Anmeldecode anfordert, während Anmeldecodes für Administratoren deaktiviert sind, erhält eine E-Mail mit diesem Hinweis
- Behoben: Das Deaktivieren eines Benutzers beendet seine Sitzungen und App-Anmeldungen
- Behoben: Passkey-Abfragen warten bis zu 5 Minuten, bevor sie ablaufen
- Sicherheit: Strengere Administratorprüfungen bei Anmeldecodes, SCIM-Einstellungen und App-Clients sowie Begrenzungen beim Erraten von Gerätecodes und bei übergroßen Anfragen

[Vollständige Versionshinweise](https://github.com/pocket-id/pocket-id/releases/tag/v3.3.0)`,
    pl_PL: `Zaktualizowano Pocket ID do 3.3.0.

- Nowość: klucze API, sekrety klientów i tokeny generowane przez Pocket ID zaczynają się od \`pid_\`, dzięki czemu łatwo je rozpoznać
- Nowość: kod QR logowania urządzenia wyświetla się na telefonach
- Nowość: można zmienić URI zasobu API
- Nowość: administrator, który prosi o kod logowania, gdy kody logowania są wyłączone dla administratorów, otrzymuje o tym wiadomość e-mail
- Poprawka: wyłączenie użytkownika kończy jego sesje i logowania w aplikacjach
- Poprawka: monity passkey czekają do 5 minut przed wygaśnięciem
- Bezpieczeństwo: ściślejsze sprawdzanie uprawnień administratora dla kodów logowania, ustawień SCIM i klientów aplikacji oraz limity zgadywania kodów urządzeń i zbyt dużych żądań

[Pełne informacje o wydaniu](https://github.com/pocket-id/pocket-id/releases/tag/v3.3.0)`,
    fr_FR: `Pocket ID mis à jour vers 3.3.0.

- Nouveau : les clés d’API, secrets client et jetons générés par Pocket ID commencent par \`pid_\`, pour être faciles à reconnaître
- Nouveau : le QR code de connexion des appareils s’affiche sur les téléphones
- Nouveau : l’URI de ressource d’une API peut être modifié
- Nouveau : un administrateur qui demande un code de connexion alors que les codes sont désactivés pour les administrateurs reçoit un e-mail l’en informant
- Correction : désactiver un utilisateur met fin à ses sessions et à ses connexions aux applications
- Correction : les demandes de passkey attendent jusqu’à 5 minutes avant d’expirer
- Sécurité : contrôles administrateur renforcés sur les codes de connexion, les réglages SCIM et les clients d’application, et limites contre la devinette des codes d’appareil et les requêtes trop volumineuses

[Notes de version complètes](https://github.com/pocket-id/pocket-id/releases/tag/v3.3.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
