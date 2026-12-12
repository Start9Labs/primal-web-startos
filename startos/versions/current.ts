import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.0.134:0',
  releaseNotes: {
    en_US:
      'Updated Primal to 3.0.134. Security fixes stop crafted notes, profile names, links and sign-in redirects from running scripts in the app. Full changes: https://github.com/PrimalHQ/primal-web-app/compare/76562cb72400739a8782e35d582eda53771622fc...17de99fb281ca56531604772763732c6ec189022',
    es_ES:
      'Primal actualizado a 3.0.134. Correcciones de seguridad que impiden que notas, nombres de perfil, enlaces y redirecciones de inicio de sesión manipulados ejecuten scripts en la aplicación. Cambios completos: https://github.com/PrimalHQ/primal-web-app/compare/76562cb72400739a8782e35d582eda53771622fc...17de99fb281ca56531604772763732c6ec189022',
    de_DE:
      'Primal auf 3.0.134 aktualisiert. Sicherheitskorrekturen verhindern, dass manipulierte Notizen, Profilnamen, Links und Anmelde-Weiterleitungen Skripte in der App ausführen. Alle Änderungen: https://github.com/PrimalHQ/primal-web-app/compare/76562cb72400739a8782e35d582eda53771622fc...17de99fb281ca56531604772763732c6ec189022',
    pl_PL:
      'Zaktualizowano Primal do 3.0.134. Poprawki bezpieczeństwa uniemożliwiają spreparowanym notatkom, nazwom profili, linkom i przekierowaniom logowania uruchamianie skryptów w aplikacji. Pełna lista zmian: https://github.com/PrimalHQ/primal-web-app/compare/76562cb72400739a8782e35d582eda53771622fc...17de99fb281ca56531604772763732c6ec189022',
    fr_FR:
      'Primal mis à jour vers 3.0.134. Des correctifs de sécurité empêchent les notes, noms de profil, liens et redirections de connexion piégés d’exécuter des scripts dans l’application. Modifications complètes : https://github.com/PrimalHQ/primal-web-app/compare/76562cb72400739a8782e35d582eda53771622fc...17de99fb281ca56531604772763732c6ec189022',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
