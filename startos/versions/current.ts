import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.1.0:1',
  releaseNotes: {
    en_US: `Removed the Primary URL health check.

**Create Login Link** offers a list of your admin accounts. Other users get a login code from an admin in Pocket ID.`,
    es_ES: `Se eliminó la comprobación de estado Primary URL.

**Create Login Link** ofrece una lista de sus cuentas de administrador. Los demás usuarios reciben un código de inicio de sesión de un administrador en Pocket ID.`,
    de_DE: `Die Zustandsprüfung „Primary URL“ wurde entfernt.

**Create Login Link** bietet eine Liste Ihrer Administratorkonten. Andere Benutzer erhalten einen Anmeldecode von einem Administrator in Pocket ID.`,
    pl_PL: `Usunięto kontrolę stanu Primary URL.

**Create Login Link** wyświetla listę kont administratorów. Pozostali użytkownicy otrzymują kod logowania od administratora w Pocket ID.`,
    fr_FR: `Suppression du contrôle de santé Primary URL.

**Create Login Link** propose la liste de vos comptes administrateurs. Les autres utilisateurs reçoivent un code de connexion d’un administrateur dans Pocket ID.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
