import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.4.0:0',
  releaseNotes: {
    en_US: `Updated Pocket ID to 3.4.0.

**Check after updating:** a callback or logout callback URL without a path, such as \`https://app.example.com\`, now matches only the site root, not other paths. If an app can no longer sign in, open it under **Clients** in Pocket ID and enter its full callback URL.

- Codes requested from the sign-in page are emailed only to confirmed addresses. This applies to new signups and changes users make to their own email address
- An admin who signs in with an emailed code requested from the sign-in page can no longer add a passkey. An admin who has lost every passkey uses **Create Login Link**
- Each user can have at most 20 passkeys
- Fix: the external network filter in the audit log shows its entries
- Security: many fixes against requests that could exhaust memory, storage or CPU

[Full release notes](https://github.com/pocket-id/pocket-id/releases/tag/v3.4.0)`,
    es_ES: `Pocket ID actualizado a 3.4.0.

**Compruebe tras actualizar:** una URL de retorno o de retorno de cierre de sesión sin ruta, como \`https://app.example.com\`, ahora solo coincide con la raíz del sitio, no con otras rutas. Si una aplicación ya no puede iniciar sesión, ábrala en **Clients** en Pocket ID e introduzca su URL de retorno completa.

- Los códigos solicitados desde la página de inicio de sesión solo se envían por correo a direcciones confirmadas. Esto se aplica a los nuevos registros y a los cambios que hagan los usuarios en su propia dirección de correo
- Un administrador que solicita un código desde la página de inicio de sesión y lo usa para acceder ya no puede añadir una passkey. Un administrador que ha perdido todas sus passkeys usa **Crear enlace de acceso**
- Cada usuario puede tener como máximo 20 passkeys
- Corrección: el filtro de red externa del registro de auditoría muestra sus entradas
- Seguridad: numerosas correcciones frente a solicitudes que podían agotar la memoria, el almacenamiento o la CPU

[Notas de la versión completas](https://github.com/pocket-id/pocket-id/releases/tag/v3.4.0)`,
    de_DE: `Pocket ID auf 3.4.0 aktualisiert.

**Nach dem Update prüfen:** Eine Callback- oder Logout-Callback-URL ohne Pfad, etwa \`https://app.example.com\`, stimmt jetzt nur noch mit dem Wurzelpfad der Website überein, nicht mit anderen Pfaden. Wenn die Anmeldung bei einer App nicht mehr funktioniert, öffnen Sie sie in Pocket ID unter **Clients** und tragen Sie ihre vollständige Callback-URL ein.

- Auf der Anmeldeseite angeforderte Codes werden nur an bestätigte E-Mail-Adressen gesendet. Das gilt für neue Registrierungen und Änderungen an der eigenen E-Mail-Adresse
- Ein Administrator, der sich mit einem auf der Anmeldeseite angeforderten E-Mail-Code anmeldet, kann keinen Passkey mehr hinzufügen. Ein Administrator, der alle Passkeys verloren hat, verwendet **Anmeldelink erstellen**
- Jeder Benutzer kann höchstens 20 Passkeys haben
- Behoben: Der Filter für externe Netzwerke im Audit-Log zeigt seine Einträge an
- Sicherheit: Zahlreiche Korrekturen gegen Anfragen, die Arbeitsspeicher, Speicherplatz oder CPU erschöpfen konnten

[Vollständige Versionshinweise](https://github.com/pocket-id/pocket-id/releases/tag/v3.4.0)`,
    pl_PL: `Zaktualizowano Pocket ID do 3.4.0.

**Sprawdź po aktualizacji:** adres URL wywołania zwrotnego lub wylogowania bez ścieżki, na przykład \`https://app.example.com\`, pasuje teraz tylko do głównej ścieżki witryny, a nie do innych ścieżek. Jeśli logowanie do aplikacji przestało działać, otwórz ją w sekcji **Clients** w Pocket ID i wpisz jej pełny adres URL wywołania zwrotnego.

- Kody, o które użytkownik poprosi na stronie logowania, są wysyłane tylko na potwierdzone adresy e-mail. Dotyczy to nowych rejestracji i zmian własnego adresu e-mail
- Administrator, który zaloguje się kodem, o który poprosił na stronie logowania, nie może już dodać klucza passkey. Administrator, który utracił wszystkie klucze passkey, używa akcji **Utwórz link logowania**
- Każdy użytkownik może mieć najwyżej 20 kluczy passkey
- Poprawka: filtr sieci zewnętrznej w dzienniku audytu pokazuje swoje wpisy
- Bezpieczeństwo: wiele poprawek chroniących przed żądaniami, które mogły wyczerpać pamięć, miejsce na dane lub procesor

[Pełne informacje o wydaniu](https://github.com/pocket-id/pocket-id/releases/tag/v3.4.0)`,
    fr_FR: `Pocket ID mis à jour vers 3.4.0.

**À vérifier après la mise à jour :** une URL de rappel ou de rappel de déconnexion sans chemin, comme \`https://app.example.com\`, ne correspond plus qu’à la racine du site, et non aux autres chemins. Si la connexion à une application ne fonctionne plus, ouvrez-la sous **Clients** dans Pocket ID et saisissez son URL de rappel complète.

- Les codes demandés depuis la page de connexion ne sont envoyés par e-mail qu’aux adresses confirmées. Cela concerne les nouvelles inscriptions et les utilisateurs qui modifient leur propre adresse e-mail
- Un administrateur qui se connecte avec un code reçu par e-mail après l’avoir demandé depuis la page de connexion ne peut plus ajouter de passkey. Un administrateur qui a perdu toutes ses passkeys utilise **Créer un lien de connexion**
- Chaque utilisateur peut avoir au maximum 20 passkeys
- Correction : le filtre de réseau externe du journal d’audit affiche ses entrées
- Sécurité : nombreuses corrections contre des requêtes pouvant épuiser la mémoire, le stockage ou le processeur

[Notes de version complètes](https://github.com/pocket-id/pocket-id/releases/tag/v3.4.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
