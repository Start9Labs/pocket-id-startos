import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.1.0:1',
  releaseNotes: {
    en_US: 'Removed the Primary URL health check.',
    es_ES: 'Se eliminó la comprobación de estado Primary URL.',
    de_DE: 'Die Zustandsprüfung „Primary URL“ wurde entfernt.',
    pl_PL: 'Usunięto kontrolę stanu Primary URL.',
    fr_FR: 'Suppression du contrôle de santé Primary URL.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
