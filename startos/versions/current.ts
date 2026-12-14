import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.1.0:0',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.1.0.

**Updating from v2?** Take a backup first. The first start upgrades the database and needs access to GitHub to download the upgrade tool. Do not stop Pocket ID during the upgrade. Returning to v2 requires restoring the backup. See the [upgrade guide](https://pocket-id.org/docs/setup/upgrade-to-v3) and the [3.0.0 release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0), which list its breaking changes.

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

**¿Actualiza desde la versión 2?** Haga primero una copia de seguridad. El primer inicio actualiza la base de datos y necesita acceso a GitHub para descargar la herramienta de actualización. No detenga Pocket ID durante la actualización. Para volver a la versión 2, restaure la copia. Consulte la [guía de actualización](https://pocket-id.org/docs/setup/upgrade-to-v3) y las [notas de la versión 3.0.0](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0), que enumeran sus cambios incompatibles.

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

**Update von Version 2?** Erstellen Sie zuerst ein Backup. Beim ersten Start wird die Datenbank aktualisiert. Dazu muss das Upgrade-Werkzeug von GitHub heruntergeladen werden. Beenden Sie Pocket ID während des Upgrades nicht. Für die Rückkehr zu Version 2 müssen Sie das Backup wiederherstellen. Siehe [Upgrade-Anleitung](https://pocket-id.org/docs/setup/upgrade-to-v3) und die [Versionshinweise zu 3.0.0](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0) mit ihren inkompatiblen Änderungen.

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

**Aktualizacja z wersji 2?** Najpierw wykonaj kopię zapasową. Pierwsze uruchomienie aktualizuje bazę danych i wymaga dostępu do GitHuba, aby pobrać narzędzie aktualizacji. Nie zatrzymuj Pocket ID podczas aktualizacji. Powrót do wersji 2 wymaga przywrócenia kopii. Zobacz [przewodnik aktualizacji](https://pocket-id.org/docs/setup/upgrade-to-v3) oraz [informacje o wydaniu 3.0.0](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0), które wymieniają zmiany niezgodne wstecz.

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

**Vous passez de la version 2 à la version 3 ?** Faites d’abord une sauvegarde. Le premier démarrage met à niveau la base de données et nécessite un accès à GitHub pour télécharger l’outil de mise à niveau. N’arrêtez pas Pocket ID pendant cette opération. Pour revenir à la version 2, restaurez la sauvegarde. Consultez le [guide de mise à niveau](https://pocket-id.org/docs/setup/upgrade-to-v3) et les [notes de version 3.0.0](https://github.com/pocket-id/pocket-id/releases/tag/v3.0.0), qui listent ses changements incompatibles.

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
