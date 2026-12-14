import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.1.0:0',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.1.0.

**Features**

- Set application images from a URL
- New \`client_groups\` scope and claim listing the groups a client allows
- Backup passkey reminders, notices and My apps hints can be dismissed

**Fixes**

- Passkey registration in Firefox on macOS
- Internationalized and punycode email addresses are accepted
- Clients with only a dark logo appear on My apps

[Full release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.1.0)`,
    es_ES: `Pocket ID actualizado a 3.1.0.

**Novedades**

- Imágenes de aplicaciones configurables desde una URL
- Nuevo scope y claim \`client_groups\` con los grupos que permite un cliente
- Los recordatorios de passkey de respaldo, los avisos y las sugerencias de My apps se pueden descartar

**Correcciones**

- Registro de passkeys en Firefox para macOS
- Se aceptan direcciones de correo internacionalizadas y en punycode
- Los clientes que solo tienen logotipo oscuro aparecen en My apps

[Notas completas](https://github.com/pocket-id/pocket-id/releases/tag/v3.1.0)`,
    de_DE: `Pocket ID auf 3.1.0 aktualisiert.

**Neuerungen**

- Anwendungsbilder lassen sich über eine URL festlegen
- Neuer Scope und Claim \`client_groups\` mit den Gruppen, die ein Client zulässt
- Erinnerungen an Backup-Passkeys, Hinweise und Tipps auf My apps lassen sich ausblenden

**Fehlerbehebungen**

- Passkey-Registrierung in Firefox unter macOS
- Internationalisierte und Punycode-E-Mail-Adressen werden akzeptiert
- Clients mit nur einem dunklen Logo erscheinen auf My apps

[Vollständige Versionshinweise](https://github.com/pocket-id/pocket-id/releases/tag/v3.1.0)`,
    pl_PL: `Zaktualizowano Pocket ID do 3.1.0.

**Nowości**

- Obrazy aplikacji można ustawić z adresu URL
- Nowy zakres i claim \`client_groups\` z grupami dozwolonymi przez klienta
- Przypomnienia o zapasowym passkeyu, powiadomienia i podpowiedzi w My apps można odrzucić

**Poprawki**

- Rejestracja passkeyów w Firefoksie na macOS
- Akceptowane są adresy e-mail umiędzynarodowione i w punycode
- Klienci mający tylko ciemne logo pojawiają się w My apps

[Pełne informacje o wydaniu](https://github.com/pocket-id/pocket-id/releases/tag/v3.1.0)`,
    fr_FR: `Pocket ID mis à jour vers 3.1.0.

**Nouveautés**

- Images d’application définissables à partir d’une URL
- Nouveau scope et claim \`client_groups\` listant les groupes autorisés par un client
- Les rappels de passkey de secours, les avis et les astuces de My apps peuvent être masqués

**Corrections**

- Enregistrement de passkeys dans Firefox sur macOS
- Les adresses e-mail internationalisées et en punycode sont acceptées
- Les clients n’ayant qu’un logo sombre apparaissent dans My apps

[Notes de version complètes](https://github.com/pocket-id/pocket-id/releases/tag/v3.1.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
