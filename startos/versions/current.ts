import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.5.0:0',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.5.0.

**Check after updating:** letters, digits and underscores immediately after a single \`*\` in a callback or logout callback URL’s path now have to match. For example, \`https://app.example.com/*callback\` no longer accepts \`https://app.example.com/other\`. If an app can no longer sign in or out, open it under **Clients** in Pocket ID and correct its URLs.

- New: apps can revoke their own tokens
- Signing out of an app that doesn't ask for a return address now ends on Pocket ID's signed-out page
- Signing a user out everywhere also cancels their unused sign-in links and login codes and signs them out of apps it used to miss
- HEIC photos can no longer be uploaded as images
- Fix: a client with duplicate callback URLs opens again in the admin UI. New duplicates are refused
- Fix: after a crash, Pocket ID waits for the old instance to expire instead of exiting repeatedly
- Security: a malicious website could use a double-click to make a signed-in user approve a sign-in or change a setting. Many smaller security fixes are included
- Faster pages and sign-ins on servers with many users

[Full release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.5.0)`,
    es_ES: `Pocket ID actualizado a 3.5.0.

**Compruebe tras actualizar:** en la ruta de una URL de retorno o de retorno de cierre de sesión, las letras, los dígitos y los guiones bajos que siguen a un solo \`*\` ahora deben coincidir. Por ejemplo, \`https://app.example.com/*callback\` ya no acepta \`https://app.example.com/other\`. Si una aplicación ya no puede iniciar o cerrar sesión, ábrala en **Clients** en Pocket ID y corrija sus URL.

- Nuevo: las aplicaciones pueden revocar sus propios tokens
- Al cerrar sesión en una aplicación que no indica una dirección de retorno, ahora se termina en la página de sesión cerrada de Pocket ID
- Cerrar la sesión de un usuario en todas partes también anula sus enlaces y códigos de acceso sin usar y cierra su sesión en aplicaciones que antes quedaban abiertas
- Ya no se pueden subir fotos HEIC como imágenes
- Corrección: un cliente con URL de retorno duplicadas vuelve a abrirse en la interfaz de administración. Los nuevos duplicados se rechazan
- Corrección: tras un fallo, Pocket ID espera a que caduque la instancia anterior en lugar de cerrarse repetidamente
- Seguridad: un sitio web malicioso podía aprovechar un doble clic para que un usuario con sesión iniciada aprobara un acceso o cambiara un ajuste. Se incluyen muchas correcciones de seguridad menores
- Páginas e inicios de sesión más rápidos en servidores con muchos usuarios

[Notas de la versión completas](https://github.com/pocket-id/pocket-id/releases/tag/v3.5.0)`,
    de_DE: `Pocket ID auf 3.5.0 aktualisiert.

**Nach dem Update prüfen:** Im Pfad einer Callback- oder Logout-Callback-URL müssen Buchstaben, Ziffern und Unterstriche direkt nach einem einzelnen \`*\` jetzt übereinstimmen. Zum Beispiel akzeptiert \`https://app.example.com/*callback\` nicht mehr \`https://app.example.com/other\`. Wenn die An- oder Abmeldung bei einer App nicht mehr funktioniert, öffnen Sie sie in Pocket ID unter **Clients** und korrigieren Sie ihre URLs.

- Neu: Apps können ihre eigenen Tokens widerrufen
- Die Abmeldung von einer App, die keine Rücksprungadresse angibt, endet jetzt auf der Abmeldeseite von Pocket ID
- Wird ein Benutzer überall abgemeldet, verfallen auch seine unbenutzten Anmeldelinks und Anmeldecodes, und er wird von Apps abgemeldet, die zuvor ausgelassen wurden
- HEIC-Fotos können nicht mehr als Bilder hochgeladen werden
- Behoben: Ein Client mit doppelten Callback-URLs lässt sich in der Admin-Oberfläche wieder öffnen. Neue Duplikate werden abgelehnt
- Behoben: Nach einem Absturz wartet Pocket ID, bis die alte Instanz abgelaufen ist, statt sich wiederholt zu beenden
- Sicherheit: Eine bösartige Website konnte einen angemeldeten Benutzer per Doppelklick dazu bringen, eine Anmeldung zu genehmigen oder eine Einstellung zu ändern. Viele kleinere Sicherheitskorrekturen sind enthalten
- Schnellere Seiten und Anmeldungen auf Servern mit vielen Benutzern

[Vollständige Versionshinweise](https://github.com/pocket-id/pocket-id/releases/tag/v3.5.0)`,
    pl_PL: `Zaktualizowano Pocket ID do 3.5.0.

**Sprawdź po aktualizacji:** w ścieżce adresu URL wywołania zwrotnego lub wylogowania litery, cyfry i podkreślenia tuż po pojedynczym \`*\` muszą się teraz zgadzać. Na przykład \`https://app.example.com/*callback\` nie akceptuje już \`https://app.example.com/other\`. Jeśli logowanie do aplikacji lub wylogowanie z niej przestało działać, otwórz ją w sekcji **Clients** w Pocket ID i popraw jej adresy URL.

- Nowość: aplikacje mogą unieważniać własne tokeny
- Wylogowanie z aplikacji, która nie podaje adresu powrotu, kończy się teraz na stronie wylogowania Pocket ID
- Wylogowanie użytkownika ze wszystkich miejsc unieważnia też jego niewykorzystane linki i kody logowania i wylogowuje go z aplikacji, które wcześniej były pomijane
- Zdjęć HEIC nie można już przesyłać jako obrazów
- Poprawka: klient ze zduplikowanymi adresami URL wywołania zwrotnego znów otwiera się w panelu administratora. Nowe duplikaty są odrzucane
- Poprawka: po awarii Pocket ID czeka na wygaśnięcie poprzedniej instancji, zamiast wielokrotnie kończyć działanie
- Bezpieczeństwo: złośliwa strona mogła za pomocą podwójnego kliknięcia nakłonić zalogowanego użytkownika do zatwierdzenia logowania lub zmiany ustawienia. Zawiera też wiele mniejszych poprawek bezpieczeństwa
- Szybsze strony i logowanie na serwerach z wieloma użytkownikami

[Pełne informacje o wydaniu](https://github.com/pocket-id/pocket-id/releases/tag/v3.5.0)`,
    fr_FR: `Pocket ID mis à jour vers 3.5.0.

**À vérifier après la mise à jour :** dans le chemin d’une URL de rappel ou de rappel de déconnexion, les lettres, chiffres et tirets bas placés juste après un seul \`*\` doivent désormais correspondre. Par exemple, \`https://app.example.com/*callback\` n’accepte plus \`https://app.example.com/other\`. Si la connexion à une application ou sa déconnexion ne fonctionne plus, ouvrez-la sous **Clients** dans Pocket ID et corrigez ses URL.

- Nouveau : les applications peuvent révoquer leurs propres jetons
- La déconnexion d’une application qui n’indique pas d’adresse de retour se termine désormais sur la page de déconnexion de Pocket ID
- Déconnecter un utilisateur partout annule aussi ses liens et codes de connexion inutilisés et le déconnecte d’applications auparavant oubliées
- Les photos HEIC ne peuvent plus être envoyées comme images
- Correction : un client avec des URL de rappel en double s’ouvre de nouveau dans l’interface d’administration. Les nouveaux doublons sont refusés
- Correction : après un plantage, Pocket ID attend l’expiration de l’ancienne instance au lieu de s’arrêter à répétition
- Sécurité : un site malveillant pouvait exploiter un double-clic pour amener un utilisateur connecté à approuver une connexion ou à modifier un réglage. De nombreuses corrections de sécurité mineures sont incluses
- Pages et connexions plus rapides sur les serveurs comptant de nombreux utilisateurs

[Notes de version complètes](https://github.com/pocket-id/pocket-id/releases/tag/v3.5.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
