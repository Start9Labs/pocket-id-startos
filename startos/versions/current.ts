import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.0:4',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.2.0.

- New: other services on this server can set up their own sign-in with Pocket ID
- New: the Configure SMTP action sends Pocket ID's email through the StartOS system SMTP server or your own
- New: signing in to an app without staying signed in no longer leaves you signed in to Pocket ID
- New: SCIM can sync users without their groups
- New: My apps shows up to 12 apps as tiles
- Fix: passkey registration in Firefox on Windows
- Fix: a service's Register an App task opens its form
- A service's own Pocket ID groups now carry its name, and it can admit existing company-wide groups
- A service that sets up its own sign-in can bring its logo
- Pocket ID's own update notice is off; updates come through StartOS

[Full release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.2.0)`,
    es_ES: `Pocket ID actualizado a 3.2.0.

- Nuevo: otros servicios de este servidor pueden configurar su propio inicio de sesión con Pocket ID
- Nuevo: la acción Configurar SMTP envía el correo de Pocket ID a través del servidor SMTP del sistema StartOS o del suyo propio
- Nuevo: iniciar sesión en una aplicación sin mantener la sesión ya no deja la sesión de Pocket ID abierta
- Nuevo: SCIM puede sincronizar usuarios sin sus grupos
- Nuevo: Mis aplicaciones muestra hasta 12 aplicaciones como mosaicos
- Corrección: el registro de passkeys en Firefox en Windows
- Corrección: la tarea Registrar una aplicación de un servicio abre su formulario
- Los grupos de Pocket ID propios de un servicio llevan ahora su nombre, y puede admitir grupos existentes de toda la empresa
- Un servicio que configura su propio inicio de sesión puede aportar su logotipo
- El aviso de actualización propio de Pocket ID está desactivado; las actualizaciones llegan a través de StartOS

[Notas de la versión completas](https://github.com/pocket-id/pocket-id/releases/tag/v3.2.0)`,
    de_DE: `Pocket ID auf 3.2.0 aktualisiert.

- Neu: Andere Dienste auf diesem Server können ihre Anmeldung mit Pocket ID selbst einrichten
- Neu: Die Aktion „SMTP konfigurieren“ versendet die E-Mails von Pocket ID über den System-SMTP-Server von StartOS oder Ihren eigenen
- Neu: Eine Anmeldung bei einer App ohne „Angemeldet bleiben“ hält Sie nicht mehr bei Pocket ID angemeldet
- Neu: SCIM kann Benutzer ohne ihre Gruppen synchronisieren
- Neu: „Meine Apps“ zeigt bis zu 12 Apps als Kacheln
- Behoben: Passkey-Registrierung in Firefox unter Windows
- Behoben: Die Aufgabe „App registrieren“ eines Dienstes öffnet ihr Formular
- Die eigenen Pocket-ID-Gruppen eines Dienstes tragen jetzt seinen Namen, und er kann bestehende unternehmensweite Gruppen zulassen
- Ein Dienst, der seine Anmeldung selbst einrichtet, kann sein Logo mitbringen
- Der eigene Update-Hinweis von Pocket ID ist deaktiviert; Updates kommen über StartOS

[Vollständige Versionshinweise](https://github.com/pocket-id/pocket-id/releases/tag/v3.2.0)`,
    pl_PL: `Zaktualizowano Pocket ID do 3.2.0.

- Nowość: inne usługi na tym serwerze mogą same skonfigurować logowanie przez Pocket ID
- Nowość: akcja „Skonfiguruj SMTP” wysyła wiadomości Pocket ID przez systemowy serwer SMTP StartOS lub własny
- Nowość: logowanie do aplikacji bez pozostania zalogowanym nie pozostawia już aktywnej sesji w Pocket ID
- Nowość: SCIM może synchronizować użytkowników bez ich grup
- Nowość: „Moje aplikacje” wyświetla do 12 aplikacji jako kafelki
- Poprawka: rejestracja passkey w Firefoksie na Windows
- Poprawka: zadanie „Zarejestruj aplikację” usługi otwiera swój formularz
- Własne grupy Pocket ID usługi noszą teraz jej nazwę, a usługa może dopuszczać istniejące grupy całej firmy
- Usługa, która sama konfiguruje logowanie, może dostarczyć swoje logo
- Własne powiadomienie Pocket ID o aktualizacji jest wyłączone; aktualizacje przychodzą przez StartOS

[Pełne informacje o wydaniu](https://github.com/pocket-id/pocket-id/releases/tag/v3.2.0)`,
    fr_FR: `Pocket ID mis à jour vers 3.2.0.

- Nouveau : les autres services de ce serveur peuvent configurer eux-mêmes leur connexion avec Pocket ID
- Nouveau : l’action Configurer SMTP envoie les e-mails de Pocket ID via le serveur SMTP système de StartOS ou le vôtre
- Nouveau : se connecter à une application sans rester connecté ne vous laisse plus connecté à Pocket ID
- Nouveau : SCIM peut synchroniser les utilisateurs sans leurs groupes
- Nouveau : « Mes applications » affiche jusqu’à 12 applications en tuiles
- Correction : l’enregistrement des passkeys dans Firefox sous Windows
- Correction : la tâche « Enregistrer une application » d’un service ouvre son formulaire
- Les groupes Pocket ID propres à un service portent désormais son nom, et il peut admettre des groupes existants à l’échelle de l’entreprise
- Un service qui configure sa propre connexion peut fournir son logo
- La notification de mise à jour propre à Pocket ID est désactivée ; les mises à jour passent par StartOS

[Notes de version complètes](https://github.com/pocket-id/pocket-id/releases/tag/v3.2.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
