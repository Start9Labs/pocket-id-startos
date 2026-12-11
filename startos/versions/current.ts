import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.19.3:1',
  releaseNotes: {
    en_US:
      'Pocket ID stops without waiting for a running health check to finish.',
    es_ES:
      'Pocket ID se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Pocket ID wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Pocket ID zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Pocket ID s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
