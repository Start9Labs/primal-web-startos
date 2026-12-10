import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.0.133:0',
  releaseNotes: {
    en_US: `Updated Primal to 3.0.133.

- Links and embeds in notes, messages, profiles and live chats now open only web addresses, and zap messages are cleaned up before they are shown.
- A malformed event no longer breaks the feed.
- Fixed zaps falling back incorrectly.
- New About, Terms and Privacy pages, a sign-in page for apps that log in with a Primal account, and refreshed logos and icons.

Upstream cuts no release notes; the full commit list is at https://github.com/PrimalHQ/primal-web-app/compare/c96ee211...76562cb7`,
    es_ES: `Primal actualizado a 3.0.133.

- Los enlaces e incrustaciones en notas, mensajes, perfiles y chats en vivo ahora solo abren direcciones web, y los mensajes de los zaps se depuran antes de mostrarse.
- Un evento mal formado ya no rompe el feed.
- Se corrigió el comportamiento de respaldo incorrecto de los zaps.
- Nuevas páginas Acerca de, Términos y Privacidad, una página de inicio de sesión para aplicaciones que usan una cuenta de Primal, y logotipos e iconos renovados.

El proyecto original no publica notas de versión; la lista completa de commits está en https://github.com/PrimalHQ/primal-web-app/compare/c96ee211...76562cb7`,
    de_DE: `Primal auf 3.0.133 aktualisiert.

- Links und Einbettungen in Notizen, Nachrichten, Profilen und Live-Chats öffnen jetzt nur noch Webadressen, und Zap-Nachrichten werden vor der Anzeige bereinigt.
- Ein fehlerhaftes Ereignis bringt den Feed nicht mehr zum Absturz.
- Fehlerhaftes Ausweichverhalten bei Zaps behoben.
- Neue Seiten „Über“, „Nutzungsbedingungen“ und „Datenschutz“, eine Anmeldeseite für Apps, die sich mit einem Primal-Konto anmelden, sowie überarbeitete Logos und Symbole.

Upstream veröffentlicht keine Release Notes; die vollständige Commit-Liste steht unter https://github.com/PrimalHQ/primal-web-app/compare/c96ee211...76562cb7`,
    pl_PL: `Zaktualizowano Primal do wersji 3.0.133.

- Linki i osadzenia w notatkach, wiadomościach, profilach i czatach na żywo otwierają teraz wyłącznie adresy internetowe, a wiadomości zapów są oczyszczane przed wyświetleniem.
- Błędnie sformatowane zdarzenie nie psuje już kanału.
- Naprawiono nieprawidłowe działanie awaryjne zapów.
- Nowe strony „O nas”, „Warunki” i „Prywatność”, strona logowania dla aplikacji korzystających z konta Primal oraz odświeżone logotypy i ikony.

Projekt źródłowy nie publikuje informacji o wydaniu; pełna lista commitów znajduje się pod adresem https://github.com/PrimalHQ/primal-web-app/compare/c96ee211...76562cb7`,
    fr_FR: `Primal mis à jour vers 3.0.133.

- Les liens et contenus intégrés dans les notes, messages, profils et chats en direct n'ouvrent désormais que des adresses web, et les messages des zaps sont nettoyés avant affichage.
- Un événement mal formé ne casse plus le fil.
- Correction du mécanisme de repli des zaps.
- Nouvelles pages À propos, Conditions et Confidentialité, une page de connexion pour les applications utilisant un compte Primal, et logos et icônes rafraîchis.

Le projet amont ne publie pas de notes de version ; la liste complète des commits est disponible sur https://github.com/PrimalHQ/primal-web-app/compare/c96ee211...76562cb7`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
