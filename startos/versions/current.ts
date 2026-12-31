import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { storeJson } from '../fileModels/store.json'
import { hostnameOf } from '../utils'

export const current = VersionInfo.of({
  version: '3.6.0:0',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.6.0.

- New: move to a new domain without losing passkeys. **Set Primary URL** keeps passkeys from the old domain working while people replace them, and **Finish Domain Move** ends the move. See “Moving to a new domain” in the instructions
- New: apps can exchange tokens to call other APIs on behalf of the person using them, if an admin allows it
- New: links to Pocket ID show a preview in chats, with a square logo you can change. It is also used on home screens
- New: optional squircle corners under **Appearance**
- Each user can have at most 100 sessions. Signing in again ends the one unused the longest
- Fix: registering a security key in Firefox on Windows
- Fix: failed page loads could crash the server
- Fix: adding many groups to a client could block all other changes
- Security: permissions a user deselected or revoked could be granted again without asking. Many smaller security fixes are included

[Full release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.6.0)`,
    es_ES: `Pocket ID actualizado a 3.6.0.

- Nuevo: traslado a un dominio nuevo sin perder las passkeys. **Establecer URL principal** mantiene en funcionamiento las passkeys del dominio anterior mientras los usuarios las reemplazan, y **Finalizar traslado de dominio** termina el traslado. Consulte «Moving to a new domain» en las instrucciones
- Nuevo: las aplicaciones pueden intercambiar tokens para llamar a otras API en nombre de quien las usa, si un administrador lo permite
- Nuevo: los enlaces a Pocket ID muestran una vista previa en los chats, con un logotipo cuadrado que puede cambiar. También se usa en las pantallas de inicio
- Nuevo: esquinas «squircle» opcionales en **Appearance**
- Cada usuario puede tener como máximo 100 sesiones. Al iniciar otra se cierra la que lleva más tiempo sin usarse
- Corrección: registro de una llave de seguridad en Firefox en Windows
- Corrección: los fallos al cargar páginas podían bloquear el servidor
- Corrección: añadir muchos grupos a un cliente podía bloquear todos los demás cambios
- Seguridad: los permisos que un usuario había desmarcado o revocado podían concederse de nuevo sin preguntar. Se incluyen muchas correcciones de seguridad menores

[Notas de la versión completas](https://github.com/pocket-id/pocket-id/releases/tag/v3.6.0)`,
    de_DE: `Pocket ID auf 3.6.0 aktualisiert.

- Neu: Umzug auf eine neue Domain ohne Verlust der Passkeys. **Primäre URL festlegen** lässt Passkeys der alten Domain weiter funktionieren, während sie ersetzt werden, und **Domain-Umzug abschließen** beendet den Umzug. Siehe „Moving to a new domain“ in der Anleitung
- Neu: Apps können Tokens austauschen, um im Namen ihrer Benutzer andere APIs aufzurufen, wenn ein Administrator es erlaubt
- Neu: Links zu Pocket ID zeigen in Chats eine Vorschau mit einem quadratischen Logo, das Sie ändern können. Es wird auch auf Startbildschirmen verwendet
- Neu: optionale Squircle-Ecken unter **Appearance**
- Jeder Benutzer kann höchstens 100 Sitzungen haben. Eine weitere Anmeldung beendet die am längsten ungenutzte
- Behoben: Registrierung eines Sicherheitsschlüssels in Firefox unter Windows
- Behoben: Fehlgeschlagene Seitenaufrufe konnten den Server abstürzen lassen
- Behoben: Das Hinzufügen vieler Gruppen zu einem Client konnte alle anderen Änderungen blockieren
- Sicherheit: Berechtigungen, die ein Benutzer abgewählt oder widerrufen hatte, konnten ohne Nachfrage erneut erteilt werden. Viele kleinere Sicherheitskorrekturen sind enthalten

[Vollständige Versionshinweise](https://github.com/pocket-id/pocket-id/releases/tag/v3.6.0)`,
    pl_PL: `Zaktualizowano Pocket ID do 3.6.0.

- Nowość: przeniesienie do nowej domeny bez utraty kluczy dostępu. Po użyciu **Ustaw główny URL** klucze dostępu ze starej domeny działają, dopóki użytkownicy ich nie zastąpią, a **Zakończ przenoszenie domeny** kończy przenosiny. Zobacz „Moving to a new domain” w instrukcji
- Nowość: aplikacje mogą wymieniać tokeny, aby wywoływać inne API w imieniu korzystającej z nich osoby, jeśli administrator na to pozwoli
- Nowość: linki do Pocket ID pokazują w czatach podgląd z kwadratowym logo, które można zmienić. Jest ono używane także na ekranach głównych
- Nowość: opcjonalne narożniki typu squircle w sekcji **Appearance**
- Każdy użytkownik może mieć najwyżej 100 sesji. Kolejne logowanie kończy najdłużej nieużywaną
- Poprawka: rejestracja klucza bezpieczeństwa w Firefoksie w systemie Windows
- Poprawka: nieudane ładowanie strony mogło spowodować awarię serwera
- Poprawka: dodanie wielu grup do klienta mogło zablokować wszystkie inne zmiany
- Bezpieczeństwo: uprawnienia odznaczone lub cofnięte przez użytkownika mogły zostać ponownie przyznane bez pytania. Zawiera też wiele mniejszych poprawek bezpieczeństwa

[Pełne informacje o wydaniu](https://github.com/pocket-id/pocket-id/releases/tag/v3.6.0)`,
    fr_FR: `Pocket ID mis à jour vers 3.6.0.

- Nouveau : passage à un nouveau domaine sans perdre les passkeys. **Définir l'URL principale** laisse fonctionner les passkeys de l’ancien domaine pendant leur remplacement, et **Terminer le changement de domaine** met fin au changement. Voir « Moving to a new domain » dans les instructions
- Nouveau : les applications peuvent échanger des jetons pour appeler d’autres API au nom de la personne qui les utilise, si un administrateur l’autorise
- Nouveau : les liens vers Pocket ID affichent un aperçu dans les messageries, avec un logo carré que vous pouvez modifier. Il sert aussi sur les écrans d’accueil
- Nouveau : coins « squircle » facultatifs sous **Appearance**
- Chaque utilisateur peut avoir au maximum 100 sessions. Une nouvelle connexion met fin à celle inutilisée depuis le plus longtemps
- Correction : enregistrement d’une clé de sécurité dans Firefox sous Windows
- Correction : l’échec du chargement d’une page pouvait faire planter le serveur
- Correction : l’ajout de nombreux groupes à un client pouvait bloquer toutes les autres modifications
- Sécurité : des autorisations désélectionnées ou révoquées par un utilisateur pouvaient être accordées de nouveau sans demander. De nombreuses corrections de sécurité mineures sont incluses

[Notes de version complètes](https://github.com/pocket-id/pocket-id/releases/tag/v3.6.0)`,
  },
  migrations: {
    up: async ({ effects }) => {
      await storeJson.update(
        effects,
        (store) =>
          store && {
            ...store,
            legacyPasskeyDomain:
              store.legacyPasskeyDomain || hostnameOf(store.APP_URL) || '',
          },
      )
    },
    down: IMPOSSIBLE,
  },
})
