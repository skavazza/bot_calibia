// ==UserScript==
// @name         Bot Calibia
// @namespace    bot-calibia
// @license      Todos os direitos reservados
// @version      2.92
// @homepageURL  https://github.com/skavazza/bot_calibia
// @updateURL    https://raw.githubusercontent.com/skavazza/bot_calibia/main/bot_calibia.user.js
// @downloadURL  https://raw.githubusercontent.com/skavazza/bot_calibia/main/bot_calibia.user.js
// @author       Alberto Rodrigues - Skavazza
// @description  Abre baús, faz a Chave do Deserto, entra na masmorra, faz o contrato do Chefe do dia e vende equipamentos e espólios.
// @match        https://calibia.com.br/*
// @match        https://www.calibia.com.br/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
//
// Carrega sozinho toda vez que você abre o jogo. O painel lembra o que estava
// ligado, as raridades de espólio e a sua área de caça.

(async () => {
  // espera o jogo carregar (inclusive depois do login)
  while (!document.querySelector('[data-guia="aba-mochila"]')) {
    await new Promise((r) => setTimeout(r, 2000));
  }
  await new Promise((r) => setTimeout(r, 1500));

  // ===== Licença: 5 dias de teste, depois pede uma doação e um código de liberação =====
  const LIC = {
    dias: 5,
    valor: 'R$ 68,00',
    chavePix: 'f196b377-9bec-4b13-ac38-20eba505eef7',  // chave aleatória
    pixCopiaECola: '00020126580014br.gov.bcb.pix0136f196b377-9bec-4b13-ac38-20eba505eef7520400005303986540568.005802BR5923ALBERTO SA RODRIGUES JR6009CARAVELAS62070503***63049D30',
    qr: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2MSA2MSIgc2hhcGUtcmVuZGVyaW5nPSJjcmlzcEVkZ2VzIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTQsNGgxdjFoLTF6TTUsNGgxdjFoLTF6TTYsNGgxdjFoLTF6TTcsNGgxdjFoLTF6TTgsNGgxdjFoLTF6TTksNGgxdjFoLTF6TTEwLDRoMXYxaC0xek0xNSw0aDF2MWgtMXpNMjEsNGgxdjFoLTF6TTIyLDRoMXYxaC0xek0yNCw0aDF2MWgtMXpNMjgsNGgxdjFoLTF6TTMxLDRoMXYxaC0xek0zMyw0aDF2MWgtMXpNMzQsNGgxdjFoLTF6TTM2LDRoMXYxaC0xek0zOSw0aDF2MWgtMXpNNDEsNGgxdjFoLTF6TTQyLDRoMXYxaC0xek00Myw0aDF2MWgtMXpNNDQsNGgxdjFoLTF6TTQ2LDRoMXYxaC0xek01MCw0aDF2MWgtMXpNNTEsNGgxdjFoLTF6TTUyLDRoMXYxaC0xek01Myw0aDF2MWgtMXpNNTQsNGgxdjFoLTF6TTU1LDRoMXYxaC0xek01Niw0aDF2MWgtMXpNNCw1aDF2MWgtMXpNMTAsNWgxdjFoLTF6TTE0LDVoMXYxaC0xek0xNSw1aDF2MWgtMXpNMTYsNWgxdjFoLTF6TTE3LDVoMXYxaC0xek0xOCw1aDF2MWgtMXpNMTksNWgxdjFoLTF6TTIxLDVoMXYxaC0xek0yMiw1aDF2MWgtMXpNMjQsNWgxdjFoLTF6TTI3LDVoMXYxaC0xek0yOCw1aDF2MWgtMXpNMjksNWgxdjFoLTF6TTM4LDVoMXYxaC0xek0zOSw1aDF2MWgtMXpNNDQsNWgxdjFoLTF6TTQ2LDVoMXYxaC0xek00Nyw1aDF2MWgtMXpNNTAsNWgxdjFoLTF6TTU2LDVoMXYxaC0xek00LDZoMXYxaC0xek02LDZoMXYxaC0xek03LDZoMXYxaC0xek04LDZoMXYxaC0xek0xMCw2aDF2MWgtMXpNMTIsNmgxdjFoLTF6TTE0LDZoMXYxaC0xek0xNiw2aDF2MWgtMXpNMTcsNmgxdjFoLTF6TTE4LDZoMXYxaC0xek0xOSw2aDF2MWgtMXpNMjAsNmgxdjFoLTF6TTIxLDZoMXYxaC0xek0yMiw2aDF2MWgtMXpNMjUsNmgxdjFoLTF6TTI2LDZoMXYxaC0xek0yOCw2aDF2MWgtMXpNMzEsNmgxdjFoLTF6TTM0LDZoMXYxaC0xek0zNiw2aDF2MWgtMXpNMzcsNmgxdjFoLTF6TTM4LDZoMXYxaC0xek0zOSw2aDF2MWgtMXpNNDAsNmgxdjFoLTF6TTQxLDZoMXYxaC0xek00Nyw2aDF2MWgtMXpNNTAsNmgxdjFoLTF6TTUyLDZoMXYxaC0xek01Myw2aDF2MWgtMXpNNTQsNmgxdjFoLTF6TTU2LDZoMXYxaC0xek00LDdoMXYxaC0xek02LDdoMXYxaC0xek03LDdoMXYxaC0xek04LDdoMXYxaC0xek0xMCw3aDF2MWgtMXpNMTIsN2gxdjFoLTF6TTEzLDdoMXYxaC0xek0xNCw3aDF2MWgtMXpNMTUsN2gxdjFoLTF6TTE3LDdoMXYxaC0xek0xOSw3aDF2MWgtMXpNMjMsN2gxdjFoLTF6TTI1LDdoMXYxaC0xek0yNyw3aDF2MWgtMXpNMjksN2gxdjFoLTF6TTMyLDdoMXYxaC0xek0zNyw3aDF2MWgtMXpNNDAsN2gxdjFoLTF6TTQ2LDdoMXYxaC0xek00OCw3aDF2MWgtMXpNNTAsN2gxdjFoLTF6TTUyLDdoMXYxaC0xek01Myw3aDF2MWgtMXpNNTQsN2gxdjFoLTF6TTU2LDdoMXYxaC0xek00LDhoMXYxaC0xek02LDhoMXYxaC0xek03LDhoMXYxaC0xek04LDhoMXYxaC0xek0xMCw4aDF2MWgtMXpNMTIsOGgxdjFoLTF6TTEzLDhoMXYxaC0xek0xNCw4aDF2MWgtMXpNMTUsOGgxdjFoLTF6TTE2LDhoMXYxaC0xek0xNyw4aDF2MWgtMXpNMTksOGgxdjFoLTF6TTIxLDhoMXYxaC0xek0yMiw4aDF2MWgtMXpNMjQsOGgxdjFoLTF6TTI2LDhoMXYxaC0xek0yOCw4aDF2MWgtMXpNMjksOGgxdjFoLTF6TTMwLDhoMXYxaC0xek0zMSw4aDF2MWgtMXpNMzIsOGgxdjFoLTF6TTMzLDhoMXYxaC0xek0zNCw4aDF2MWgtMXpNMzYsOGgxdjFoLTF6TTM3LDhoMXYxaC0xek0zOSw4aDF2MWgtMXpNNDAsOGgxdjFoLTF6TTQxLDhoMXYxaC0xek00NSw4aDF2MWgtMXpNNDYsOGgxdjFoLTF6TTUwLDhoMXYxaC0xek01Miw4aDF2MWgtMXpNNTMsOGgxdjFoLTF6TTU0LDhoMXYxaC0xek01Niw4aDF2MWgtMXpNNCw5aDF2MWgtMXpNMTAsOWgxdjFoLTF6TTEyLDloMXYxaC0xek0xMyw5aDF2MWgtMXpNMTUsOWgxdjFoLTF6TTE3LDloMXYxaC0xek0xOSw5aDF2MWgtMXpNMjAsOWgxdjFoLTF6TTIxLDloMXYxaC0xek0yMyw5aDF2MWgtMXpNMjgsOWgxdjFoLTF6TTMyLDloMXYxaC0xek0zNCw5aDF2MWgtMXpNMzcsOWgxdjFoLTF6TTM4LDloMXYxaC0xek00MCw5aDF2MWgtMXpNNDIsOWgxdjFoLTF6TTQ1LDloMXYxaC0xek00Niw5aDF2MWgtMXpNNTAsOWgxdjFoLTF6TTU2LDloMXYxaC0xek00LDEwaDF2MWgtMXpNNSwxMGgxdjFoLTF6TTYsMTBoMXYxaC0xek03LDEwaDF2MWgtMXpNOCwxMGgxdjFoLTF6TTksMTBoMXYxaC0xek0xMCwxMGgxdjFoLTF6TTEyLDEwaDF2MWgtMXpNMTQsMTBoMXYxaC0xek0xNiwxMGgxdjFoLTF6TTE4LDEwaDF2MWgtMXpNMjAsMTBoMXYxaC0xek0yMiwxMGgxdjFoLTF6TTI0LDEwaDF2MWgtMXpNMjYsMTBoMXYxaC0xek0yOCwxMGgxdjFoLTF6TTMwLDEwaDF2MWgtMXpNMzIsMTBoMXYxaC0xek0zNCwxMGgxdjFoLTF6TTM2LDEwaDF2MWgtMXpNMzgsMTBoMXYxaC0xek00MCwxMGgxdjFoLTF6TTQyLDEwaDF2MWgtMXpNNDQsMTBoMXYxaC0xek00NiwxMGgxdjFoLTF6TTQ4LDEwaDF2MWgtMXpNNTAsMTBoMXYxaC0xek01MSwxMGgxdjFoLTF6TTUyLDEwaDF2MWgtMXpNNTMsMTBoMXYxaC0xek01NCwxMGgxdjFoLTF6TTU1LDEwaDF2MWgtMXpNNTYsMTBoMXYxaC0xek0xMiwxMWgxdjFoLTF6TTEzLDExaDF2MWgtMXpNMTQsMTFoMXYxaC0xek0xNSwxMWgxdjFoLTF6TTE5LDExaDF2MWgtMXpNMjIsMTFoMXYxaC0xek0yMywxMWgxdjFoLTF6TTI0LDExaDF2MWgtMXpNMjgsMTFoMXYxaC0xek0zMiwxMWgxdjFoLTF6TTM0LDExaDF2MWgtMXpNMzcsMTFoMXYxaC0xek0zOSwxMWgxdjFoLTF6TTQ0LDExaDF2MWgtMXpNNDUsMTFoMXYxaC0xek00NiwxMWgxdjFoLTF6TTQ3LDExaDF2MWgtMXpNNCwxMmgxdjFoLTF6TTYsMTJoMXYxaC0xek03LDEyaDF2MWgtMXpNOCwxMmgxdjFoLTF6TTksMTJoMXYxaC0xek0xMCwxMmgxdjFoLTF6TTEzLDEyaDF2MWgtMXpNMTQsMTJoMXYxaC0xek0xNiwxMmgxdjFoLTF6TTE3LDEyaDF2MWgtMXpNMTksMTJoMXYxaC0xek0yMSwxMmgxdjFoLTF6TTIzLDEyaDF2MWgtMXpNMjQsMTJoMXYxaC0xek0yNSwxMmgxdjFoLTF6TTI3LDEyaDF2MWgtMXpNMjgsMTJoMXYxaC0xek0yOSwxMmgxdjFoLTF6TTMwLDEyaDF2MWgtMXpNMzEsMTJoMXYxaC0xek0zMiwxMmgxdjFoLTF6TTM1LDEyaDF2MWgtMXpNMzYsMTJoMXYxaC0xek0zNywxMmgxdjFoLTF6TTQwLDEyaDF2MWgtMXpNNDEsMTJoMXYxaC0xek00MiwxMmgxdjFoLTF6TTQzLDEyaDF2MWgtMXpNNDUsMTJoMXYxaC0xek00NiwxMmgxdjFoLTF6TTQ3LDEyaDF2MWgtMXpNNTAsMTJoMXYxaC0xek01MSwxMmgxdjFoLTF6TTUyLDEyaDF2MWgtMXpNNTMsMTJoMXYxaC0xek01NCwxMmgxdjFoLTF6TTQsMTNoMXYxaC0xek02LDEzaDF2MWgtMXpNMTMsMTNoMXYxaC0xek0xOCwxM2gxdjFoLTF6TTE5LDEzaDF2MWgtMXpNMjIsMTNoMXYxaC0xek0yNiwxM2gxdjFoLTF6TTI4LDEzaDF2MWgtMXpNMzIsMTNoMXYxaC0xek0zMywxM2gxdjFoLTF6TTM0LDEzaDF2MWgtMXpNMzYsMTNoMXYxaC0xek0zNywxM2gxdjFoLTF6TTQzLDEzaDF2MWgtMXpNNDYsMTNoMXYxaC0xek00NywxM2gxdjFoLTF6TTQ5LDEzaDF2MWgtMXpNNTIsMTNoMXYxaC0xek01NiwxM2gxdjFoLTF6TTUsMTRoMXYxaC0xek05LDE0aDF2MWgtMXpNMTAsMTRoMXYxaC0xek0xMSwxNGgxdjFoLTF6TTE2LDE0aDF2MWgtMXpNMTcsMTRoMXYxaC0xek0xOCwxNGgxdjFoLTF6TTE5LDE0aDF2MWgtMXpNMjAsMTRoMXYxaC0xek0yMSwxNGgxdjFoLTF6TTIyLDE0aDF2MWgtMXpNMjMsMTRoMXYxaC0xek0yNSwxNGgxdjFoLTF6TTI4LDE0aDF2MWgtMXpNMzEsMTRoMXYxaC0xek0zNCwxNGgxdjFoLTF6TTM1LDE0aDF2MWgtMXpNMzYsMTRoMXYxaC0xek0zOCwxNGgxdjFoLTF6TTM5LDE0aDF2MWgtMXpNNDAsMTRoMXYxaC0xek00MiwxNGgxdjFoLTF6TTQ1LDE0aDF2MWgtMXpNNTAsMTRoMXYxaC0xek01MiwxNGgxdjFoLTF6TTU0LDE0aDF2MWgtMXpNNTUsMTRoMXYxaC0xek00LDE1aDF2MWgtMXpNMTEsMTVoMXYxaC0xek0xMywxNWgxdjFoLTF6TTE3LDE1aDF2MWgtMXpNMjIsMTVoMXYxaC0xek0yMywxNWgxdjFoLTF6TTI0LDE1aDF2MWgtMXpNMjUsMTVoMXYxaC0xek0yNiwxNWgxdjFoLTF6TTI3LDE1aDF2MWgtMXpNMjgsMTVoMXYxaC0xek0zNCwxNWgxdjFoLTF6TTM1LDE1aDF2MWgtMXpNMzcsMTVoMXYxaC0xek0zOSwxNWgxdjFoLTF6TTQ0LDE1aDF2MWgtMXpNNDYsMTVoMXYxaC0xek00NywxNWgxdjFoLTF6TTUwLDE1aDF2MWgtMXpNNTEsMTVoMXYxaC0xek01NSwxNWgxdjFoLTF6TTQsMTZoMXYxaC0xek01LDE2aDF2MWgtMXpNOCwxNmgxdjFoLTF6TTksMTZoMXYxaC0xek0xMCwxNmgxdjFoLTF6TTE0LDE2aDF2MWgtMXpNMTgsMTZoMXYxaC0xek0xOSwxNmgxdjFoLTF6TTIwLDE2aDF2MWgtMXpNMjEsMTZoMXYxaC0xek0yMiwxNmgxdjFoLTF6TTI0LDE2aDF2MWgtMXpNMjgsMTZoMXYxaC0xek0yOSwxNmgxdjFoLTF6TTMwLDE2aDF2MWgtMXpNMzEsMTZoMXYxaC0xek0zMiwxNmgxdjFoLTF6TTMzLDE2aDF2MWgtMXpNMzQsMTZoMXYxaC0xek0zNSwxNmgxdjFoLTF6TTM3LDE2aDF2MWgtMXpNNDAsMTZoMXYxaC0xek00MywxNmgxdjFoLTF6TTQ1LDE2aDF2MWgtMXpNNDcsMTZoMXYxaC0xek00OCwxNmgxdjFoLTF6TTUyLDE2aDF2MWgtMXpNNTMsMTZoMXYxaC0xek01NCwxNmgxdjFoLTF6TTU1LDE2aDF2MWgtMXpNNiwxN2gxdjFoLTF6TTcsMTdoMXYxaC0xek04LDE3aDF2MWgtMXpNOSwxN2gxdjFoLTF6TTEyLDE3aDF2MWgtMXpNMTQsMTdoMXYxaC0xek0xNSwxN2gxdjFoLTF6TTE3LDE3aDF2MWgtMXpNMTksMTdoMXYxaC0xek0yNCwxN2gxdjFoLTF6TTI1LDE3aDF2MWgtMXpNMjcsMTdoMXYxaC0xek0yOSwxN2gxdjFoLTF6TTMxLDE3aDF2MWgtMXpNMzIsMTdoMXYxaC0xek0zNCwxN2gxdjFoLTF6TTM1LDE3aDF2MWgtMXpNMzcsMTdoMXYxaC0xek00NiwxN2gxdjFoLTF6TTQ5LDE3aDF2MWgtMXpNNTYsMTdoMXYxaC0xek02LDE4aDF2MWgtMXpNNywxOGgxdjFoLTF6TTksMThoMXYxaC0xek0xMCwxOGgxdjFoLTF6TTEyLDE4aDF2MWgtMXpNMTMsMThoMXYxaC0xek0xNCwxOGgxdjFoLTF6TTE1LDE4aDF2MWgtMXpNMTcsMThoMXYxaC0xek0xOCwxOGgxdjFoLTF6TTIwLDE4aDF2MWgtMXpNMjEsMThoMXYxaC0xek0yNSwxOGgxdjFoLTF6TTI3LDE4aDF2MWgtMXpNMjksMThoMXYxaC0xek0zMywxOGgxdjFoLTF6TTM0LDE4aDF2MWgtMXpNMzgsMThoMXYxaC0xek0zOSwxOGgxdjFoLTF6TTQxLDE4aDF2MWgtMXpNNDIsMThoMXYxaC0xek00MywxOGgxdjFoLTF6TTQ3LDE4aDF2MWgtMXpNNDgsMThoMXYxaC0xek01MCwxOGgxdjFoLTF6TTU1LDE4aDF2MWgtMXpNNCwxOWgxdjFoLTF6TTUsMTloMXYxaC0xek0xMSwxOWgxdjFoLTF6TTEzLDE5aDF2MWgtMXpNMTQsMTloMXYxaC0xek0xNiwxOWgxdjFoLTF6TTE5LDE5aDF2MWgtMXpNMjIsMTloMXYxaC0xek0yMywxOWgxdjFoLTF6TTI0LDE5aDF2MWgtMXpNMjUsMTloMXYxaC0xek0yOCwxOWgxdjFoLTF6TTI5LDE5aDF2MWgtMXpNMzMsMTloMXYxaC0xek0zNSwxOWgxdjFoLTF6TTM2LDE5aDF2MWgtMXpNMzgsMTloMXYxaC0xek0zOSwxOWgxdjFoLTF6TTQ0LDE5aDF2MWgtMXpNNTUsMTloMXYxaC0xek01LDIwaDF2MWgtMXpNMTAsMjBoMXYxaC0xek0xMSwyMGgxdjFoLTF6TTEzLDIwaDF2MWgtMXpNMTQsMjBoMXYxaC0xek0xNSwyMGgxdjFoLTF6TTE4LDIwaDF2MWgtMXpNMTksMjBoMXYxaC0xek0yMCwyMGgxdjFoLTF6TTIyLDIwaDF2MWgtMXpNMjQsMjBoMXYxaC0xek0yNSwyMGgxdjFoLTF6TTI3LDIwaDF2MWgtMXpNMzAsMjBoMXYxaC0xek0zNywyMGgxdjFoLTF6TTM4LDIwaDF2MWgtMXpNNDAsMjBoMXYxaC0xek00MSwyMGgxdjFoLTF6TTQyLDIwaDF2MWgtMXpNNDMsMjBoMXYxaC0xek00NSwyMGgxdjFoLTF6TTQ2LDIwaDF2MWgtMXpNNDgsMjBoMXYxaC0xek01MiwyMGgxdjFoLTF6TTUzLDIwaDF2MWgtMXpNNTQsMjBoMXYxaC0xek01NSwyMGgxdjFoLTF6TTUsMjFoMXYxaC0xek02LDIxaDF2MWgtMXpNOCwyMWgxdjFoLTF6TTEyLDIxaDF2MWgtMXpNMTMsMjFoMXYxaC0xek0xNSwyMWgxdjFoLTF6TTE2LDIxaDF2MWgtMXpNMTgsMjFoMXYxaC0xek0xOSwyMWgxdjFoLTF6TTIxLDIxaDF2MWgtMXpNMjMsMjFoMXYxaC0xek0yNCwyMWgxdjFoLTF6TTI2LDIxaDF2MWgtMXpNMjcsMjFoMXYxaC0xek0yOCwyMWgxdjFoLTF6TTMyLDIxaDF2MWgtMXpNMzMsMjFoMXYxaC0xek0zNCwyMWgxdjFoLTF6TTM4LDIxaDF2MWgtMXpNMzksMjFoMXYxaC0xek00NiwyMWgxdjFoLTF6TTQ3LDIxaDF2MWgtMXpNNDksMjFoMXYxaC0xek01MSwyMWgxdjFoLTF6TTUyLDIxaDF2MWgtMXpNNTMsMjFoMXYxaC0xek01NCwyMWgxdjFoLTF6TTU1LDIxaDF2MWgtMXpNNCwyMmgxdjFoLTF6TTUsMjJoMXYxaC0xek02LDIyaDF2MWgtMXpNNywyMmgxdjFoLTF6TTEwLDIyaDF2MWgtMXpNMTEsMjJoMXYxaC0xek0xMywyMmgxdjFoLTF6TTE0LDIyaDF2MWgtMXpNMjAsMjJoMXYxaC0xek0yMSwyMmgxdjFoLTF6TTIyLDIyaDF2MWgtMXpNMjQsMjJoMXYxaC0xek0yNiwyMmgxdjFoLTF6TTMwLDIyaDF2MWgtMXpNMzEsMjJoMXYxaC0xek0zMywyMmgxdjFoLTF6TTM3LDIyaDF2MWgtMXpNNDAsMjJoMXYxaC0xek00MiwyMmgxdjFoLTF6TTQzLDIyaDF2MWgtMXpNNDUsMjJoMXYxaC0xek00NywyMmgxdjFoLTF6TTUwLDIyaDF2MWgtMXpNNTIsMjJoMXYxaC0xek01MywyMmgxdjFoLTF6TTU0LDIyaDF2MWgtMXpNNSwyM2gxdjFoLTF6TTYsMjNoMXYxaC0xek03LDIzaDF2MWgtMXpNOSwyM2gxdjFoLTF6TTExLDIzaDF2MWgtMXpNMTUsMjNoMXYxaC0xek0xOSwyM2gxdjFoLTF6TTIxLDIzaDF2MWgtMXpNMjIsMjNoMXYxaC0xek0yMywyM2gxdjFoLTF6TTI1LDIzaDF2MWgtMXpNMjYsMjNoMXYxaC0xek0yNywyM2gxdjFoLTF6TTI4LDIzaDF2MWgtMXpNMzEsMjNoMXYxaC0xek0zNCwyM2gxdjFoLTF6TTM2LDIzaDF2MWgtMXpNNDMsMjNoMXYxaC0xek00NiwyM2gxdjFoLTF6TTQ3LDIzaDF2MWgtMXpNNDksMjNoMXYxaC0xek01MSwyM2gxdjFoLTF6TTU1LDIzaDF2MWgtMXpNNCwyNGgxdjFoLTF6TTcsMjRoMXYxaC0xek05LDI0aDF2MWgtMXpNMTAsMjRoMXYxaC0xek0xMSwyNGgxdjFoLTF6TTEzLDI0aDF2MWgtMXpNMTQsMjRoMXYxaC0xek0xNSwyNGgxdjFoLTF6TTE2LDI0aDF2MWgtMXpNMTgsMjRoMXYxaC0xek0yMSwyNGgxdjFoLTF6TTI2LDI0aDF2MWgtMXpNMjksMjRoMXYxaC0xek0zMCwyNGgxdjFoLTF6TTMxLDI0aDF2MWgtMXpNMzIsMjRoMXYxaC0xek0zMywyNGgxdjFoLTF6TTM0LDI0aDF2MWgtMXpNMzUsMjRoMXYxaC0xek0zNywyNGgxdjFoLTF6TTM4LDI0aDF2MWgtMXpNMzksMjRoMXYxaC0xek00MCwyNGgxdjFoLTF6TTQxLDI0aDF2MWgtMXpNNDMsMjRoMXYxaC0xek00NywyNGgxdjFoLTF6TTQ4LDI0aDF2MWgtMXpNNDksMjRoMXYxaC0xek01MiwyNGgxdjFoLTF6TTU0LDI0aDF2MWgtMXpNNCwyNWgxdjFoLTF6TTUsMjVoMXYxaC0xek04LDI1aDF2MWgtMXpNOSwyNWgxdjFoLTF6TTExLDI1aDF2MWgtMXpNMTIsMjVoMXYxaC0xek0xMywyNWgxdjFoLTF6TTE1LDI1aDF2MWgtMXpNMTcsMjVoMXYxaC0xek0xOCwyNWgxdjFoLTF6TTIwLDI1aDF2MWgtMXpNMjEsMjVoMXYxaC0xek0yNSwyNWgxdjFoLTF6TTI3LDI1aDF2MWgtMXpNMjgsMjVoMXYxaC0xek0zMSwyNWgxdjFoLTF6TTM0LDI1aDF2MWgtMXpNMzUsMjVoMXYxaC0xek0zNywyNWgxdjFoLTF6TTM5LDI1aDF2MWgtMXpNNDMsMjVoMXYxaC0xek00NSwyNWgxdjFoLTF6TTQ2LDI1aDF2MWgtMXpNNTIsMjVoMXYxaC0xek01NiwyNWgxdjFoLTF6TTQsMjZoMXYxaC0xek02LDI2aDF2MWgtMXpNNywyNmgxdjFoLTF6TTgsMjZoMXYxaC0xek0xMCwyNmgxdjFoLTF6TTExLDI2aDF2MWgtMXpNMTIsMjZoMXYxaC0xek0xNCwyNmgxdjFoLTF6TTE1LDI2aDF2MWgtMXpNMTYsMjZoMXYxaC0xek0xNywyNmgxdjFoLTF6TTE5LDI2aDF2MWgtMXpNMjAsMjZoMXYxaC0xek0yMywyNmgxdjFoLTF6TTI0LDI2aDF2MWgtMXpNMjUsMjZoMXYxaC0xek0yOCwyNmgxdjFoLTF6TTI5LDI2aDF2MWgtMXpNMzIsMjZoMXYxaC0xek0zMywyNmgxdjFoLTF6TTM1LDI2aDF2MWgtMXpNMzcsMjZoMXYxaC0xek0zOCwyNmgxdjFoLTF6TTM5LDI2aDF2MWgtMXpNNDAsMjZoMXYxaC0xek00MSwyNmgxdjFoLTF6TTQzLDI2aDF2MWgtMXpNNDYsMjZoMXYxaC0xek00OCwyNmgxdjFoLTF6TTUyLDI2aDF2MWgtMXpNNTMsMjZoMXYxaC0xek01NCwyNmgxdjFoLTF6TTU1LDI2aDF2MWgtMXpNNCwyN2gxdjFoLTF6TTYsMjdoMXYxaC0xek0xMSwyN2gxdjFoLTF6TTE1LDI3aDF2MWgtMXpNMTcsMjdoMXYxaC0xek0xOSwyN2gxdjFoLTF6TTIwLDI3aDF2MWgtMXpNMjEsMjdoMXYxaC0xek0yMywyN2gxdjFoLTF6TTI3LDI3aDF2MWgtMXpNMjksMjdoMXYxaC0xek0zMSwyN2gxdjFoLTF6TTMyLDI3aDF2MWgtMXpNMzQsMjdoMXYxaC0xek0zNiwyN2gxdjFoLTF6TTM4LDI3aDF2MWgtMXpNNDAsMjdoMXYxaC0xek00MywyN2gxdjFoLTF6TTQ3LDI3aDF2MWgtMXpNNTUsMjdoMXYxaC0xek01LDI4aDF2MWgtMXpNOCwyOGgxdjFoLTF6TTksMjhoMXYxaC0xek0xMCwyOGgxdjFoLTF6TTExLDI4aDF2MWgtMXpNMTIsMjhoMXYxaC0xek0xNCwyOGgxdjFoLTF6TTE1LDI4aDF2MWgtMXpNMTcsMjhoMXYxaC0xek0xOCwyOGgxdjFoLTF6TTE5LDI4aDF2MWgtMXpNMjAsMjhoMXYxaC0xek0yMSwyOGgxdjFoLTF6TTIyLDI4aDF2MWgtMXpNMjQsMjhoMXYxaC0xek0yNSwyOGgxdjFoLTF6TTI4LDI4aDF2MWgtMXpNMjksMjhoMXYxaC0xek0zMCwyOGgxdjFoLTF6TTMxLDI4aDF2MWgtMXpNMzIsMjhoMXYxaC0xek0zNSwyOGgxdjFoLTF6TTM5LDI4aDF2MWgtMXpNNDIsMjhoMXYxaC0xek00NSwyOGgxdjFoLTF6TTQ2LDI4aDF2MWgtMXpNNDcsMjhoMXYxaC0xek00OCwyOGgxdjFoLTF6TTQ5LDI4aDF2MWgtMXpNNTAsMjhoMXYxaC0xek01MSwyOGgxdjFoLTF6TTUyLDI4aDF2MWgtMXpNNTQsMjhoMXYxaC0xek00LDI5aDF2MWgtMXpNNSwyOWgxdjFoLTF6TTYsMjloMXYxaC0xek03LDI5aDF2MWgtMXpNOCwyOWgxdjFoLTF6TTEyLDI5aDF2MWgtMXpNMTQsMjloMXYxaC0xek0xNSwyOWgxdjFoLTF6TTE4LDI5aDF2MWgtMXpNMjYsMjloMXYxaC0xek0yNywyOWgxdjFoLTF6TTI4LDI5aDF2MWgtMXpNMzIsMjloMXYxaC0xek0zMywyOWgxdjFoLTF6TTM0LDI5aDF2MWgtMXpNMzUsMjloMXYxaC0xek0zNiwyOWgxdjFoLTF6TTM3LDI5aDF2MWgtMXpNNDEsMjloMXYxaC0xek00NSwyOWgxdjFoLTF6TTQ2LDI5aDF2MWgtMXpNNDcsMjloMXYxaC0xek00OCwyOWgxdjFoLTF6TTUyLDI5aDF2MWgtMXpNNTUsMjloMXYxaC0xek01NiwyOWgxdjFoLTF6TTQsMzBoMXYxaC0xek01LDMwaDF2MWgtMXpNOCwzMGgxdjFoLTF6TTEwLDMwaDF2MWgtMXpNMTIsMzBoMXYxaC0xek0xNCwzMGgxdjFoLTF6TTE2LDMwaDF2MWgtMXpNMTcsMzBoMXYxaC0xek0xOCwzMGgxdjFoLTF6TTIzLDMwaDF2MWgtMXpNMjUsMzBoMXYxaC0xek0yNywzMGgxdjFoLTF6TTI4LDMwaDF2MWgtMXpNMzAsMzBoMXYxaC0xek0zMiwzMGgxdjFoLTF6TTMzLDMwaDF2MWgtMXpNMzQsMzBoMXYxaC0xek0zOCwzMGgxdjFoLTF6TTM5LDMwaDF2MWgtMXpNNDEsMzBoMXYxaC0xek00MiwzMGgxdjFoLTF6TTQ2LDMwaDF2MWgtMXpNNDgsMzBoMXYxaC0xek01MCwzMGgxdjFoLTF6TTUyLDMwaDF2MWgtMXpNNCwzMWgxdjFoLTF6TTUsMzFoMXYxaC0xek02LDMxaDF2MWgtMXpNOCwzMWgxdjFoLTF6TTEyLDMxaDF2MWgtMXpNMTMsMzFoMXYxaC0xek0xNCwzMWgxdjFoLTF6TTE2LDMxaDF2MWgtMXpNMTcsMzFoMXYxaC0xek0xOCwzMWgxdjFoLTF6TTIwLDMxaDF2MWgtMXpNMjIsMzFoMXYxaC0xek0yNCwzMWgxdjFoLTF6TTI1LDMxaDF2MWgtMXpNMjYsMzFoMXYxaC0xek0yNywzMWgxdjFoLTF6TTI4LDMxaDF2MWgtMXpNMzIsMzFoMXYxaC0xek0zNCwzMWgxdjFoLTF6TTM1LDMxaDF2MWgtMXpNMzcsMzFoMXYxaC0xek0zOSwzMWgxdjFoLTF6TTQxLDMxaDF2MWgtMXpNNDIsMzFoMXYxaC0xek00NCwzMWgxdjFoLTF6TTQ4LDMxaDF2MWgtMXpNNTIsMzFoMXYxaC0xek01NSwzMWgxdjFoLTF6TTU2LDMxaDF2MWgtMXpNNiwzMmgxdjFoLTF6TTgsMzJoMXYxaC0xek05LDMyaDF2MWgtMXpNMTAsMzJoMXYxaC0xek0xMSwzMmgxdjFoLTF6TTEyLDMyaDF2MWgtMXpNMTMsMzJoMXYxaC0xek0xNSwzMmgxdjFoLTF6TTE5LDMyaDF2MWgtMXpNMjAsMzJoMXYxaC0xek0yMiwzMmgxdjFoLTF6TTI1LDMyaDF2MWgtMXpNMjcsMzJoMXYxaC0xek0yOCwzMmgxdjFoLTF6TTI5LDMyaDF2MWgtMXpNMzAsMzJoMXYxaC0xek0zMSwzMmgxdjFoLTF6TTMyLDMyaDF2MWgtMXpNMzMsMzJoMXYxaC0xek0zNCwzMmgxdjFoLTF6TTM3LDMyaDF2MWgtMXpNNDAsMzJoMXYxaC0xek00MSwzMmgxdjFoLTF6TTQzLDMyaDF2MWgtMXpNNDYsMzJoMXYxaC0xek00OCwzMmgxdjFoLTF6TTQ5LDMyaDF2MWgtMXpNNTAsMzJoMXYxaC0xek01MSwzMmgxdjFoLTF6TTUyLDMyaDF2MWgtMXpNNTMsMzJoMXYxaC0xek01NCwzMmgxdjFoLTF6TTQsMzNoMXYxaC0xek01LDMzaDF2MWgtMXpNNiwzM2gxdjFoLTF6TTcsMzNoMXYxaC0xek0xMSwzM2gxdjFoLTF6TTEyLDMzaDF2MWgtMXpNMTMsMzNoMXYxaC0xek0xNCwzM2gxdjFoLTF6TTE2LDMzaDF2MWgtMXpNMjMsMzNoMXYxaC0xek0yNCwzM2gxdjFoLTF6TTI2LDMzaDF2MWgtMXpNMjcsMzNoMXYxaC0xek0yOCwzM2gxdjFoLTF6TTI5LDMzaDF2MWgtMXpNMzIsMzNoMXYxaC0xek0zMywzM2gxdjFoLTF6TTM0LDMzaDF2MWgtMXpNMzUsMzNoMXYxaC0xek0zNywzM2gxdjFoLTF6TTQxLDMzaDF2MWgtMXpNNDYsMzNoMXYxaC0xek00OSwzM2gxdjFoLTF6TTUwLDMzaDF2MWgtMXpNNTIsMzNoMXYxaC0xek01NiwzM2gxdjFoLTF6TTQsMzRoMXYxaC0xek01LDM0aDF2MWgtMXpNNiwzNGgxdjFoLTF6TTEwLDM0aDF2MWgtMXpNMTUsMzRoMXYxaC0xek0xNywzNGgxdjFoLTF6TTE5LDM0aDF2MWgtMXpNMjAsMzRoMXYxaC0xek0yMSwzNGgxdjFoLTF6TTI4LDM0aDF2MWgtMXpNMjksMzRoMXYxaC0xek0zMCwzNGgxdjFoLTF6TTMxLDM0aDF2MWgtMXpNMzMsMzRoMXYxaC0xek0zNCwzNGgxdjFoLTF6TTM4LDM0aDF2MWgtMXpNNDAsMzRoMXYxaC0xek00MiwzNGgxdjFoLTF6TTQ1LDM0aDF2MWgtMXpNNDksMzRoMXYxaC0xek01MSwzNGgxdjFoLTF6TTUzLDM0aDF2MWgtMXpNNTQsMzRoMXYxaC0xek01NSwzNGgxdjFoLTF6TTUsMzVoMXYxaC0xek02LDM1aDF2MWgtMXpNNywzNWgxdjFoLTF6TTksMzVoMXYxaC0xek0xMSwzNWgxdjFoLTF6TTEyLDM1aDF2MWgtMXpNMTMsMzVoMXYxaC0xek0xNSwzNWgxdjFoLTF6TTE2LDM1aDF2MWgtMXpNMTgsMzVoMXYxaC0xek0yMCwzNWgxdjFoLTF6TTIyLDM1aDF2MWgtMXpNMjQsMzVoMXYxaC0xek0yNywzNWgxdjFoLTF6TTMwLDM1aDF2MWgtMXpNMzMsMzVoMXYxaC0xek0zNywzNWgxdjFoLTF6TTQxLDM1aDF2MWgtMXpNNDQsMzVoMXYxaC0xek00NSwzNWgxdjFoLTF6TTQ4LDM1aDF2MWgtMXpNNTAsMzVoMXYxaC0xek01MSwzNWgxdjFoLTF6TTUyLDM1aDF2MWgtMXpNMTAsMzZoMXYxaC0xek0xMSwzNmgxdjFoLTF6TTEyLDM2aDF2MWgtMXpNMTcsMzZoMXYxaC0xek0yMCwzNmgxdjFoLTF6TTIxLDM2aDF2MWgtMXpNMjIsMzZoMXYxaC0xek0yNCwzNmgxdjFoLTF6TTI4LDM2aDF2MWgtMXpNMjksMzZoMXYxaC0xek0zMCwzNmgxdjFoLTF6TTM1LDM2aDF2MWgtMXpNMzcsMzZoMXYxaC0xek00MCwzNmgxdjFoLTF6TTQxLDM2aDF2MWgtMXpNNDMsMzZoMXYxaC0xek00NSwzNmgxdjFoLTF6TTQ2LDM2aDF2MWgtMXpNNDgsMzZoMXYxaC0xek00OSwzNmgxdjFoLTF6TTUxLDM2aDF2MWgtMXpNNTMsMzZoMXYxaC0xek01NCwzNmgxdjFoLTF6TTU2LDM2aDF2MWgtMXpNNCwzN2gxdjFoLTF6TTYsMzdoMXYxaC0xek03LDM3aDF2MWgtMXpNMTIsMzdoMXYxaC0xek0xNiwzN2gxdjFoLTF6TTE3LDM3aDF2MWgtMXpNMTksMzdoMXYxaC0xek0yMCwzN2gxdjFoLTF6TTIxLDM3aDF2MWgtMXpNMjIsMzdoMXYxaC0xek0yNCwzN2gxdjFoLTF6TTMzLDM3aDF2MWgtMXpNMzUsMzdoMXYxaC0xek0zNiwzN2gxdjFoLTF6TTM3LDM3aDF2MWgtMXpNNDAsMzdoMXYxaC0xek00MywzN2gxdjFoLTF6TTQ0LDM3aDF2MWgtMXpNNDYsMzdoMXYxaC0xek00NywzN2gxdjFoLTF6TTQ4LDM3aDF2MWgtMXpNNTIsMzdoMXYxaC0xek01NiwzN2gxdjFoLTF6TTQsMzhoMXYxaC0xek01LDM4aDF2MWgtMXpNNiwzOGgxdjFoLTF6TTcsMzhoMXYxaC0xek04LDM4aDF2MWgtMXpNMTAsMzhoMXYxaC0xek0xMiwzOGgxdjFoLTF6TTEzLDM4aDF2MWgtMXpNMTQsMzhoMXYxaC0xek0xNSwzOGgxdjFoLTF6TTIwLDM4aDF2MWgtMXpNMjEsMzhoMXYxaC0xek0yMiwzOGgxdjFoLTF6TTIzLDM4aDF2MWgtMXpNMjQsMzhoMXYxaC0xek0zMiwzOGgxdjFoLTF6TTM0LDM4aDF2MWgtMXpNMzgsMzhoMXYxaC0xek00MSwzOGgxdjFoLTF6TTQyLDM4aDF2MWgtMXpNNDMsMzhoMXYxaC0xek00NSwzOGgxdjFoLTF6TTQ3LDM4aDF2MWgtMXpNNDgsMzhoMXYxaC0xek00OSwzOGgxdjFoLTF6TTU1LDM4aDF2MWgtMXpNNiwzOWgxdjFoLTF6TTgsMzloMXYxaC0xek0xNCwzOWgxdjFoLTF6TTE3LDM5aDF2MWgtMXpNMTksMzloMXYxaC0xek0yMCwzOWgxdjFoLTF6TTIxLDM5aDF2MWgtMXpNMjMsMzloMXYxaC0xek0yNiwzOWgxdjFoLTF6TTI4LDM5aDF2MWgtMXpNMjksMzloMXYxaC0xek0zMSwzOWgxdjFoLTF6TTM0LDM5aDF2MWgtMXpNMzUsMzloMXYxaC0xek0zNiwzOWgxdjFoLTF6TTM3LDM5aDF2MWgtMXpNMzksMzloMXYxaC0xek00NCwzOWgxdjFoLTF6TTQ3LDM5aDF2MWgtMXpNNTAsMzloMXYxaC0xek01MiwzOWgxdjFoLTF6TTUsNDBoMXYxaC0xek03LDQwaDF2MWgtMXpNMTAsNDBoMXYxaC0xek0xMiw0MGgxdjFoLTF6TTEzLDQwaDF2MWgtMXpNMTUsNDBoMXYxaC0xek0xNiw0MGgxdjFoLTF6TTE3LDQwaDF2MWgtMXpNMTgsNDBoMXYxaC0xek0yMSw0MGgxdjFoLTF6TTIyLDQwaDF2MWgtMXpNMjMsNDBoMXYxaC0xek0yNSw0MGgxdjFoLTF6TTM0LDQwaDF2MWgtMXpNNDAsNDBoMXYxaC0xek00Myw0MGgxdjFoLTF6TTQ2LDQwaDF2MWgtMXpNNDksNDBoMXYxaC0xek01MCw0MGgxdjFoLTF6TTUzLDQwaDF2MWgtMXpNNTQsNDBoMXYxaC0xek02LDQxaDF2MWgtMXpNNyw0MWgxdjFoLTF6TTksNDFoMXYxaC0xek0xMSw0MWgxdjFoLTF6TTEyLDQxaDF2MWgtMXpNMTMsNDFoMXYxaC0xek0xNCw0MWgxdjFoLTF6TTE1LDQxaDF2MWgtMXpNMTYsNDFoMXYxaC0xek0xNyw0MWgxdjFoLTF6TTE5LDQxaDF2MWgtMXpNMjEsNDFoMXYxaC0xek0yMyw0MWgxdjFoLTF6TTI0LDQxaDF2MWgtMXpNMjYsNDFoMXYxaC0xek0yNyw0MWgxdjFoLTF6TTI4LDQxaDF2MWgtMXpNMjksNDFoMXYxaC0xek0zMCw0MWgxdjFoLTF6TTMzLDQxaDF2MWgtMXpNMzQsNDFoMXYxaC0xek0zNyw0MWgxdjFoLTF6TTM5LDQxaDF2MWgtMXpNNDEsNDFoMXYxaC0xek00Myw0MWgxdjFoLTF6TTQ2LDQxaDF2MWgtMXpNNTIsNDFoMXYxaC0xek00LDQyaDF2MWgtMXpNNiw0MmgxdjFoLTF6TTgsNDJoMXYxaC0xek05LDQyaDF2MWgtMXpNMTAsNDJoMXYxaC0xek0xMiw0MmgxdjFoLTF6TTEzLDQyaDF2MWgtMXpNMjEsNDJoMXYxaC0xek0yMyw0MmgxdjFoLTF6TTI0LDQyaDF2MWgtMXpNMjUsNDJoMXYxaC0xek0yOCw0MmgxdjFoLTF6TTI5LDQyaDF2MWgtMXpNMzIsNDJoMXYxaC0xek0zNiw0MmgxdjFoLTF6TTQwLDQyaDF2MWgtMXpNNDMsNDJoMXYxaC0xek00NSw0MmgxdjFoLTF6TTQsNDNoMXYxaC0xek04LDQzaDF2MWgtMXpNMTEsNDNoMXYxaC0xek0xNSw0M2gxdjFoLTF6TTE2LDQzaDF2MWgtMXpNMTcsNDNoMXYxaC0xek0xOCw0M2gxdjFoLTF6TTIwLDQzaDF2MWgtMXpNMjIsNDNoMXYxaC0xek0yNCw0M2gxdjFoLTF6TTI3LDQzaDF2MWgtMXpNMjksNDNoMXYxaC0xek0zMSw0M2gxdjFoLTF6TTMzLDQzaDF2MWgtMXpNMzQsNDNoMXYxaC0xek0zNiw0M2gxdjFoLTF6TTM4LDQzaDF2MWgtMXpNNDEsNDNoMXYxaC0xek00Miw0M2gxdjFoLTF6TTQ0LDQzaDF2MWgtMXpNNDcsNDNoMXYxaC0xek00OCw0M2gxdjFoLTF6TTQ5LDQzaDF2MWgtMXpNNTAsNDNoMXYxaC0xek01Myw0M2gxdjFoLTF6TTU1LDQzaDF2MWgtMXpNNTYsNDNoMXYxaC0xek00LDQ0aDF2MWgtMXpNNyw0NGgxdjFoLTF6TTgsNDRoMXYxaC0xek05LDQ0aDF2MWgtMXpNMTAsNDRoMXYxaC0xek0xMSw0NGgxdjFoLTF6TTEyLDQ0aDF2MWgtMXpNMTMsNDRoMXYxaC0xek0xNCw0NGgxdjFoLTF6TTE1LDQ0aDF2MWgtMXpNMTYsNDRoMXYxaC0xek0xNyw0NGgxdjFoLTF6TTE5LDQ0aDF2MWgtMXpNMjAsNDRoMXYxaC0xek0yMSw0NGgxdjFoLTF6TTI1LDQ0aDF2MWgtMXpNMjksNDRoMXYxaC0xek0zMSw0NGgxdjFoLTF6TTMzLDQ0aDF2MWgtMXpNMzQsNDRoMXYxaC0xek0zNSw0NGgxdjFoLTF6TTM3LDQ0aDF2MWgtMXpNMzgsNDRoMXYxaC0xek0zOSw0NGgxdjFoLTF6TTQwLDQ0aDF2MWgtMXpNNDIsNDRoMXYxaC0xek00Myw0NGgxdjFoLTF6TTQ1LDQ0aDF2MWgtMXpNNDYsNDRoMXYxaC0xek00OSw0NGgxdjFoLTF6TTUyLDQ0aDF2MWgtMXpNNTMsNDRoMXYxaC0xek01NSw0NGgxdjFoLTF6TTYsNDVoMXYxaC0xek04LDQ1aDF2MWgtMXpNMTUsNDVoMXYxaC0xek0xNyw0NWgxdjFoLTF6TTE4LDQ1aDF2MWgtMXpNMjAsNDVoMXYxaC0xek0yMSw0NWgxdjFoLTF6TTIzLDQ1aDF2MWgtMXpNMjcsNDVoMXYxaC0xek0yOCw0NWgxdjFoLTF6TTMwLDQ1aDF2MWgtMXpNMzEsNDVoMXYxaC0xek0zNCw0NWgxdjFoLTF6TTQxLDQ1aDF2MWgtMXpNNDIsNDVoMXYxaC0xek00NCw0NWgxdjFoLTF6TTQ1LDQ1aDF2MWgtMXpNNDYsNDVoMXYxaC0xek00Nyw0NWgxdjFoLTF6TTUwLDQ1aDF2MWgtMXpNNTEsNDVoMXYxaC0xek01Miw0NWgxdjFoLTF6TTU0LDQ1aDF2MWgtMXpNNTYsNDVoMXYxaC0xek00LDQ2aDF2MWgtMXpNNSw0NmgxdjFoLTF6TTcsNDZoMXYxaC0xek04LDQ2aDF2MWgtMXpNOSw0NmgxdjFoLTF6TTEwLDQ2aDF2MWgtMXpNMTEsNDZoMXYxaC0xek0xMyw0NmgxdjFoLTF6TTE0LDQ2aDF2MWgtMXpNMTUsNDZoMXYxaC0xek0xNiw0NmgxdjFoLTF6TTE3LDQ2aDF2MWgtMXpNMjEsNDZoMXYxaC0xek0yMiw0NmgxdjFoLTF6TTI0LDQ2aDF2MWgtMXpNMjUsNDZoMXYxaC0xek0zMiw0NmgxdjFoLTF6TTMzLDQ2aDF2MWgtMXpNMzcsNDZoMXYxaC0xek0zOCw0NmgxdjFoLTF6TTM5LDQ2aDF2MWgtMXpNNDMsNDZoMXYxaC0xek00Niw0NmgxdjFoLTF6TTQ4LDQ2aDF2MWgtMXpNNDksNDZoMXYxaC0xek01MSw0NmgxdjFoLTF6TTU0LDQ2aDF2MWgtMXpNNTUsNDZoMXYxaC0xek01LDQ3aDF2MWgtMXpNNiw0N2gxdjFoLTF6TTExLDQ3aDF2MWgtMXpNMTUsNDdoMXYxaC0xek0xNiw0N2gxdjFoLTF6TTE3LDQ3aDF2MWgtMXpNMTgsNDdoMXYxaC0xek0xOSw0N2gxdjFoLTF6TTIwLDQ3aDF2MWgtMXpNMjIsNDdoMXYxaC0xek0yNSw0N2gxdjFoLTF6TTI3LDQ3aDF2MWgtMXpNMjgsNDdoMXYxaC0xek0yOSw0N2gxdjFoLTF6TTMwLDQ3aDF2MWgtMXpNMzQsNDdoMXYxaC0xek0zNiw0N2gxdjFoLTF6TTM3LDQ3aDF2MWgtMXpNMzksNDdoMXYxaC0xek00MCw0N2gxdjFoLTF6TTQ1LDQ3aDF2MWgtMXpNNDYsNDdoMXYxaC0xek00Nyw0N2gxdjFoLTF6TTUwLDQ3aDF2MWgtMXpNNTIsNDdoMXYxaC0xek01NSw0N2gxdjFoLTF6TTcsNDhoMXYxaC0xek0xMCw0OGgxdjFoLTF6TTExLDQ4aDF2MWgtMXpNMTUsNDhoMXYxaC0xek0xNiw0OGgxdjFoLTF6TTE4LDQ4aDF2MWgtMXpNMTksNDhoMXYxaC0xek0yMCw0OGgxdjFoLTF6TTIzLDQ4aDF2MWgtMXpNMjQsNDhoMXYxaC0xek0yNSw0OGgxdjFoLTF6TTI4LDQ4aDF2MWgtMXpNMjksNDhoMXYxaC0xek0zMCw0OGgxdjFoLTF6TTMxLDQ4aDF2MWgtMXpNMzIsNDhoMXYxaC0xek0zNSw0OGgxdjFoLTF6TTM3LDQ4aDF2MWgtMXpNMzgsNDhoMXYxaC0xek00MCw0OGgxdjFoLTF6TTQyLDQ4aDF2MWgtMXpNNDYsNDhoMXYxaC0xek00OCw0OGgxdjFoLTF6TTQ5LDQ4aDF2MWgtMXpNNTAsNDhoMXYxaC0xek01MSw0OGgxdjFoLTF6TTUyLDQ4aDF2MWgtMXpNNTQsNDhoMXYxaC0xek01NSw0OGgxdjFoLTF6TTEyLDQ5aDF2MWgtMXpNMTMsNDloMXYxaC0xek0xOSw0OWgxdjFoLTF6TTIwLDQ5aDF2MWgtMXpNMjYsNDloMXYxaC0xek0yNyw0OWgxdjFoLTF6TTI4LDQ5aDF2MWgtMXpNMzIsNDloMXYxaC0xek0zNCw0OWgxdjFoLTF6TTM2LDQ5aDF2MWgtMXpNMzcsNDloMXYxaC0xek0zOSw0OWgxdjFoLTF6TTQwLDQ5aDF2MWgtMXpNNDQsNDloMXYxaC0xek00Niw0OWgxdjFoLTF6TTQ4LDQ5aDF2MWgtMXpNNTIsNDloMXYxaC0xek01Niw0OWgxdjFoLTF6TTQsNTBoMXYxaC0xek01LDUwaDF2MWgtMXpNNiw1MGgxdjFoLTF6TTcsNTBoMXYxaC0xek04LDUwaDF2MWgtMXpNOSw1MGgxdjFoLTF6TTEwLDUwaDF2MWgtMXpNMTMsNTBoMXYxaC0xek0xNSw1MGgxdjFoLTF6TTE3LDUwaDF2MWgtMXpNMjAsNTBoMXYxaC0xek0yMyw1MGgxdjFoLTF6TTI0LDUwaDF2MWgtMXpNMjYsNTBoMXYxaC0xek0yOCw1MGgxdjFoLTF6TTMwLDUwaDF2MWgtMXpNMzIsNTBoMXYxaC0xek0zMyw1MGgxdjFoLTF6TTM4LDUwaDF2MWgtMXpNNDAsNTBoMXYxaC0xek00Miw1MGgxdjFoLTF6TTQ1LDUwaDF2MWgtMXpNNDcsNTBoMXYxaC0xek00OCw1MGgxdjFoLTF6TTUwLDUwaDF2MWgtMXpNNTIsNTBoMXYxaC0xek01NSw1MGgxdjFoLTF6TTQsNTFoMXYxaC0xek0xMCw1MWgxdjFoLTF6TTEyLDUxaDF2MWgtMXpNMTUsNTFoMXYxaC0xek0xNyw1MWgxdjFoLTF6TTE5LDUxaDF2MWgtMXpNMjEsNTFoMXYxaC0xek0yMiw1MWgxdjFoLTF6TTIzLDUxaDF2MWgtMXpNMjUsNTFoMXYxaC0xek0yNiw1MWgxdjFoLTF6TTI4LDUxaDF2MWgtMXpNMzIsNTFoMXYxaC0xek0zMyw1MWgxdjFoLTF6TTM0LDUxaDF2MWgtMXpNMzksNTFoMXYxaC0xek00MCw1MWgxdjFoLTF6TTQ0LDUxaDF2MWgtMXpNNDYsNTFoMXYxaC0xek00OCw1MWgxdjFoLTF6TTUyLDUxaDF2MWgtMXpNNCw1MmgxdjFoLTF6TTYsNTJoMXYxaC0xek03LDUyaDF2MWgtMXpNOCw1MmgxdjFoLTF6TTEwLDUyaDF2MWgtMXpNMTIsNTJoMXYxaC0xek0xNSw1MmgxdjFoLTF6TTIwLDUyaDF2MWgtMXpNMjIsNTJoMXYxaC0xek0yNiw1MmgxdjFoLTF6TTI4LDUyaDF2MWgtMXpNMjksNTJoMXYxaC0xek0zMCw1MmgxdjFoLTF6TTMxLDUyaDF2MWgtMXpNMzIsNTJoMXYxaC0xek0zNSw1MmgxdjFoLTF6TTM2LDUyaDF2MWgtMXpNMzksNTJoMXYxaC0xek00MCw1MmgxdjFoLTF6TTQxLDUyaDF2MWgtMXpNNDMsNTJoMXYxaC0xek00Niw1MmgxdjFoLTF6TTQ4LDUyaDF2MWgtMXpNNDksNTJoMXYxaC0xek01MCw1MmgxdjFoLTF6TTUxLDUyaDF2MWgtMXpNNTIsNTJoMXYxaC0xek01Myw1MmgxdjFoLTF6TTU0LDUyaDF2MWgtMXpNNTUsNTJoMXYxaC0xek01Niw1MmgxdjFoLTF6TTQsNTNoMXYxaC0xek02LDUzaDF2MWgtMXpNNyw1M2gxdjFoLTF6TTgsNTNoMXYxaC0xek0xMCw1M2gxdjFoLTF6TTEyLDUzaDF2MWgtMXpNMTMsNTNoMXYxaC0xek0xNCw1M2gxdjFoLTF6TTE3LDUzaDF2MWgtMXpNMTgsNTNoMXYxaC0xek0yNSw1M2gxdjFoLTF6TTI3LDUzaDF2MWgtMXpNMjgsNTNoMXYxaC0xek0yOSw1M2gxdjFoLTF6TTMzLDUzaDF2MWgtMXpNMzQsNTNoMXYxaC0xek0zNiw1M2gxdjFoLTF6TTM3LDUzaDF2MWgtMXpNNDEsNTNoMXYxaC0xek00Myw1M2gxdjFoLTF6TTQ0LDUzaDF2MWgtMXpNNDYsNTNoMXYxaC0xek00Nyw1M2gxdjFoLTF6TTQ4LDUzaDF2MWgtMXpNNDksNTNoMXYxaC0xek01MSw1M2gxdjFoLTF6TTUzLDUzaDF2MWgtMXpNNCw1NGgxdjFoLTF6TTYsNTRoMXYxaC0xek03LDU0aDF2MWgtMXpNOCw1NGgxdjFoLTF6TTEwLDU0aDF2MWgtMXpNMTIsNTRoMXYxaC0xek0xMyw1NGgxdjFoLTF6TTE1LDU0aDF2MWgtMXpNMTYsNTRoMXYxaC0xek0xNyw1NGgxdjFoLTF6TTE4LDU0aDF2MWgtMXpNMjAsNTRoMXYxaC0xek0yMyw1NGgxdjFoLTF6TTI1LDU0aDF2MWgtMXpNMjYsNTRoMXYxaC0xek0yOCw1NGgxdjFoLTF6TTMxLDU0aDF2MWgtMXpNMzIsNTRoMXYxaC0xek0zNCw1NGgxdjFoLTF6TTM1LDU0aDF2MWgtMXpNMzYsNTRoMXYxaC0xek0zOCw1NGgxdjFoLTF6TTQyLDU0aDF2MWgtMXpNNDUsNTRoMXYxaC0xek00OSw1NGgxdjFoLTF6TTUwLDU0aDF2MWgtMXpNNTIsNTRoMXYxaC0xek01Myw1NGgxdjFoLTF6TTU0LDU0aDF2MWgtMXpNNTUsNTRoMXYxaC0xek01Niw1NGgxdjFoLTF6TTQsNTVoMXYxaC0xek0xMCw1NWgxdjFoLTF6TTEzLDU1aDF2MWgtMXpNMTUsNTVoMXYxaC0xek0xNiw1NWgxdjFoLTF6TTE3LDU1aDF2MWgtMXpNMTgsNTVoMXYxaC0xek0yMCw1NWgxdjFoLTF6TTIyLDU1aDF2MWgtMXpNMjMsNTVoMXYxaC0xek0yNCw1NWgxdjFoLTF6TTI2LDU1aDF2MWgtMXpNMjcsNTVoMXYxaC0xek0zNCw1NWgxdjFoLTF6TTM3LDU1aDF2MWgtMXpNMzgsNTVoMXYxaC0xek0zOSw1NWgxdjFoLTF6TTQxLDU1aDF2MWgtMXpNNDMsNTVoMXYxaC0xek00NCw1NWgxdjFoLTF6TTQ1LDU1aDF2MWgtMXpNNDYsNTVoMXYxaC0xek00Nyw1NWgxdjFoLTF6TTQ4LDU1aDF2MWgtMXpNNTIsNTVoMXYxaC0xek01NSw1NWgxdjFoLTF6TTQsNTZoMXYxaC0xek01LDU2aDF2MWgtMXpNNiw1NmgxdjFoLTF6TTcsNTZoMXYxaC0xek04LDU2aDF2MWgtMXpNOSw1NmgxdjFoLTF6TTEwLDU2aDF2MWgtMXpNMTIsNTZoMXYxaC0xek0xMyw1NmgxdjFoLTF6TTE0LDU2aDF2MWgtMXpNMjAsNTZoMXYxaC0xek0yMSw1NmgxdjFoLTF6TTIyLDU2aDF2MWgtMXpNMjUsNTZoMXYxaC0xek0yNiw1NmgxdjFoLTF6TTI4LDU2aDF2MWgtMXpNMjksNTZoMXYxaC0xek0zMCw1NmgxdjFoLTF6TTMxLDU2aDF2MWgtMXpNMzMsNTZoMXYxaC0xek0zNCw1NmgxdjFoLTF6TTM1LDU2aDF2MWgtMXpNNDAsNTZoMXYxaC0xek00Miw1NmgxdjFoLTF6TTQ2LDU2aDF2MWgtMXpNNDksNTZoMXYxaC0xek01Miw1NmgxdjFoLTF6TTUzLDU2aDF2MWgtMXpNNTQsNTZoMXYxaC0xeiIgZmlsbD0iIzAwMCIvPjwvc3ZnPg==',
    whatsapp: '5511992748645', whatsappTexto: '(11) 99274-8645',
    chavePublica: { kty: 'EC', crv: 'P-256', x: 'C4fqIyKBL40zoMrbrX_pXzL4JHU822FNQMXB7LVFmAI', y: 'bu4AaGe5TpZrXOh1zLPKCX9RU1qSQWGeaQ3Suxa23tg' },
    guarda: 'bcLicenca',
  };
  const lerLic = () => { try { return JSON.parse(localStorage.getItem(LIC.guarda)) || {}; } catch { return {}; } };
  const gravarLic = (o) => { try { localStorage.setItem(LIC.guarda, JSON.stringify({ ...lerLic(), ...o })); } catch {} };
  if (!lerLic().inicio) gravarLic({ inicio: Date.now() });

  // código do pedido: um resumo do e-mail da conta (não mostra o e-mail), vale para todos os heróis da conta
  const pedidoDaConta = async () => {
    for (let t = 0; t < 3; t++) {
      try {
        const r = await fetch('/api/v1/conta', { credentials: 'include' });
        const j = await r.json();
        if (j?.email) {
          const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('calibia:' + j.email.trim().toLowerCase()));
          return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 12).toUpperCase();
        }
      } catch {}
      await new Promise((r) => setTimeout(r, 3000));
    }
    return '';
  };
  const codigoValido = async (pedido, codigo) => {
    try {
      const b = atob(String(codigo).trim().replace(/-/g, '+').replace(/_/g, '/').replace(/\s/g, ''));
      const sig = Uint8Array.from(b, (c) => c.charCodeAt(0));
      if (sig.length !== 64 || !pedido) return false;
      const k = await crypto.subtle.importKey('jwk', LIC.chavePublica, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, sig, new TextEncoder().encode('calibia-licenca:v1:' + pedido));
    } catch { return false; }
  };
  const diasRestantes = () => LIC.dias - (Date.now() - lerLic().inicio) / 86400000;
  const pedido = await pedidoDaConta();
  const pedidoFmt = pedido ? pedido.match(/.{4}/g).join('-') : '(não consegui ler a conta — recarregue a página)';
  const liberado = async () => !!lerLic().codigo && await codigoValido(pedido, lerLic().codigo);

  const telaDoacao = () => new Promise((resolve) => {
    document.getElementById('bc-licenca')?.remove();
    const fundo = document.createElement('div');
    fundo.id = 'bc-licenca';
    fundo.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;font:14px system-ui,sans-serif';
    fundo.innerHTML = `
      <div style="background:#1e1b16;color:#f3e9d2;border:2px solid #c9a24a;border-radius:12px;max-width:440px;width:92%;max-height:94vh;overflow-y:auto;box-sizing:border-box;padding:18px 20px;box-shadow:0 10px 40px #000">
        <div style="font-size:18px;font-weight:700;margin-bottom:8px">🤖 Bot Calibia — o período de teste acabou</div>
        <div style="line-height:1.45">
          Você usou o bot por ${LIC.dias} dias. Se ele te ajudou, faça uma doação de <b style="color:#ffd36b;font-size:16px">${LIC.valor}</b> pelo Pix para continuar usando.
        </div>
        <div style="display:flex;gap:12px;align-items:center;margin:12px 0 8px">
          <img src="${LIC.qr}" alt="QR code do Pix" style="width:150px;height:150px;flex:none;border-radius:6px;background:#fff;image-rendering:pixelated">
          <div style="font-size:12px;line-height:1.45;min-width:0">
            1. Abra o app do banco › <b>Pix</b> › <b>Ler QR code</b> (o valor já vem preenchido).<br>
            2. Ou use o <b>Pix copia e cola</b>:
            <button id="bc-lic-copiar" style="display:block;margin:5px 0;padding:6px 10px;border-radius:6px;border:0;background:#c9a24a;color:#111;font-weight:700;cursor:pointer">📋 Copiar código Pix</button>
            <span style="opacity:.75">Chave aleatória:<br><span style="user-select:all;font-family:monospace;font-size:11px;word-break:break-all">${LIC.chavePix}</span></span>
          </div>
        </div>
        <div style="line-height:1.45;font-size:13px">
          <b>Seu código do pedido:</b> <span style="user-select:all;font-family:monospace;font-size:15px;color:#ffd36b">${pedidoFmt}</span><br>
          Depois de pagar, mande o comprovante e o código do pedido pelo WhatsApp. Você recebe um <b>código de liberação</b> para colar aqui embaixo.
        </div>
        <a id="bc-lic-zap" href="https://wa.me/${LIC.whatsapp}?text=${encodeURIComponent(`Olá! Fiz a doação de ${LIC.valor} do Bot Calibia. Meu código do pedido é ${pedidoFmt}. Segue o comprovante:`)}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 0 0;padding:9px;border-radius:8px;background:#25d366;color:#fff;font-weight:700;text-decoration:none">
          <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true"><path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c1.9 1 4.1 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.6l-.4-.2-3.900 1.2 1.3-3.700-.3-.4c-1.200-1.700-1.800-3.800-1.800-5.900 0-5.900 4.900-10.600 10.900-10.600s10.900 4.800 10.900 10.600-4.900 10.600-10.900 10.600zm6-7.900c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.200-.2.2-.4.2-.7.1-.3-.2-1.400-.5-2.600-1.600-1-.9-1.600-1.900-1.800-2.200-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.400c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.200 1.100-1.200 2.800s1.200 3.200 1.400 3.400c.2.2 2.400 3.600 5.800 5 .8.3 1.400.5 1.900.7.8.3 1.600.2 2.200.1.7-.1 1.900-.8 2.200-1.500.3-.7.3-1.400.2-1.500-.1-.2-.3-.3-.6-.4z"/></svg>
          Mandar comprovante no WhatsApp ${LIC.whatsappTexto}
        </a>
        <input id="bc-lic-cod" placeholder="Código de liberação" style="width:100%;box-sizing:border-box;margin:14px 0 6px;padding:8px;border-radius:6px;border:1px solid #c9a24a;background:#111;color:#fff;font-family:monospace">
        <div id="bc-lic-msg" style="min-height:18px;font-size:12px;color:#f2a"></div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px">
          <button id="bc-lic-nao" style="padding:7px 12px;border-radius:6px;border:1px solid #777;background:#333;color:#ddd;cursor:pointer">Não quero</button>
          <button id="bc-lic-ok" style="padding:7px 12px;border-radius:6px;border:0;background:#c9a24a;color:#111;font-weight:700;cursor:pointer">Ativar</button>
        </div>
        <div style="font-size:11px;opacity:.7;margin-top:10px">Sem o código o bot fica desligado. Para removê-lo: ícone do Tampermonkey › Painel › lixeira ao lado de "Bot Calibia".</div>
      </div>`;
    document.body.appendChild(fundo);
    const msg = fundo.querySelector('#bc-lic-msg');
    fundo.querySelector('#bc-lic-copiar').onclick = async (ev) => {
      try { await navigator.clipboard.writeText(LIC.pixCopiaECola); }
      catch { const t = document.createElement('textarea'); t.value = LIC.pixCopiaECola; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
      ev.target.textContent = '✅ Código Pix copiado';
      setTimeout(() => { ev.target.textContent = '📋 Copiar código Pix'; }, 2500);
    };
    fundo.querySelector('#bc-lic-ok').onclick = async () => {
      const c = fundo.querySelector('#bc-lic-cod').value.trim();
      if (await codigoValido(pedido, c)) {
        gravarLic({ codigo: c });
        fundo.remove();
        resolve(true);
      } else msg.textContent = 'Código inválido para esta conta.';
    };
    fundo.querySelector('#bc-lic-nao').onclick = () => {
      fundo.querySelector('div').innerHTML = '<div style="line-height:1.5">Tudo bem! O bot ficou <b>desligado</b> e não vai fazer nada.<br><br>Para tirar ele de vez: ícone do Tampermonkey › <b>Painel</b> › clique na <b>lixeira</b> ao lado de "Bot Calibia".<br><br>Se mudar de ideia, recarregue a página.</div><div style="text-align:right;margin-top:12px"><button style="padding:7px 12px;border-radius:6px;border:0;background:#c9a24a;color:#111;font-weight:700;cursor:pointer">Fechar</button></div>';
      fundo.querySelector('button').onclick = () => fundo.remove();
      resolve(false);
    };
  });

  window.__botCalibiaLicenca = { pedido: pedidoFmt, diasRestantes: () => Math.max(0, diasRestantes()).toFixed(1), liberado: () => !!lerLic().codigo };
  if (!(await liberado())) {
    if (diasRestantes() <= 0) {
      if (!(await telaDoacao())) return;          // sem código: o bot não liga
    } else {
      console.log(`[Bot Calibia] teste: faltam ${Math.ceil(diasRestantes())} dia(s). Código do pedido: ${pedidoFmt}`);
      // se o teste acabar com o jogo aberto, desliga o bot e mostra a tela
      const vigia = setInterval(async () => {
        if (diasRestantes() > 0 || await liberado()) return;
        clearInterval(vigia);
        try { window.botCalibia?.destruir?.(); } catch {}
        if (await telaDoacao()) location.reload();
      }, 10 * 60 * 1000);
    }
  }


  (() => {
    // Remove versões anteriores (se colou de novo)
    for (const v of ['botBaus', 'botCalibia']) {
      try { window[v]?.destruir ? window[v].destruir() : window[v]?.parar?.(); } catch {}
    }
    document.getElementById('bot-baus-painel')?.remove();
    document.getElementById('bot-calibia-painel')?.remove();
    document.getElementById('bot-calibia-tom')?.remove();
    document.getElementById('bot-calibia-janela-tom')?.remove();
    document.getElementById('bot-calibia-janela-conq')?.remove(); document.getElementById('bot-calibia-janela-est')?.remove(); document.getElementById('bot-calibia-acomp')?.remove(); document.getElementById('bot-calibia-janela-acomp')?.remove(); document.getElementById('bot-calibia-chat')?.remove(); document.getElementById('bot-calibia-janela-chat')?.remove(); document.getElementById('bot-calibia-chat-oculto')?.remove(); document.getElementById('bot-calibia-tela')?.remove(); document.getElementById('bot-calibia-conquistas')?.remove();
    document.getElementById('bot-calibia-chefes')?.remove();
    document.getElementById('bot-calibia-janela-chefes')?.remove();
    document.getElementById('bot-calibia-chaves')?.remove();
    document.getElementById('bot-calibia-janela-chaves')?.remove();
    document.getElementById('bot-calibia-masmorras')?.remove();
    document.getElementById('bot-calibia-janela-masmorras')?.remove();

    const CONFIG = {
      intervaloMs: 1500,             // ritmo do loop de baús
      checarMochilaACadaMs: 60000,   // pergunta ao servidor se há baús (e só então abre a Mochila), mesmo sem badge
      tentativasSemBotao: 4,
      vendaACadaMin: 10,             // de quanto em quanto tempo roda a venda
      chaveACadaMin: 5,              // de quanto em quanto tempo tenta entregar no Tom
      ordemAreas: ['chave', 'tarefa', 'grupo', 'trofeu'], // 🎯 prioridade das áreas de caça (depois da sua escolha e do contrato)
      chavesGuardar: 5,              // 🗝️ para de caçar o espólio de uma chave quando já tem estas chaves dela na mochila (0 = sem limite)
      masmorra: 'Masmorra do Deserto',
      reservaPorClasse: 2,           // itens de guerreiro/arqueiro/mago guardados para a chave
      vereditosParaVender: ['detalhe-item__veredito--pior', 'detalhe-item__veredito--classe'],
      espolioACadaMin: 15,           // de quanto em quanto tempo vende espólios ao Tom
      colecaoACadaMin: 15,           // de quanto em quanto tempo doa à coleção do Tom
      bausNaoAbrir: [],              // cores de baú que ficam fechadas na mochila (madeira, verde, azul, roxo, dourado, vermelho, cristal, cosmico)
      espoliosProtegidos: ['Moeda de Escaravelho'], // nunca vende (usada na Chave do Deserto)
      masmorraACadaMin: 10,          // de quanto em quanto tempo tenta entrar na masmorra
      masmorraId: 'masmorra-ankra',  // Masmorra do Deserto
      masmorraDificuldade: 'normal', // normal | dificil | pesadelo
      chavesDeReserva: 0,            // não usa as últimas N chaves
      contratoACadaMin: 5,           // de quanto em quanto tempo cuida do contrato do Chefe do dia
      chefeDoDia: true,              // ⭐ contratos: sempre faz o Chefe do dia primeiro, mesmo sem marcar "fazer" nele
      chefePularOuro: false,         // 🥇 contratos: no rodízio dos marcados, pula o chefe que já tem o troféu de ouro (15 vitórias)
      conquistasACadaMin: 30,        // com "Atualizar sozinho" ligado, relê as Conquistas
      acompanharACadaMin: 15,       // com a janela do Acompanhamento aberta, relê a cada N minutos
      lutaMaxMin: 25,                // tempo máximo esperando uma masmorra/luta terminar
      horarioAtivo: false,           // só funciona entre horarioInicio e horarioFim
      horarioInicio: '08:00',
      horarioFim: '23:00',
      cacarSempre: false,            // volta a caçar se ficar 2 min parado na cidade (mesmo sem contrato)
      descerAposDerrota: true,       // derrota na masmorra: desce um nível de dificuldade
      pausaAposDerrotaMin: 120,      // derrota na masmorra: pula ela por N minutos (0 = não pula)
      notificar: false,              // notificações do sistema (chefe, derrota, erro, sessão)
      resgatarDiaria: false,         // pega a recompensa diária no Menu
      premioDiaria: 'perguntar',     // prêmio com escolha (a cada 30 dias): 'perguntar' só avisa; ou 'safira', 'ametista', 'diamante', 'ouro'
      missaoDeCaca: false,           // faz as tarefas do dia do tipo "Cace N min em X"
      cacarBestiario: false,         // sem contrato/tarefa, caça onde falta menos para um troféu do Bestiário
      encantoArea: false,            // 💎 encantos: troca a área do encanto para a área onde está caçando (custa ouro e marcas)
      encantoChefe: false,           // 💎 encantos: troca o chefe do encanto para o chefe do contrato ativo (custa ouro e marcas)
      cacarColecao: false,           // sem contrato/tarefa, caça onde falta menos para um troféu da Coleção de espólios
      areaManualMin: 120,            // você trocou de área na mão: o bot respeita por N min (contrato, tarefa do dia e Bestiário esperam); 0 = desliga
      areaFixa: '',                  // 📍 área de caça escolhida por você ('' = automática: a última onde você caçou)
      areaFixaMissoes: false,        // com área escolhida: tarefa do dia, Grupo e Bestiário podem tirar dela?
      areaPorNivel: false,           // 🔼 sem área escolhida: troca sozinho para a área recomendada para o nível do herói
      areaNivelFolga: 0,             // 🔼 só entra numa área quando o nível passar o mínimo dela por N níveis
      mochilaMinLivres: 10,          // com até N espaços livres, avisa e antecipa a venda
      anunciarMercado: false,        // anuncia no Mercado os equipamentos com + e ★ que seriam vendidos
      mercadoFator: 2,               // só anuncia se o Mercado pagar pelo menos N × o Comerciante
      mercadoVagasLivres: 2,         // vagas de oferta que o bot deixa livres para você
      mercadoBaixarHoras: 48,        // ofertas do bot paradas há N horas têm o preço baixado (0 = nunca)
      mercadoBaixarPct: 10,          // quanto baixa por vez (%)
      desmancharSobras: false,       // Ferreiro: sobras de nível 30+ viram fragmentos (em vez de ir ao Comerciante)
      equiparMelhor: false,          // equipa sozinho o que o jogo marca como "Melhor que o seu"
      equiparJoias: true,            // 💍 equipa sozinho anel, amuleto, brincos, talismã, bracelete e cinto: o de nível mais alto que der
      larguraJogo: 'celular',        // celular | larga | ampla | cheia — jogo mais largo no computador
      separarQuadros: true,          // com o jogo largo: quadros lado a lado
      janelasNaPagina: false,        // 🪟 nenhuma janela do bot abre separada (picture-in-picture): todas flutuam dentro da página
      semBotaoChatCaca: false,       // 💬 o Botão do chat na Caça (Ajustes do jogo) fica sempre desligado
      semAmigosCaca: false,          // 👥 os Amigos do grupo na Caça (Ajustes do jogo) ficam sempre desligados
      chatJogoFixo: true,            // com os quadros separados: o chat do jogo fica sempre aberto na coluna da esquerda
      mostrarBarra: true,            // mostra os ícones do bot (barra ou soltos)
      deixarBaus: false,             // 🗑️ sempre "Deixar para trás" os baús que não couberam na mochila (se perdem de vez)
      semTelaBaus: false,            // 🎁 a tela "Baús que ficaram para trás" não abre sozinha (o bot responde "Agora não")
      semTelaPasse: false,           // 🎟️ as telas que oferecem o passe (marco, medalha, passe acabando) não abrem sozinhas
      semTelaOfertas: false,         // 🛒 as outras telas de oferta (pacotes, Coroas, Premium, visuais, mascotes) não abrem sozinhas
      avisosOcultos: [],             // 🔔 avisos laterais do jogo que não aparecem (os tipos estão em NOMES_AVISOS)
      iconesOcultos: [],             // ícones que não aparecem: tom, conquistas, masmorras, chaves, chefes, acomp, chat, anciao, mercado, guarda, skins, area
      barraAtalhos: 'esquerda',      // esquerda | direita | topo | baixo | solto — ícones do bot juntos numa barra fixa
      pedirDoacao: true,             // ☕ de hora em hora: pedido de doação via Pix para o bot
      pedirAmizade: true,            // 🤝 uma vez por dia: convite para adicionar Skavazza (criador do bot) como amigo no jogo
      mostrarOnline: true,           // 👥 mostra no painel quantos jogadores estão online (consulta pública da Wiki do jogo, a cada 5 min)
      skinHeroi: 'original',         // original | id de uma skin de skins/skins.json — só muda na sua tela
      joiasVisuais: {},              // 💍 { anel: id, amuleto: id } que aparecem nos lugares da tela do Herói — só na sua tela
      conjuntosVisuais: [],          // 🎭 visuais salvos com nome: [{ nome, skin, joias }] — trocam tudo de uma vez, só na sua tela
      comprarPocoes: false,          // 🧪 compra poções de vida e de mana no Comerciante para manter a quantidade abaixo
      pocoesVida: 100,               // quantas poções de vida manter na mochila (0 = não compra)
      pocoesMana: 100,               // quantas poções de mana manter na mochila (0 = não compra)
      pocaoTipo: 'normal',           // normal | forte | grande (se ainda trancada para o nível, compra a de baixo)
      calcObjetivo: 'caca',          // 🧮 calculadora do Ancião: objetivo escolhido por último
      calcPesos: {},                 // 🧮 pesos mudados na calculadora, por objetivo|classe|faixa
      calcUsarCaca: true,            // 🧮 calculadora: ajusta os pesos pelo que a caça mostra (falta de mana, dano recebido…)
      recompensasSeguir: [],         // 🎁 recompensas do Tom que você segue: os itens que elas ainda pedem não são vendidos nem doados
      pocoesAntesDaLuta: true,       // 🧪 antes de masmorra, chefe de contrato ou Devorador: completa as poções de vida e de mana
      elixirCacador: false,          // 🧴 caçando sem Elixir do Caçador ligado: liga um dos frascos guardados na conta (nunca compra)
      elixirReserva: 0,              // 🧴 quantos Elixires do Caçador deixar guardados sem usar
      elixirDuracao: 'menor',        // 🧴 menor | maior: qual frasco usar primeiro
      elixirFolgaNivel: 0,           // 🧴 só liga o elixir em área do nível do herói: aceita até N níveis acima do fim da faixa da área
      passeBatalha: true,            // 🎁 abre os baús do passe de batalha da temporada e pega os prêmios grátis, pela API (nunca compra passe nem fichas)
      pararHpPct: 20,                // ❤️ para a caça quando a vida chegar a esta % (0 = desliga)
      voltarHpPct: 90,               // ❤️ volta a caçar quando a vida se recuperar até esta %
      missaoGrupo: false,            // 👥 missões do Grupo: entrega o que tem, recebe prêmios e caça na área delas
      grupoACadaMin: 30,             // de quanto em quanto tempo olha o Grupo
      chefeMundo: false,             // 🌍 acompanha o Chefe do Mundo (sala/preparação) e avisa antes da trava
      devoradorAtacar: false,        // 🌍 Devorador de Mundos: faz o ataque do dia e pega o prêmio
      vigiarOutroBot: true,          // 🤖 pausa se outro bot (outra aba/navegador) estiver mexendo no mesmo personagem
      retomarOutraSessaoMin: 15,     // 🔁 herói aberto em outra aba/aparelho: volta a jogar aqui depois de N min (0 = nunca)
      forjarSobras: false,           // Ferreiro: junta 8 sobras do mesmo nível em 1 item do nível seguinte
    };

    // imagens do próprio jogo
    const IMG_TOM = location.origin + '/assets/cidade/tom.webp';
    const IMG_CALIBIA = location.origin + '/assets/ui/favicon.png';

    // ---------- util ----------
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const $ = (sel, raiz = document) => raiz.querySelector(sel);
    const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];
    const g = (guia) => $(`[data-guia="${guia}"]`);
    const gv = (guia) => [...document.querySelectorAll(`[data-guia="${guia}"]`)].find((e) => e.offsetParent !== null) || g(guia); // a cópia visível
    const visivel = (e) => !!e && e.offsetParent !== null;
    const clicavel = (e) => visivel(e) && !e.disabled;
    const numero = (txt) => parseInt(String(txt).replace(/\D/g, ''), 10) || 0;
    const abaAtual = () => $('[aria-current="page"][data-guia]')?.getAttribute('data-guia') || null;
    // pode haver mais de uma .tela__conteudo visível (tela larga): prefere a tela interna
    // (Tom, Chave, Comerciante… têm o botão "voltar"); senão, a primeira visível
    const telaAtual = () => {
      const telas = $$('.tela__conteudo').filter(visivel);
      return telas.find((t) => $$('.botao-voltar', t).some(visivel)) || telas[0] || null;
    };
    const textoTela = () => telaAtual()?.innerText || '';
    async function esperar(fn, ms = 3000) {
      const fim = Date.now() + ms;
      while (Date.now() < fim) { const r = fn(); if (r) return r; await sleep(100); }
      return null;
    }

    // ---------- estado salvo ----------
    // cada personagem tem as suas configurações e o seu estado (chave do navegador: botCalibia.v1:<nome>)
    const NOME_HEROI = ((document.querySelector('.cabecalho__info')?.innerText || '').trim().split(/\s+/)[0] || '').replace(/[^\wÀ-ÿ-]/g, '');
    const CHAVE_ANTIGA = 'botCalibia.v1';
    const CHAVE = NOME_HEROI ? `${CHAVE_ANTIGA}:${NOME_HEROI}` : CHAVE_ANTIGA;
    // o que é de cada herói não passa de um para outro na primeira vez (área, contrato, chaves, masmorras…)
    const ESTADO_DO_HEROI = ['areaCaca', 'missaoGrupo', 'chefeMundo', 'escolhaManual', 'contrato', 'retomarCaca', 'chefesConhecidos', 'ultimoChefe', 'chefesDesistidos', 'masmorrasConhecidas', 'dungeonsConhecidas', 'ultimaMasmorra', 'missaoCaca', 'acompanhamento', 'derrotasDung', 'conquistas', 'bestiario', 'colecaoTrofeus', 'eventos', 'revisouPrecos', 'colecaoVista', 'areaDoBot'];
    const salvo = (() => {
      try {
        let s = JSON.parse(localStorage.getItem(CHAVE));
        if (!s && CHAVE !== CHAVE_ANTIGA) { const velho = JSON.parse(localStorage.getItem(CHAVE_ANTIGA)) || {}; s = Object.fromEntries(Object.entries(velho).filter(([k]) => !ESTADO_DO_HEROI.includes(k))); }
        s = s || {};
        const antigo = JSON.parse(localStorage.getItem('botBaus.v1')) || {};
        if (s.baus == null && antigo.total) s.baus = antigo.total;
        return s;
      } catch { return {}; }
    })();
    // configurações feitas no painel (⚙️) por cima do CONFIG padrão
    const CONFIG_PADRAO = JSON.parse(JSON.stringify(CONFIG));
    // baús do jogo, pela cor (o id é bau-<cor>-<área>); o nome entre parênteses é o que o jogo mostra em "O que cai aqui"
    const CORES_BAU = [['madeira', 'Baú de Madeira (Espólios)'], ['verde', 'Baú Verde (Itens)'], ['dourado', 'Baú Dourado (Gema)'], ['azul', 'Baú Azul (Lendário)'], ['roxo', 'Baú Roxo'], ['vermelho', 'Baú Vermelho'], ['cristal', 'Baú de Cristal'], ['cosmico', 'Baú Cósmico']];
    const corDoBau = (id) => (String(id).match(/^bau-(madeira|verde|azul|roxo|dourado|vermelho|cristal|cosmico)(-|$)/) || [])[1] || null;
    const bauPermitido = (id) => { const c = corDoBau(id); return !c || !(CONFIG.bausNaoAbrir || []).includes(c); };
    const escolheBaus = () => (CONFIG.bausNaoAbrir || []).length > 0;
    const configSalva = Object.fromEntries(Object.entries(salvo.config || {}).filter(([k]) => k in CONFIG));
    // v1.76: o bot passou a começar só com os baús. Quem já usava continua com o que tinha.
    const PADROES_V = 2;
    if (salvo.ligados && (salvo.padroes || 1) < PADROES_V) {
      for (const k of ['resgatarDiaria', 'missaoDeCaca', 'equiparMelhor', 'comprarPocoes', 'missaoGrupo', 'chefeMundo', 'devoradorAtacar']) if (!(k in configSalva)) configSalva[k] = true;
    }
    Object.assign(CONFIG, configSalva);
    // grava uma configuração mudada fora do painel (janelas do bot): só o que difere do padrão
    const guardarCfg = (k) => { if (JSON.stringify(CONFIG[k]) === JSON.stringify(CONFIG_PADRAO[k])) delete configSalva[k]; else configSalva[k] = CONFIG[k]; persistir(); };
    const stats = {
      baus: salvo.baus || 0, bausSessao: 0,
      vendidos: salvo.vendidos || 0, ouro: salvo.ouro || 0,
      chaves: salvo.chaves || 0, chavesNaMochila: null, progresso: '—',
      espolios: salvo.espolios || 0, marcas: salvo.marcas || 0, doados: salvo.doados || 0,
      masmorras: salvo.masmorras || 0, vitorias: salvo.vitorias || 0, derrotas: salvo.derrotas || 0,
      chefes: salvo.chefes || 0, chavesMasmorra: null, contratoTxt: '—',
      marcasTom: null, espoliosTom: null,
      pos: salvo.pos || null,
      posTom: salvo.posTom || null,
      posChefes: salvo.posChefes || null,
      posChaves: salvo.posChaves || null,
      posMasmorras: salvo.posMasmorras || null,
      conquistas: salvo.conquistas || null,
      anunciados: salvo.anunciados || 0,
      oficina: salvo.oficina || 0,
      posAcomp: salvo.posAcomp || null,
      posChat: salvo.posChat || null,
      posSkins: salvo.posSkins || null,
      posArea: salvo.posArea || null,
      posJanelas: salvo.posJanelas || {}, posBatalhas: salvo.posBatalhas || null,
      equipados: salvo.equipados || 0,
      guardados: salvo.guardados || 0, // 👘 cópias entregues nas coleções do guarda-roupa
      bestiario: salvo.bestiario || null,
      colecaoTrofeus: salvo.colecaoTrofeus || null, // troféus da Coleção de espólios: { itens: [{ nome, area, id, tier, tem, meta, naMochila }], quando, tela }
      posConq: salvo.posConq || null,
    };
    // área onde você caça normalmente (o bot volta pra ela depois de masmorra/contrato)
    let areaCaca = salvo.areaCaca || null;
    let areaDoBot = salvo.areaDoBot || null; // área para onde o bot levou o herói por um motivo (contrato, tarefa, Bestiário, Coleção…): não vira a sua área de caça
    // contrato em andamento: { chefe, area, abatesOk, espolios: [nomes que ainda faltam] }
    let contrato = salvo.contrato || null;
    // o bot tirou você da caça (masmorra/luta) e precisa religar
    let retomarCaca = !!salvo.retomarCaca;
    // raridades de espólio que podem ser vendidas (escolhidas no painel)
    const raridades = Object.assign({ comum: true, incomum: false, raro: false }, salvo.raridades);
    // vender também os itens que a Chave do Deserto pede (desliga a reserva)
    let venderChave = !!salvo.venderChave;
    // equipamentos com + (aprimorado) ou ★ (grau) só são vendidos se marcado no painel
    const venderQualidade = Object.assign({ mais: false, grau: false, classe: false }, salvo.venderQualidade);
    // 👘 coleções do guarda-roupa marcadas na janela: as cópias que iriam ao Comerciante vão para a coleção da conta
    let colecoesAuto = salvo.colecoesAuto || [];
    // dificuldade da masmorra escolhida no painel (sobe sozinho se o jogo disser "Domínio completo")
    let masmorraModo = salvo.masmorraModo || CONFIG.masmorraDificuldade;
    // chefes do Tom marcados no painel (além do Chefe do dia) e o último feito (rodízio)
    let chefesMarcados = salvo.chefesMarcados || [];
    let chefesConhecidos = salvo.chefesConhecidos || [];
    let ultimoChefe = salvo.ultimoChefe || null;
    let chefesDesistidos = salvo.chefesDesistidos || {}; // { nome: até quando } — você desistiu: o bot não aceita de novo até virar o dia do jogo
    const desistiuDe = (nome) => (chefesDesistidos[nome] || 0) > Date.now();
    // masmorras cujas chaves o bot faz (marcadas na janela das Chaves) e o que a lista do Tom mostra
    let masmorrasChave = salvo.masmorrasChave || [CONFIG.masmorra];
    let masmorrasConhecidas = salvo.masmorrasConhecidas || [];
    // masmorras em que o bot entra (rodízio), a dificuldade de cada uma e o que o Mapa mostra
    let masmorrasEntrar = salvo.masmorrasEntrar || [CONFIG.masmorraId];
    const masmorraModos = salvo.masmorraModos || {};
    let dungeonsConhecidas = salvo.dungeonsConhecidas || [];
    let ultimaMasmorra = salvo.ultimaMasmorra || null;
    // o que estava ligado da última vez (para o Tampermonkey religar igual)
    const ligados = Object.assign({ baus: true, chave: false, venda: false, espolios: false, masmorra: false, contrato: false, colecao: false }, salvo.ligados);
    let pausado = !!salvo.pausado;
    const derrotasDung = salvo.derrotasDung || {}; // masmorra: { ate, modo } depois de uma derrota
    const historico = salvo.historico || {};       // estatísticas por dia
    let naCidadeDesde = 0;
    let missaoCaca = salvo.missaoCaca || null; // tarefa do dia "Cace N min em X": { area, feito, meta, quando }
    let escolhaManual = salvo.escolhaManual || null; // { area, ate }: você trocou de área na mão
    let ultimoLugarVisto = '', fimTarefaBot = 0;
    // 📡 trocas de área pedidas por esta aba (o jogo, com o seu clique, ou o bot): caca/sair e caca/iniciar.
    // A área mudou sem pedido daqui = outro navegador/aparelho na mesma conta (outro bot aberto?): não é escolha sua.
    let trocaDaqui = 0, trocaDeFora = 0, avisouFora = 0;
    const fetchDoJogo = window.fetch;
    const fetchVigia = function (u) { try { if (/\/caca\/(sair|iniciar)(\?|$)/.test(String(u?.url || u))) trocaDaqui = Date.now(); } catch {} return fetchDoJogo.apply(this, arguments); };
    window.fetch = fetchVigia;
    const PAUSA_TROCA_FORA = 10 * 60000;
    let chatFixo = !!salvo.chatFixo; // 📌 janela do chat presa na página
    let missaoGrupo = salvo.missaoGrupo || null; // 👥 { missoes, area, nome, feito, meta, quando }
    let areasMapa = salvo.areasMapa || []; // 📍 áreas de caça abertas do mapa (para escolher em ⚙️)
    let chefeMundo = salvo.chefeMundo || null;   // 🌍 { chefe, sala, naSala, postura, atacouDia, quando }
    let ultimoCliqueVoce = Date.now();            // último clique/tecla seu na página
    let presenteAte = 0, presenteDesde = 0;       // 🎁 você está escolhendo um presente na Loja: o bot não troca de tela
    let acompanhamento = salvo.acompanhamento || null; // "Acompanhando" da caça: { itens: [{ nome, sub, img, tem, total, noCanto }], quando }
    let ofertasBot = salvo.ofertasBot || [];   // ofertas que o bot anunciou: { nome, preco, quando }
    const eventos = salvo.eventos || {};        // eventos do Menu: { nome: { aberto, info, quando } }
    let revisouPrecos = salvo.revisouPrecos || 0;
    let colecaoVista = salvo.colecaoVista || null; // 📡 o que a Coleção aceitou na última visita: { aceitos: {id: qtd que ficou na mochila}, fora: [ids], quando }
    let apagando = false; // 🧹 apagar tudo: nada mais é gravado até a página recarregar
    const persistir = () => {
      if (apagando) return;
      try {
        localStorage.setItem(CHAVE, JSON.stringify({
          baus: stats.baus, vendidos: stats.vendidos, ouro: stats.ouro, chaves: stats.chaves,
          espolios: stats.espolios, marcas: stats.marcas, doados: stats.doados, pos: stats.pos, raridades, ligados,
          masmorras: stats.masmorras, vitorias: stats.vitorias, derrotas: stats.derrotas, chefes: stats.chefes,
          areaCaca, contrato, retomarCaca, venderChave, venderQualidade, colecoesAuto, masmorraModo, chefesMarcados, chefesConhecidos, ultimoChefe, chefesDesistidos, posTom: stats.posTom, posChefes: stats.posChefes, posChaves: stats.posChaves, posMasmorras: stats.posMasmorras, masmorrasChave, masmorrasConhecidas, masmorrasEntrar, masmorraModos, dungeonsConhecidas, ultimaMasmorra, conquistas: stats.conquistas, bestiario: stats.bestiario, colecaoTrofeus: stats.colecaoTrofeus, posConq: stats.posConq, config: configSalva, padroes: PADROES_V, pausado, derrotasDung, historico, missaoCaca, anunciados: stats.anunciados, oficina: stats.oficina, ofertasBot, eventos, revisouPrecos, areaDoBot, acompanhamento, posAcomp: stats.posAcomp, posChat: stats.posChat, posSkins: stats.posSkins, posArea: stats.posArea, posJanelas: stats.posJanelas, posBatalhas: stats.posBatalhas, batalhas, chatFixo, escolhaManual, missaoGrupo, chefeMundo, areasMapa, equipados: stats.equipados, guardados: stats.guardados, colecaoVista, passes, areasDosEspolios, areasDeChave: areasDeChave ? [...areasDeChave] : (salvo.areasDeChave || []),
        }));
      } catch {}
    };

    // ---------- painel ----------
    const painel = document.createElement('div');
    painel.id = 'bot-calibia-painel';
    painel.innerHTML = `
      <style>
        #bot-calibia-painel{position:fixed;z-index:2147483647;width:300px;font:13px/1.35 system-ui,sans-serif;
          color:#f3e9d2;background:#2a2118ee;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;user-select:none}
        #bot-calibia-painel .bc-topo{display:flex;align-items:center;gap:6px;padding:6px 10px;cursor:move;
          background:#3a2c1a;border-radius:8px 8px 0 0;font-weight:700}
        #bot-calibia-painel .bc-topo span{flex:1}
        #bot-calibia-painel .bc-min{cursor:pointer;background:none;border:0;color:inherit;font-size:16px;padding:0 2px}
        #bot-calibia-painel .bc-corpo{padding:8px 10px 10px;max-height:80vh;overflow:auto}
        #bot-calibia-painel.bc-minimizado .bc-corpo{display:none}
        #bot-calibia-painel h4{margin:6px 0 4px;font-size:12px;color:#c9b48a;text-transform:uppercase;letter-spacing:.04em}
        #bot-calibia-painel .bc-toggle{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        #bot-calibia-painel .bc-toggle.on{background:#2f7a3a}
        #bot-calibia-painel .bc-linha{display:flex;justify-content:space-between;margin-top:4px}
        #bot-calibia-painel .bc-linha b{color:#ffd36b}
        #bot-calibia-painel .bc-sep{border-top:1px solid #8a6a2f66;margin:8px 0 2px}
        #bot-calibia-painel .bc-acoes{display:flex;justify-content:space-between;margin-top:6px}
        #bot-calibia-painel .bc-link{background:none;border:0;color:#c9b48a;font-size:11px;cursor:pointer;text-decoration:underline;padding:0}
        #bot-calibia-painel .bc-status{margin-top:8px;font-size:11px;opacity:.85;min-height:15px}
        #bot-calibia-painel .bc-raridades{display:flex;gap:8px;margin-top:6px;font-size:12px}
        #bot-calibia-painel .bc-raridades label{display:flex;align-items:center;gap:3px;cursor:pointer}
        #bot-calibia-painel .bc-raridades input{accent-color:#c9a04a;margin:0}
        #bot-calibia-painel .bc-baus{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px}
        #bot-calibia-painel .bc-baus label{display:flex;flex-direction:column;align-items:center;gap:1px;cursor:pointer;font-size:10px;text-align:center;padding:3px 1px;border-radius:6px;border:1px solid #8a6a2f55;background:#1a140e}
        #bot-calibia-painel .bc-baus label.off{opacity:.4;filter:grayscale(.7)}
        #bot-calibia-painel .bc-baus img{width:30px;height:24px;object-fit:contain;image-rendering:pixelated}
        #bot-calibia-painel .bc-baus input{accent-color:#c9a04a;margin:0;width:11px;height:11px}
        #bot-calibia-painel .bc-mod{display:flex;align-items:center;gap:6px;margin-top:5px;font-size:12px}
        #bot-calibia-painel .bc-sw{flex:none;width:30px;padding:2px 0;border:0;border-radius:9px;font:700 9px system-ui,sans-serif;color:#fff;background:#7a2b2b;cursor:pointer}
        #bot-calibia-painel .bc-sw.on{background:#2f7a3a}
        #bot-calibia-painel .bc-mn{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}
        #bot-calibia-painel .bc-mn small{font-size:10px;opacity:.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        #bot-calibia-painel .bc-mod b{color:#ffd36b;font-size:11px;white-space:nowrap}
        #bot-calibia-painel .bc-ab{flex:none;background:#3a2c1a;border:1px solid #8a6a2f;border-radius:5px;color:#ffd36b;font-size:12px;padding:0 5px;cursor:pointer}
        #bot-calibia-painel .bc-dica{font-size:11px;opacity:.7}
        #bot-calibia-painel select{background:#3a2c1a;color:inherit;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px}
        #bot-calibia-painel .bc-cfg{cursor:pointer;background:none;border:0;color:inherit;font-size:15px;padding:0 2px}
        #bot-calibia-painel .bc-ico{cursor:pointer;background:none;border:0;color:inherit;font-size:14px;padding:0 2px}
        #bot-calibia-painel.bc-pausado .bc-topo{background:#5a2a1a}
        #bot-calibia-painel .bc-aviso{margin-bottom:6px;padding:4px 6px;border-radius:6px;background:#5a2a1a;color:#ffd36b;font-size:11px;font-weight:700;text-align:center}
        #bot-calibia-painel .bc-cf input[type=time]{background:#2a2118;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:0 2px}
        #bot-calibia-painel .bc-cf input[type=checkbox]{accent-color:#c9a04a;margin:0}
        #bot-calibia-painel .bc-cf select{background:#2a2118;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px}
        #bot-calibia-painel .bc-config{display:none;margin-top:4px;padding:6px 8px;border:1px solid #8a6a2f88;border-radius:8px;background:#3a2c1a66}
        #bot-calibia-painel.bc-com-config .bc-config{display:block}
        #bot-calibia-painel .bc-config h5{margin:8px 0 2px;font-size:11px;color:#c9b48a;text-transform:uppercase;letter-spacing:.04em}
        #bot-calibia-painel .bc-config h5:first-child{margin-top:0} @media (max-width:600px){[id^="bot-calibia-janela"]{left:4px!important;width:calc(100vw - 8px)!important;max-width:none!important}}
        #bot-calibia-painel .bc-cf{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        #bot-calibia-painel .bc-cf input[type=number]{width:58px;background:#2a2118;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:1px 4px;text-align:right}
        #bot-calibia-painel .bc-cf input[type=text]{flex:1;min-width:0;background:#2a2118;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:1px 4px}
        #bot-calibia-painel .bc-cf small{opacity:.6;font-size:10px}
        #bot-calibia-painel .bc-vd{margin-top:6px;display:flex;flex-direction:column;gap:6px}
        #bot-calibia-painel .bc-vd-num{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:5px}
        #bot-calibia-painel .bc-vd-num div,#bot-calibia-painel .bc-vd-mo{background:#1a140e;border:1px solid #8a6a2f55;border-radius:7px}
        #bot-calibia-painel .bc-vd-num div{display:flex;flex-direction:column;align-items:center;padding:5px 3px;min-width:0}
        #bot-calibia-painel .bc-vd-num b{color:#ffd36b;font-size:15px;line-height:1.25;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-variant-numeric:tabular-nums}
        #bot-calibia-painel .bc-vd-num small{font-size:10px;color:#c9b48a;display:flex;align-items:center;gap:3px;white-space:nowrap}
        #bot-calibia-painel .bc-vd-num img{width:12px;height:12px;object-fit:contain;image-rendering:pixelated}
        #bot-calibia-painel .bc-vd-mo{display:grid;grid-template-columns:26px 1fr;gap:3px 8px;align-items:center;padding:6px 8px;font-size:12px}
        #bot-calibia-painel .bc-vd-mo img{width:26px;height:26px;object-fit:contain;image-rendering:pixelated}
        #bot-calibia-painel .bc-vd-mo span{display:flex;justify-content:space-between}
        #bot-calibia-painel .bc-vd-mo b{color:#ffd36b}
        #bot-calibia-painel .bc-vd-bar{height:6px;margin-top:3px;border-radius:3px;background:#3a2c1a;overflow:hidden}
        #bot-calibia-painel .bc-vd-bar i{display:block;height:100%;width:0;border-radius:3px;background:#5fae5f}
        #bot-calibia-painel .bc-vd-bar i.meio{background:#d9a53a}
        #bot-calibia-painel .bc-vd-bar i.cheia{background:#d4523a}
        #bot-calibia-painel .bc-vd-tras{grid-column:1/-1;margin-top:2px;padding:3px 6px;border-radius:5px;background:#5a2a1a;color:#ffb347;font-size:11px;font-weight:700;text-align:center}
        #bot-calibia-painel .bc-vd-op{display:grid;grid-template-columns:1fr 1fr;gap:5px}
        #bot-calibia-painel .bc-vd-op label{display:flex;align-items:center;gap:6px;padding:5px 7px;border:1px solid #8a6a2f55;border-radius:7px;background:#1a140e;font-size:12px;cursor:pointer;opacity:.7}
        #bot-calibia-painel .bc-vd-op label:hover{border-color:#8a6a2f;opacity:1}
        #bot-calibia-painel .bc-vd-op label:has(input:checked){opacity:1;border-color:#c9a04a;background:#3a2c1a;color:#ffd36b}
        #bot-calibia-painel .bc-vd-op input{accent-color:#c9a04a;margin:0;flex:none}
        #bot-calibia-painel .bc-vd-ja{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;padding:5px;border:1px solid #8a6a2f;border-radius:6px;background:#3a2c1a;color:#ffd36b;font:inherit;font-weight:700;cursor:pointer}
        #bot-calibia-painel .bc-vd-ja:hover{border-color:#ffd36b}
        #bot-calibia-painel .bc-vd-num.dois{grid-template-columns:1fr 1fr}
        #bot-calibia-painel .bc-vd-op.tres{grid-template-columns:repeat(3,1fr)}
        #bot-calibia-painel .bc-vd-op.tres label{justify-content:center;padding:5px 3px;gap:5px}
        #bot-calibia-painel .bc-vd-ja img{width:20px;height:20px;object-fit:contain;image-rendering:pixelated}
      </style>
      <div class="bc-topo"><img src="${IMG_CALIBIA}" alt="" style="width:22px;height:22px;image-rendering:pixelated"><span>Bot Calibia${NOME_HEROI ? ` <small style="font-weight:400;opacity:.75">· ${NOME_HEROI}</small>` : ''}</span><button class="bc-ico bc-pausa" title="Pausar todas as tarefas">⏸️</button><button class="bc-ico bc-info" title="Informações (área, ouro, coroas, online…)">ℹ️</button><button class="bc-ico bc-log" title="Histórico: as últimas 50 mensagens do bot">📜</button><button class="bc-ico bc-est" title="Estatísticas">📊</button><button class="bc-cfg" title="Configurações">⚙️</button><button class="bc-min" title="Minimizar">–</button></div>
      <div class="bc-corpo"><div class="bc-aviso" style="display:none"></div>
        <h4>🎁 Baús</h4>
        <button class="bc-toggle" data-t="baus">DESLIGADO</button>
        <div class="bc-linha"><span>Nesta sessão</span><b data-v="bausSessao">0</b></div>
        <div class="bc-linha"><span>Total</span><b data-v="baus">0</b></div>
        <div class="bc-dica" style="margin-top:6px">Quais baús abrir (os desmarcados ficam na mochila):</div>
        <div class="bc-baus">${CORES_BAU.map(([c, n]) => `<label title="${n}"><img src="${location.origin}/assets/baus/${c}-fechado.webp" alt="" onerror="this.style.visibility='hidden'"><span><input type="checkbox" data-bau="${c}"> ${n.replace(/^Baú (de )?/, '')}</span></label>`).join('')}</div>

        <div class="bc-sep"></div>
        <h4>🧩 Módulos</h4>
        <div class="bc-dica">Cada um tem a sua janela com os detalhes e as escolhas (⧉ ou o ícone redondo).</div>
        <div class="bc-mod"><button class="bc-sw" data-sw="chave" title="Ligar/desligar"></button><span class="bc-mn">🗝️ Chaves<small data-ms="chave"></small></span><b data-mv="chave">—</b><button class="bc-ab" data-ab="chave" title="Abrir a janela das Chaves">⧉</button></div>
        <div class="bc-mod"><button class="bc-sw" data-sw="masmorra" title="Ligar/desligar"></button><span class="bc-mn">⚔️ Masmorras<small data-ms="masmorra"></small></span><b data-mv="masmorra">—</b><button class="bc-ab" data-ab="masmorra" title="Abrir a janela das Masmorras">⧉</button></div>
        <div class="bc-mod"><button class="bc-sw" data-sw="contrato" title="Ligar/desligar"></button><span class="bc-mn">👹 Contratos<small data-ms="contrato"></small></span><b data-mv="contrato">—</b><button class="bc-ab" data-ab="contrato" title="Abrir a janela dos Contratos">⧉</button></div>
        <div class="bc-mod"><button class="bc-sw" data-sw="conquistas" title="Atualizar sozinho a cada 30 min"></button><span class="bc-mn">🏅 Conquistas<small data-ms="conquistas"></small></span><b data-mv="conquistas">—</b><button class="bc-ab" data-ab="conquistas" title="Abrir a janela das Conquistas">⧉</button></div>
        <div class="bc-info-bloco"><div class="bc-linha"><span>💰 Ouro</span><b data-v2="ouroHeroi">—</b></div><div class="bc-linha"><span>👑 Coroas da conta</span><b data-v2="coroas">—</b></div><div class="bc-linha"><span>⭐ VIP</span><b data-v2="vip">—</b></div><div class="bc-linha"><span>📍 Área de caça</span><b data-v="areaCaca">—</b></div><div class="bc-linha"><span>🎯 Caçando agora para</span><b data-v2="motivo">—</b></div><div class="bc-linha"><span>💎 Encanto</span><b data-v2="encanto">—</b></div><div class="bc-linha" data-v2="evento-linha" style="display:none"><span>🎉 Evento</span><b data-v2="evento">—</b></div><div class="bc-linha" data-v2="mundo-linha" style="display:none"><span>🌍 Chefe do Mundo</span><b data-v2="mundo">—</b></div><div class="bc-linha" data-v2="online-linha"><span>👥 Online agora</span><b data-v2="online">—</b></div><div class="bc-dica" data-v2="infoQuando" style="margin-top:8px"></div></div>

        <div class="bc-sep"></div>
        <h4>💰 Venda de equipamentos</h4>
        <button class="bc-toggle" data-t="venda">DESLIGADO</button>
        <div class="bc-vd">
          <div class="bc-vd-num"><div><b data-v="vendidos">0</b><small>vendidos</small></div><div><b data-v="ouro">0</b><small><img src="${location.origin}/assets/ui/ouro.png?v=2" alt="" onerror="this.remove()">ouro recebido</small></div><div><b data-v="proxVenda">—</b><small>próxima venda</small></div></div>
          <div class="bc-vd-mo"><img src="${location.origin}/assets/ui/aba-mochila.webp" alt="" onerror="this.style.visibility='hidden'"><div><span>Espaços na mochila<b data-v2="mochila">—</b></span><div class="bc-vd-bar"><i data-v2="mochilaBarra"></i></div></div><div class="bc-vd-tras" data-v2="mochilaTras" style="display:none" title="A mochila estava cheia e baús ficaram para trás. Abra a Mochila do jogo para ver a oferta de recuperar (com Coroas)."></div></div>
          <div class="bc-dica">Vender também:</div>
          <div class="bc-vd-op"><label title="Vende também os itens de guerreiro/arqueiro/mago que o Tom pede na Chave do Deserto"><input type="checkbox" data-o="venderChave">Itens da Chave</label><label title="Vende também os itens da sua classe que o jogo não marca como piores (ex.: iguais ao que você usa). Nunca vende os marcados como Melhor."><input type="checkbox" data-q="classe">Da minha classe</label><label title="itens aprimorados (+1, +2…)"><input type="checkbox" data-q="mais">Itens com +</label><label title="itens com grau (★)"><input type="checkbox" data-q="grau">Itens com ★</label></div>
          <button class="bc-vd-ja" data-a="vender"><img src="${location.origin}/assets/ui/vender.webp" alt="" onerror="this.remove()">Vender agora</button>
        </div>

        <div class="bc-sep"></div>
        <h4>🦴 Espólios pro Tom</h4>
        <button class="bc-toggle" data-t="espolios">DESLIGADO</button>
        <div class="bc-vd">
          <div class="bc-vd-num"><div><b data-v="espolios">0</b><small>vendidos</small></div><div><b data-v="marcas">0</b><small><img src="${location.origin}/assets/ui/marca.webp" alt="" onerror="this.remove()">marcas recebidas</small></div><div><b data-v="proxEspolios">—</b><small>próxima venda</small></div></div>
          <div class="bc-dica">Quais espólios vender:</div>
          <div class="bc-vd-op tres"><label><input type="checkbox" data-r="comum">Comum</label><label><input type="checkbox" data-r="incomum">Incomum</label><label><input type="checkbox" data-r="raro">Raro</label></div>
          <button class="bc-vd-ja" data-a="espolios"><img src="${location.origin}/assets/itens/pele-de-lobo.webp" alt="" onerror="this.remove()">Vender agora</button>
        </div>

        <div class="bc-sep"></div>
        <h4>🏆 Coleção do Tom</h4>
        <button class="bc-toggle" data-t="colecao">DESLIGADO</button>
        <div class="bc-vd">
          <div class="bc-vd-num dois"><div><b data-v="doados">0</b><small>espólios doados</small></div><div><b data-v="proxColecao">—</b><small>próxima doação</small></div></div>
          <div class="bc-dica">Doa antes de vender espólios, para a venda não levar o que falta na coleção.</div>
          <button class="bc-vd-ja" data-a="colecao"><img src="${location.origin}/assets/itens/trofeu-de-demonio.webp" alt="" onerror="this.remove()">Doar agora</button>
        </div>
        <div class="bc-acoes" style="justify-content:center;margin-top:10px"><button class="bc-link" data-a="zerar" title="Zera os contadores de todo o bot: baús, vendas, espólios, doações, chaves, masmorras e chefes">zerar todos os contadores</button></div>

        <div class="bc-config">
          <h5>🖥️ Tela do jogo</h5>
          <div class="bc-cf"><span title="Troca o desenho do seu herói por uma skin. Só muda na sua tela; os outros jogadores continuam vendo o herói normal. Padrão: original do jogo.">🧙 Skin do herói</span><button type="button" class="bc-abrir-skins" style="cursor:pointer">Escolher…</button></div><div class="bc-cf"><span title="De hora em hora aparece um pedido de doação (Pix) para apoiar o desenvolvimento do bot.">☕ Pedido de doação (a cada 1 h)</span><input type="checkbox" data-cfg="pedirDoacao"></div><div class="bc-cf"><span title="Uma vez por dia, enquanto o Skavazza (criador do bot) não estiver na sua lista de amigos do jogo, aparece um convite para adicioná-lo. Amigos podem trocar presentes no jogo.">🤝 Convite para adicionar Skavazza</span><input type="checkbox" data-cfg="pedirAmizade"></div><div class="bc-cf"><span title="Mostra no painel quantos jogadores estão online agora, quantos estão perto do seu nível (±5) e a sua posição em nível entre os online. Usa a mesma consulta pública da página «online» da Wiki do jogo, a cada 5 minutos.">👥 Mostrar jogadores online</span><input type="checkbox" data-cfg="mostrarOnline"></div><div class="bc-cf"><span title="Junta os ícones do bot (Tom, Conquistas, Masmorras, Chaves, Chefes, Acompanhamento, Chat, Ancião, Mercado) numa barra fixa na beirada da tela. Solto: cada ícone onde você arrastar.">Barra dos ícones</span><select data-cfg="barraAtalhos"><option value="esquerda">Esquerda</option><option value="direita">Direita</option><option value="topo">Em cima</option><option value="baixo">Embaixo</option><option value="solto">Solto (arrastar)</option></select></div><div class="bc-cf"><span title="Desligado: nenhum ícone do bot aparece na tela (o painel continua). Os ícones abrem as janelas do Tom, Conquistas, Masmorras, Chaves etc.">Mostrar a barra de ícones</span><input type="checkbox" data-cfg="mostrarBarra"></div><div class="bc-cf" style="flex-wrap:wrap"><span title="Desmarque os ícones que você não quer ver na barra.">Ícones na barra</span><div class="bc-icones-lista" style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;width:100%"></div><input type="hidden" data-cfg="iconesOcultos" data-lista="1"></div><div class="bc-cf"><span title="Celular: como o jogo vem. As outras deixam o jogo mais largo no computador, com o mesmo tamanho de letra: a cena fica mais larga e listas e mochila mostram mais coisas por linha.">Largura do jogo</span><select data-cfg="larguraJogo"><option value="celular">Celular (original)</option><option value="larga">Larga</option><option value="ampla">Ampla</option><option value="cheia">Tela cheia</option></select></div>
          <div class="bc-cf"><span title="Com o jogo mais largo: personagem, lugar e menu numa coluna à esquerda e os quadros de cada tela lado a lado">Separar os quadros</span><input type="checkbox" data-cfg="separarQuadros"></div><div class="bc-cf"><span title="Desmarcado, uma janela por vez (Tom, Chefes, Chaves, Conquistas…) abre separada do navegador, por cima de tudo (picture-in-picture). Marcado, todas abrem dentro da página do jogo.">🪟 Janelas sempre dentro da página</span><input type="checkbox" data-cfg="janelasNaPagina"></div><div class="bc-cf"><span title="O Botão do chat na Caça (no canto de baixo da cena) começa sempre desligado, mesmo que o jogo volte a ligar. Muda o mesmo ajuste dos Ajustes do jogo, só neste navegador.">💬 Botão do chat na Caça sempre desligado</span><input type="checkbox" data-cfg="semBotaoChatCaca"></div><div class="bc-cf"><span title="O jogo abre essa tela quando a mochila enche e ficam baús para trás. Ligado, ela não aparece mais sozinha: o bot responde «Agora não» na hora (não gasta Coroas e não descarta nada). Os baús continuam esperando pelo prazo do jogo, e a tela ainda abre se você tocar no ícone do baú, na lateral, ou em «Recuperar».">🎁 Não abrir a tela dos baús que ficaram para trás</span><input type="checkbox" data-cfg="semTelaBaus"></div><div class="bc-cf"><span title="Quando a mochila enche e ficam baús para trás, o bot responde «Deixar para trás» sozinho, assim que a caçada termina, e a tela não aparece. Os baús e o que tem dentro se perdem de vez, inclusive os raros. O que foi deixado fica anotado no histórico (📜). O bot nunca gasta Coroas para recuperar.">🗑️ Sempre deixar para trás os baús que não couberem</span><input type="checkbox" data-cfg="deixarBaus"></div><div class="bc-cf"><span title="As telas que o jogo abre sozinho para oferecer o passe do evento: marco alcançado, último dia da medalha e passe acabando. Ligado, o bot responde «Agora não» na hora e nunca compra. O passe continua na tela do evento e na Loja.">🎟️ Não abrir as telas de oferta do passe</span><input type="checkbox" data-cfg="semTelaPasse"></div><div class="bc-cf"><span title="As outras telas de venda que o jogo abre sozinho: pacote de nível, promoção de Coroas, Black Friday, elixir do feriado, visuais, mascotes, feira, e também os avisos de Premium acabando, Coroas acabando e Pix vencido. Ligado, o bot responde «Agora não» na hora e nunca compra. As ofertas continuam na Loja enquanto valerem.">🛒 Não abrir as outras telas de oferta</span><input type="checkbox" data-cfg="semTelaOfertas"></div><div class="bc-cf" style="flex-wrap:wrap"><span title="Os ícones com ! que o jogo põe na lateral da tela. Desmarque os que você não quer ver. Só esconde o ícone: o prêmio, a luta ou o convite continuam no jogo. O jogo mostra no máximo 3 por vez (fora os baús e a Segunda Chance), e um aviso escondido ainda ocupa a vez dele.">🔔 Avisos laterais do jogo</span><div class="bc-avisos-lista" style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;width:100%"></div><input type="hidden" data-cfg="avisosOcultos" data-lista="1"></div><div class="bc-cf"><span title="Os Amigos do grupo na Caça (no canto de cima da cena) começam sempre desligados. Eles continuam na tela do Grupo. Muda o mesmo ajuste dos Ajustes do jogo, só neste navegador.">👥 Amigos do grupo na Caça sempre desligados</span><input type="checkbox" data-cfg="semAmigosCaca"></div><div class="bc-cf"><span title="Com os quadros separados, o chat do jogo fica sempre aberto na coluna da esquerda (embaixo do lugar), em todas as abas. Se você fechar no ✕, ele fica fechado até você abrir de novo no 💬.">Chat do jogo fixo na tela</span><input type="checkbox" data-cfg="chatJogoFixo"></div>
          <h5>⏱️ Intervalos (minutos)</h5>
          <div class="bc-cf"><span>Venda de equipamentos</span><input type="number" min="1" max="240" data-cfg="vendaACadaMin"></div>
          <div class="bc-cf"><span>Venda de espólios</span><input type="number" min="1" max="240" data-cfg="espolioACadaMin"></div>
          <div class="bc-cf"><span>Doação à coleção</span><input type="number" min="1" max="240" data-cfg="colecaoACadaMin"></div>
          <div class="bc-cf"><span>Entrega de chaves</span><input type="number" min="1" max="240" data-cfg="chaveACadaMin"></div>
          <div class="bc-cf"><span title="Com o bot de chaves ligado, ele vai caçar onde cai o espólio que falta. Quando já tiver esta quantidade de chaves daquela masmorra na mochila, ele para de caçar para ela e volta para a área de sempre; quando as chaves forem gastas e ficarem abaixo disso, volta a caçar para ela. 0 = sem limite.">🗝️ Parar de caçar para a chave com</span><input type="number" min="0" max="99" data-cfg="chavesGuardar"></div>
          <div class="bc-cf"><span>Entrada em masmorra</span><input type="number" min="1" max="240" data-cfg="masmorraACadaMin"></div>
          <div class="bc-cf"><span>Checagem de contrato</span><input type="number" min="1" max="240" data-cfg="contratoACadaMin"></div>
          <div class="bc-cf"><span title="Ligado: o bot faz o Chefe do dia antes de qualquer outro, mesmo sem marcar 'fazer' nele. Desligado: só faz os chefes marcados (o do dia entra no rodízio se estiver marcado).">Sempre fazer o Chefe do dia</span><input type="checkbox" data-cfg="chefeDoDia"></div>
          <div class="bc-cf"><span title="Ligado: no rodízio dos chefes marcados, o bot pula o chefe que já tem o troféu de ouro (15 vitórias) e segue para o próximo marcado. Se todos os marcados já estiverem no ouro, ele não pega contrato. O contrato já aceito é terminado, e o Chefe do dia continua sendo feito se a opção acima estiver ligada.">Pular chefe com troféu de ouro</span><input type="checkbox" data-cfg="chefePularOuro"></div>
          <div class="bc-cf"><span>Leitura das Conquistas</span><input type="number" min="5" max="720" data-cfg="conquistasACadaMin"></div>
          <div class="bc-cf"><span title="Só enquanto a janela do Acompanhamento estiver aberta; os números do canto da caça também se atualizam sozinhos">Leitura do Acompanhamento</span><input type="number" min="2" max="240" data-cfg="acompanharACadaMin"></div>
          <div class="bc-cf"><span title="De quanto em quanto tempo o bot pergunta ao servidor do jogo se há baús. Só abre a Mochila quando há.">Checagem de baús <small>seg</small></span><input type="number" min="10" max="600" data-cfg="checarMochilaACadaMs" data-mult="1000"></div>
          <h5>🛡️ Limites</h5>
          <div class="bc-cf"><span title="Itens de arma/escudo/aljava/livro guardados por classe para a Chave do Deserto">Itens guardados p/ Chave <small>por classe</small></span><input type="number" min="0" max="20" data-cfg="reservaPorClasse"></div>
          <div class="bc-cf"><span title="O bot não gasta as últimas N chaves de cada masmorra">Chaves de masmorra em reserva</span><input type="number" min="0" max="50" data-cfg="chavesDeReserva"></div>
          <div class="bc-cf"><span title="Se uma luta passar disso, o bot desiste de esperar">Tempo máximo de luta <small>min</small></span><input type="number" min="5" max="120" data-cfg="lutaMaxMin"></div>
          <div class="bc-cf"><span title="Separados por vírgula. Também dá para marcar direto no jogo: abra o item na Mochila e clique em 🛡️">Itens e espólios que o bot nunca vende</span></div>
          <div class="bc-cf"><input type="text" data-cfg="espoliosProtegidos" data-lista="1" placeholder="ex.: Moeda de Escaravelho, Pele de Lobo"></div>
          <h5>🕒 Funcionamento</h5>
          <div class="bc-cf"><span>Só funcionar no horário</span><input type="checkbox" data-cfg="horarioAtivo"></div>
          <div class="bc-cf"><span>das</span><input type="time" data-cfg="horarioInicio"><span>às</span><input type="time" data-cfg="horarioFim"></div>
          <div class="bc-cf"><span title="Se o herói ficar 2 minutos parado na cidade, o bot volta para a sua área de caça">Voltar a caçar se ficar parado na cidade</span><input type="checkbox" data-cfg="cacarSempre"></div>
          <h5>⚔️ Derrota em masmorra</h5>
          <div class="bc-cf"><span>Descer a dificuldade</span><input type="checkbox" data-cfg="descerAposDerrota"></div>
          <div class="bc-cf"><span>Pular a masmorra por <small>min (0 = não pula)</small></span><input type="number" min="0" max="1440" data-cfg="pausaAposDerrotaMin"></div>
          <h5>🛡️ Equipamento</h5>
          <div class="bc-cf"><span title="Equipa o que o jogo marca como Melhor que o seu: na hora, quando sai de um baú, e na rodada de venda. O item trocado volta para a mochila e segue as regras de venda.">Equipar sozinho itens melhores</span><input type="checkbox" data-cfg="equiparMelhor"></div>
          <div class="bc-cf"><span title="O jogo não compara anéis, amuletos, brincos, talismãs, braceletes e cintos (cada um tem um efeito próprio), então nunca os marca como Melhor que o seu. Com isto ligado, o bot põe no lugar vazio, ou no lugar de um de nível menor, a peça da mochila de nível mais alto que o herói já pode usar. O que sai volta para a mochila; o bot nunca vende essas peças.">💍 Equipar anéis, amuletos e acessórios</span><input type="checkbox" data-cfg="equiparJoias"></div>
          <h5>🏷️ Mercado</h5>
          <div class="bc-cf"><span title="Equipamentos com + ou ★ que o jogo marca como piores ou de outra classe. Nunca selados, travados ou guardados para a Chave. O item anunciado sai da mochila e não volta; taxa de 2% ao anunciar.">Anunciar itens com + e ★ no Mercado</span><input type="checkbox" data-cfg="anunciarMercado"></div>
          <div class="bc-cf"><span>Só se pagar pelo menos <small>× o Comerciante</small></span><input type="number" min="1" max="100" data-cfg="mercadoFator"></div>
          <div class="bc-cf"><span>Vagas de oferta deixadas para você</span><input type="number" min="0" max="50" data-cfg="mercadoVagasLivres"></div>
          <div class="bc-cf"><span title="Só as ofertas que o bot anunciou; as suas ficam como estão. Baixar preço é de graça.">Baixar preço parado depois de <small>horas (0 = nunca)</small></span><input type="number" min="0" max="720" data-cfg="mercadoBaixarHoras"></div>
          <div class="bc-cf"><span>Baixar <small>% por vez</small></span><input type="number" min="1" max="50" data-cfg="mercadoBaixarPct"></div>
          <h5>⚒️ Ferreiro</h5>
          <div class="bc-cf"><span title="Sobras de nível 30 ou mais (sem + e ★) viram fragmentos, que sobem o ★ do seu equipamento">Desmanchar sobras (nível 30+)</span><input type="checkbox" data-cfg="desmancharSobras"></div>
          <div class="bc-cf"><span title="Guarda as sobras (sem + e ★) até juntar 8 do mesmo nível e forja 1 item do nível seguinte para a sua classe">Forjar 8 sobras em 1 item</span><input type="checkbox" data-cfg="forjarSobras"></div>
          <h5>📅 Dia a dia</h5>
          <div class="bc-cf bc-ordem" style="flex-wrap:wrap"><span title="Quando há mais de um motivo para caçar numa área, vale o primeiro desta lista. A sua escolha manual e o contrato do chefe vêm sempre antes; a área do nível e a sua área de caça, sempre depois. Use ▲ para subir.">🎯 Ordem das áreas de caça</span><div class="bc-ordem-lista" style="display:flex;flex-direction:column;gap:3px;width:100%"></div><input type="hidden" data-cfg="ordemAreas" data-lista="1"></div>
          <div class="bc-cf"><span>Pegar a recompensa diária</span><input type="checkbox" data-cfg="resgatarDiaria"></div>
          <div class="bc-cf"><span title="A cada 30 dias resgatados o jogo pede para escolher o prêmio: 2 gemas ou ouro. Avisar = o bot não pega nesse dia e avisa você. Com um prêmio marcado, ele escolhe e pega sozinho.">🎁 Prêmio com escolha (30 dias)</span><select data-cfg="premioDiaria"><option value="perguntar">Avisar (eu escolho)</option><option value="safira">Safira</option><option value="ametista">Ametista</option><option value="diamante">Diamante</option><option value="ouro">Ouro</option></select></div>
          <div class="bc-cf"><span title="Vale para o passe de qualquer temporada (Grande Feira, Natal…). A cada 3 min pergunta ao servidor se há baú pronto (da caça ou das tarefas) e abre, e pega os prêmios grátis dos marcos alcançados. Não sai da caça e nunca compra o passe nem fichas.">🎁 Abrir os baús do passe de batalha</span><input type="checkbox" data-cfg="passeBatalha"></div>
          <div class="bc-cf"><span title="Ex.: Cace 40 min em Fortaleza dos Minotauros. O contrato de chefe vem antes.">Fazer as tarefas de caça do dia</span><input type="checkbox" data-cfg="missaoDeCaca"></div>
          <div class="bc-cf"><span title="Compra no Comerciante (Poções) o que faltar para ter a quantidade abaixo na mochila: a cada hora, ou na hora se a barra da caça mostrar menos de 1/4. Confere o custo antes de comprar.">🧪 Comprar poções sozinho</span><input type="checkbox" data-cfg="comprarPocoes"></div>
          <div class="bc-cf"><span>Poções de vida para manter</span><input type="number" min="0" max="5000" step="10" data-cfg="pocoesVida"></div>
          <div class="bc-cf"><span>Poções de mana para manter</span><input type="number" min="0" max="5000" step="10" data-cfg="pocoesMana"></div>
          <div class="bc-cf"><span title="Forte (nível 50) e Grande (nível 100) recuperam mais e custam mais. Se a escolhida ainda estiver trancada para o seu nível, compra a de baixo.">Tipo de poção</span><select data-cfg="pocaoTipo"><option value="normal">Normal</option><option value="forte">Forte (nível 50)</option><option value="grande">Grande (nível 100)</option></select></div>
          <div class="bc-cf"><span title="Antes de entrar numa masmorra, lutar com o chefe do contrato ou atacar o Devorador, confere as poções de vida e de mana e compra o que faltar para chegar nas quantidades acima (se uma estiver em 0, usa 100). Funciona mesmo com a compra sozinha desligada. Confere o ouro antes; dentro da masmorra não compra.">🧪 Completar poções antes de chefe e masmorra</span><input type="checkbox" data-cfg="pocoesAntesDaLuta"></div>
          <div class="bc-cf"><span title="Enquanto o herói caça e não há Elixir do Caçador ligado, o bot liga um dos que você tem guardados na conta (Loja → Elixires). O tempo dele só corre caçando. Nunca compra elixir nem gasta Coroas. Também pega o presente de elixires da Loja quando houver.">🧴 Usar Elixir do Caçador ao caçar</span><input type="checkbox" data-cfg="elixirCacador"></div>
          <div class="bc-cf"><span title="Quantos Elixires do Caçador o bot deixa guardados sem usar (para você usar na mão quando quiser). 0 = usa todos.">🧴 Guardar elixires sem usar</span><input type="number" min="0" max="999" step="1" data-cfg="elixirReserva"></div>
          <div class="bc-cf"><span title="Se houver frascos de durações diferentes, qual usar primeiro.">🧴 Usar primeiro o elixir</span><select data-cfg="elixirDuracao"><option value="menor">Mais curto</option><option value="maior">Mais longo</option></select></div>
          <div class="bc-cf"><span title="O bônus de XP do elixir só compensa onde os monstros dão bastante XP: o bot só liga o elixir numa área cuja faixa recomendada (Mapa) ainda cobre o nível do herói, numa área acima, ou caçando com o botão Caçar no meu nível. Aqui você aceita alguns níveis a mais que o fim da faixa. Ex.: área Nv. 40 a 50 com 2 → liga até o nível 52.">🧴 Elixir: níveis além da faixa da área</span><input type="number" min="0" max="50" step="1" data-cfg="elixirFolgaNivel"></div>
          <div class="bc-cf"><span title="Durante a caça, se a vida do herói cair até esta porcentagem, o bot clica em Parar e não volta a caçar até a vida se recuperar. 0 = desliga.">❤️ Parar a caça com a vida em (%)</span><input type="number" min="0" max="95" step="5" data-cfg="pararHpPct"></div>
          <div class="bc-cf"><span title="Depois de parar por vida baixa, o bot volta para a área de caça quando a vida chegar a esta porcentagem.">❤️ Voltar a caçar com a vida em (%)</span><input type="number" min="10" max="100" step="5" data-cfg="voltarHpPct"></div>
          <div class="bc-cf"><span title="Abre o Grupo, entrega os espólios/peças que já estão na mochila, recebe os prêmios do dia e caça na área das missões (depois do contrato e da tarefa do dia). Os espólios das entregas não são vendidos.">👥 Fazer as missões do Grupo</span><input type="checkbox" data-cfg="missaoGrupo"></div>
          <div class="bc-cf"><span>Olhar o Grupo a cada <small>min</small></span><input type="number" min="10" max="240" data-cfg="grupoACadaMin"></div>
          <div class="bc-cf"><span title="Cidade → Vigia da Fenda: mostra no painel o chefe da semana, a sua sala e a preparação, e avisa no fim de semana se faltar sala ou heróis antes da trava (domingo 20h).">🌍 Acompanhar o Chefe do Mundo</span><input type="checkbox" data-cfg="chefeMundo"></div>
          <div class="bc-cf"><span title="Quando houver o Devorador de Mundos, faz o ataque do dia e pega o prêmio.">🌍 Devorador: atacar todo dia</span><input type="checkbox" data-cfg="devoradorAtacar"></div>
          <div class="bc-cf"><span title="Se outra aba ou outro navegador estiver rodando o bot no mesmo personagem (o herói muda de lugar sem este bot e sem você), este bot pausa e avisa.">🤖 Pausar se houver outro bot no personagem</span><input type="checkbox" data-cfg="vigiarOutroBot"></div>
          <div class="bc-cf"><span title="O jogo deixa o herói conectado num lugar só. Se você abrir o herói em outra aba, navegador ou no celular, esta aba mostra &quot;Jogar aqui&quot; e o bot para. Depois destes minutos o bot clica &quot;Jogar aqui&quot; sozinho (e o outro lugar é desconectado). 0 = nunca: o bot espera você clicar.">🔁 Herói aberto em outro lugar: voltar a jogar aqui depois de <small>min</small></span><input type="number" min="0" max="1440" step="5" data-cfg="retomarOutraSessaoMin"></div>
          <div class="bc-cf"><span title="Onde o bot caça quando não está fazendo contrato de chefe, masmorra ou outra tarefa. Automática = a última área onde você caçou. A lista vem do Mapa (↻ lê de novo).">📍 Área de caça</span><span style="display:flex;gap:4px;align-items:center"><select data-cfg="areaFixa"><option value="">Automática</option></select><button type="button" class="bc-ler-areas" title="Ler as áreas do Mapa">↻</button></span></div>
          <div class="bc-cf"><span title="Com a área em Automática: o bot escolhe sozinho a área recomendada para o nível do herói (a mais alta cuja faixa 'Nv. A a B' já foi alcançada) e troca quando você sobe de nível.">🔼 Trocar de área conforme o nível</span><input type="checkbox" data-cfg="areaPorNivel"></div>
          <div class="bc-cf"><span title="Só passa para uma área nova quando o nível do herói estiver N níveis acima do mínimo recomendado dela (0 = assim que alcançar).">Folga de níveis para trocar <small>níveis</small></span><input type="number" min="0" max="30" data-cfg="areaNivelFolga"></div>
          <div class="bc-cf"><span title="Com uma área escolhida acima: se marcado, a tarefa do dia, as missões do Grupo e o Bestiário ainda podem levar o herói para outra área (e depois ele volta). Desmarcado: só o contrato de chefe tira o herói da área escolhida.">Missões podem tirar da área escolhida</span><input type="checkbox" data-cfg="areaFixaMissoes"></div>
          <div class="bc-cf"><span title="Quando você mesmo troca de área de caça, o bot não te leva para outra (contrato, tarefa do dia, Bestiário) durante este tempo. 0 = o bot sempre volta para a área dele.">Respeitar área escolhida por você (min)</span><input type="number" min="0" step="10" data-cfg="areaManualMin"></div><div class="bc-cf"><span title="Sem contrato e sem tarefa do dia, caça na área do monstro mais perto do próximo troféu (só monstros que você já começou)">Caçar para completar o Bestiário</span><input type="checkbox" data-cfg="cacarBestiario"></div><div class="bc-cf"><span title="Sem contrato e sem tarefa do dia, caça na área do espólio mais perto do próximo troféu da Coleção (só espólios que você já começou). Liga junto a doação para a Coleção. Com o Bestiário também marcado, vence a área mais perto de um troféu.">Caçar para completar a Coleção de espólios</span><input type="checkbox" data-cfg="cacarColecao"></div><div class="bc-cf"><span title="Os encantos valem só na área escolhida no Ancião. Com isto ligado, quando o herói fica 1 min caçando numa área diferente (escolhida pelo bot ou por você), o bot troca a área do encanto para ela. Cada troca custa ouro e marcas (o jogo cobra; só a primeira escolha é grátis). Não troca se você não tiver pontos de encanto usados.">💎 Encanto segue a área de caça</span><input type="checkbox" data-cfg="encantoArea"></div><div class="bc-cf"><span title="Os encantos contra chefe valem só no chefe escolhido no Ancião. Com isto ligado, quando há um contrato de chefe ativo no Tom (aceito pelo bot ou por você), o bot troca o chefe do encanto para ele antes da luta. Cada troca custa ouro e marcas.">💎 Encanto segue o chefe do contrato</span><input type="checkbox" data-cfg="encantoChefe"></div>
          <div class="bc-cf"><span title="Avisa e antecipa a venda de equipamentos e espólios">Mochila quase cheia: até <small>espaços livres</small></span><input type="number" min="0" max="100" data-cfg="mochilaMinLivres"></div>
          <h5>🔔 Avisos</h5>
          <div class="bc-cf"><span title="Chefe vencido ou perdido, derrota em masmorra, erro repetido e sessão encerrada">Notificações do sistema</span><input type="checkbox" data-cfg="notificar"></div>
          <div class="bc-diag-bloco"><style>.bc-diag-bloco .dg-l{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:4px 2px;border-bottom:1px solid #8a6a2f33;font-size:12.5px}.bc-diag-bloco .dg-l b{white-space:nowrap}.bc-diag-bloco .dg-i{font-size:11.5px;opacity:.75;margin:6px 0}.bc-diag-bloco .bc-diag-lista{margin-top:4px}.bc-diag-bloco .dg-g{font-size:12px;font-weight:bold;color:#e8c77a;margin:10px 0 2px}.bc-diag-bloco .dg-l span small{opacity:.65;margin-left:4px}</style><div class="bc-dica">Mostra como estão as rotinas do bot (ligadas, quando rodaram, erros) e as conexões ao vivo, e testa as consultas que o bot faz ao servidor, separadas por função (só leitura: nada é comprado nem mudado). Serve para ver o que está parado e se o servidor está no ar ou lento.</div><div class="bc-acoes"><button class="bc-link" data-a="diag-testar">▶ Testar agora</button><button class="bc-link" data-a="diag-copiar">copiar relatório</button></div><div data-diag="rotinas"></div><div class="bc-diag-lista" data-diag="lista"><div class="dg-i">Clique em «Testar agora» para consultar o servidor.</div></div></div><h5>💾 Backup</h5>
          <div class="bc-dica">Para passar as suas escolhas a <b>outro jogador</b>: <b>📤 compartilhar</b> copia um código curto só com o que serve para qualquer um (venda, baús, poções, equipar, caça, Mercado, Ferreiro…). Ficam de fora contadores, histórico, área de caça, horário, janelas, ícones, skins e módulos ligados. Quem recebe usa <b>📥 usar de outro jogador</b> e vê o que muda antes de aplicar.</div>
          <div class="bc-acoes"><button class="bc-link" data-a="cfg-compartilhar">📤 compartilhar</button><button class="bc-link" data-a="cfg-usar-outro">📥 usar de outro jogador</button></div>
          <div class="bc-dica">Para usar as mesmas configurações em outro navegador (ex.: Chrome ↔ navegador do app): <b>copiar</b> aqui e <b>colar</b> lá, no mesmo personagem.</div>
          <div class="bc-acoes"><button class="bc-link" data-a="cfg-exportar">📋 copiar</button><button class="bc-link" data-a="cfg-importar" title="Configurações, módulos ligados, listas e escolhas (chefes, masmorras…). Contadores e histórico daqui ficam.">📥 colar configurações</button><button class="bc-link" data-a="cfg-importar-tudo" title="Troca tudo, inclusive contadores e histórico">colar tudo</button></div>
          <div class="bc-acoes"><button class="bc-link" data-a="cfg-padrao" title="Só as configurações voltam ao padrão. Tarefas ligadas, contadores, histórico e posição das janelas ficam.">restaurar padrões</button><button class="bc-link" data-a="cfg-apagar" title="Apaga TUDO o que o bot guardou neste navegador para este herói (configurações, tarefas ligadas, contadores, histórico, janelas) e recarrega a página. O bot volta como na primeira vez. Nada muda no jogo.">🧹 apagar tudo e reiniciar</button><button class="bc-link" data-a="cfg-fechar">fechar</button></div>
        </div>
        <div class="bc-status">—</div>
      </div>`;
    document.body.appendChild(painel);

    const infoBloco = painel.querySelector('.bc-info-bloco'); infoBloco.remove(); // ℹ️ mora na janela de informações
    const el = (s) => painel.querySelector(s) || infoBloco.querySelector(s);
    // 📜 histórico do status: as últimas 50 mensagens, guardadas por herói (sobrevivem ao recarregar)
    const CHAVE_LOG = `botCalibia.log:${NOME_HEROI || '?'}`;
    const logStatus = (() => { try { const l = JSON.parse(localStorage.getItem(CHAVE_LOG)); return Array.isArray(l) ? l : []; } catch { return []; } })();
    function registrarStatus(txt) {
      const ult = logStatus[logStatus.length - 1];
      if (ult && ult.t === txt) { ult.n = (ult.n || 1) + 1; ult.q = Date.now(); } // repetida: só conta
      else { logStatus.push({ q: Date.now(), t: String(txt) }); if (logStatus.length > 50) logStatus.splice(0, logStatus.length - 50); }
      if (!apagando) try { localStorage.setItem(CHAVE_LOG, JSON.stringify(logStatus)); } catch {}
      try { renderJanelaLog(); } catch {}
    }
    const status = (txt) => { el('.bc-status').textContent = `${new Date().toLocaleTimeString().slice(0, 5)} · ${txt}`; console.log('[bot-calibia]', txt); registrarStatus(txt); };
    const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('pt-BR') : n ?? '—');

    // ---------- agendador ----------
    // Venda e chave usam o mesmo "ocupado" para nunca rodarem juntas nem brigarem com os baús.
    let timerBaus = null, timerRelogio = null, ocupado = false, tarefaAtual = null;
    // se voltar pra caça falhar, espera 1, 2, 4… até 10 min antes de tentar de novo
    let esperaRetomar = 0, falhasRetomar = 0;
    const tarefas = {
      chave: { ligada: false, proxima: null, aCadaMin: () => CONFIG.chaveACadaMin, fn: () => fazerChave() },
      venda: { ligada: false, proxima: null, aCadaMin: () => CONFIG.vendaACadaMin, fn: () => vender() },
      espolios: { ligada: false, proxima: null, aCadaMin: () => CONFIG.espolioACadaMin, fn: () => venderEspolios() },
      colecao: { ligada: false, proxima: null, aCadaMin: () => CONFIG.colecaoACadaMin, fn: () => doarColecao() },
      contrato: { ligada: false, proxima: null, aCadaMin: () => CONFIG.contratoACadaMin, fn: () => cuidarContrato() },
      masmorra: { ligada: false, proxima: null, aCadaMin: () => CONFIG.masmorraACadaMin, fn: () => entrarMasmorra() },
      batalhas: { ligada: false, proxima: null, aCadaMin: () => 10, fn: () => cuidarDasBatalhas() },
      // interna: religa a caça quando o bot tirou você dela
      // interna: ↻ atualizar da janela do Tom
      ler: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerDadosDoTom() },
      conquistas: { ligada: false, proxima: null, aCadaMin: () => CONFIG.conquistasACadaMin, fn: () => lerConquistas() },
      chefes: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerChefes() },
      chaves: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerChaves() },
      masmorrasLer: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerMasmorras() },
      diaria: { ligada: false, proxima: null, aCadaMin: () => 60, fn: () => cuidarDoDia() },
      acomp: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerAcompanhamento() },
      areas: { ligada: false, proxima: null, aCadaMin: () => 0, fn: () => lerAreasDoMapa() },
      pocoes: { ligada: false, proxima: null, aCadaMin: () => 60, fn: () => comprarPocoes() },
      grupo: { ligada: false, proxima: null, aCadaMin: () => CONFIG.grupoACadaMin, fn: () => cuidarDoGrupo() },
      mundo: { ligada: false, proxima: null, aCadaMin: () => 60, fn: () => cuidarDoChefeDoMundo() },
      elixir: { ligada: false, proxima: null, aCadaMin: () => 3, fn: () => cuidarDoElixir() },
      retomar: { ligada: false, proxima: null, aCadaMin: () => 0, fn: async () => {} },
    };

    async function executar(nome) {
      if (ocupado || outraSessaoDesde) return;
      const t = tarefas[nome];
      ocupado = true; tarefaAtual = nome; render();
      const abaOrigem = abaAtual();
      const t0 = Date.now(); t.rodou = t0; t.erro = '';
      try {
        if (equiparDaAbertura()) await sleep(1200);
        if (clicavel(g('fechar-abertura'))) { g('fechar-abertura').click(); await sleep(500); }
        await t.fn();
      } catch (e) {
        console.error('[bot-calibia]', e);
        status(`erro (${nome}): ${e.message}`);
        t.erro = e.message || 'erro'; t.erroEm = Date.now(); t.erros = (t.erros || 0) + 1;
      } finally {
        t.durou = Date.now() - t0; t.vezes = (t.vezes || 0) + 1;
        await sairDeSubtelas();
        try {
          if (!emLuta() && !paradoPorVida && (retomarCaca || precisaTrocarArea()) && Date.now() >= esperaRetomar) {
            await garantirCaca();
            falhasRetomar = 0; esperaRetomar = 0;
          }
        } catch (e) {
          console.error('[bot-calibia]', e);
          falhasRetomar++;
          if (falhasRetomar === 3) avisar('⚠️ Bot Calibia', `Não consigo voltar a caçar: ${e.message}`);
          const min = Math.min(10, 2 ** (falhasRetomar - 1));
          esperaRetomar = Date.now() + min * 60000;
          status(`erro ao voltar pra caça: ${e.message} · tento de novo em ${min} min`);
        }
        if (abaAtual() !== abaOrigem) g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click(); // tarefa só pelo servidor: não mexe na tela
        await sleep(300);
        ultimaVisita = Date.now();
        ocupado = false; tarefaAtual = null; fimTarefaBot = Date.now(); if (Date.now() - trocaDaqui < 30000 || !ultimoLugarVisto) ultimoLugarVisto = lugarAtual() || ultimoLugarVisto; // sem pedido de troca desta aba, a área nova (de outro aparelho) é conferida depois
        if (t.ligada) t.proxima = Date.now() + (t.logo ? 5000 : t.aCadaMin() * 60000); // logo: repete em 5 s (ex.: pegar o próximo contrato)
        t.logo = false;
        render();
      }
    }

    function agendador() {
      if (ocupado) return;
      if (pausado || foraDoHorario() || trocouHeroi) return; // ⏸️ pausado, fora do horário ou personagem trocado
      if (esperandoPresente()) return;                    // 🎁 você está na tela de presentear
      if (outraSessaoDesde) return;                       // 🔁 o herói está aberto em outra aba ou aparelho
      lembrarAreaDeCaca();
      if (emLuta()) return; // masmorra/luta em andamento (ex.: página recarregada no meio)
      if (!paradoPorVida && (retomarCaca || precisaTrocarArea()) && Date.now() >= esperaRetomar) { executar('retomar'); return; }
      for (const [nome, t] of Object.entries(tarefas)) {
        if (t.ligada && t.proxima && Date.now() >= t.proxima) { executar(nome); return; }
      }
    }

    function render() {
      for (const k of ['bausSessao', 'baus', 'vendidos', 'ouro', 'espolios', 'marcas', 'doados']) {
        el(`[data-v="${k}"]`).textContent = fmt(stats[k]);
      }
      el('[data-v="areaCaca"]').textContent = CONFIG.areaFixa ? `📌 ${CONFIG.areaFixa}` : areaDoNivel() ? `🔼 ${areaDoNivel()}` : (areaCaca || '—');
      for (const [nome, campo, texto] of [['venda', 'proxVenda', 'vendendo…'], ['espolios', 'proxEspolios', 'vendendo…'], ['colecao', 'proxColecao', 'doando…']]) {
        const t = tarefas[nome], alvo = el(`[data-v="${campo}"]`);
        if (tarefaAtual === nome) alvo.textContent = texto;
        else if (!t.ligada || !t.proxima) alvo.textContent = '—';
        else {
          const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000));
          alvo.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
        }
      }
      const estados = { baus: !!timerBaus, venda: tarefas.venda.ligada, espolios: tarefas.espolios.ligada, colecao: tarefas.colecao.ligada };
      for (const [t, on] of Object.entries(estados)) {
        const b = el(`[data-t="${t}"]`);
        b.textContent = on ? 'LIGADO' : 'DESLIGADO';
        b.classList.toggle('on', on);
      }
      // linhas dos módulos (Chaves, Masmorras, Contratos, Conquistas)
      const resumo = {
        chave: `${masmorrasChave.length} marcada${masmorrasChave.length === 1 ? '' : 's'} · ${fmt(stats.chaves)} feitas`,
        masmorra: `${masmorrasEntrar.length} marcada${masmorrasEntrar.length === 1 ? '' : 's'} · ${fmt(stats.vitorias)}V / ${fmt(stats.derrotas)}D`,
        contrato: stats.contratoTxt && stats.contratoTxt !== '—' ? stats.contratoTxt : `${fmt(stats.chefes)} chefes vencidos`,
        conquistas: stats.conquistas?.encanto ? `✨ ${stats.conquistas.encanto.pontos} Encanto · ${stats.conquistas.encanto.prox}/${stats.conquistas.encanto.meta}` : 'ainda não lidas',
      };
      const acao = { chave: 'entregando…', masmorra: 'na masmorra…', contrato: 'cuidando…', conquistas: 'lendo…' };
      for (const m of Object.keys(resumo)) {
        const on = tarefas[m].ligada, sw = el(`[data-sw="${m}"]`);
        sw.textContent = on ? 'ON' : 'OFF'; sw.classList.toggle('on', on);
        el(`[data-ms="${m}"]`).textContent = resumo[m];
        el(`[data-mv="${m}"]`).textContent = relogio(tarefas[m], m, acao[m]);
      }
    }

    // arrastar / minimizar / botões
    const posicionar = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - painel.offsetWidth));
      y = Math.max(0, Math.min(y, innerHeight - 40));
      painel.style.left = x + 'px'; painel.style.top = y + 'px';
      stats.pos = { x, y };
    };
    stats.pos ? posicionar(stats.pos.x, stats.pos.y) : posicionar(innerWidth - 240, 80);
    el('.bc-topo').style.touchAction = 'none'; el('.bc-topo').addEventListener('pointerdown', (e) => {
      if (e.target.closest('.bc-min, .bc-cfg, .bc-ico')) return;
      const dx = e.clientX - painel.offsetLeft, dy = e.clientY - painel.offsetTop;
      const mover = (ev) => posicionar(ev.clientX - dx, ev.clientY - dy);
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
    });
    el('.bc-min').addEventListener('click', () => {
      painel.classList.toggle('bc-minimizado');
      el('.bc-min').textContent = painel.classList.contains('bc-minimizado') ? '+' : '–';
    });
    el('[data-t="baus"]').addEventListener('click', () => (timerBaus ? api.pararBaus() : api.iniciarBaus()));
    el('[data-t="venda"]').addEventListener('click', () => (tarefas.venda.ligada ? api.pararVenda() : api.iniciarVenda()));
    el('[data-a="vender"]').addEventListener('click', () => api.venderAgora());
    el('[data-t="espolios"]').addEventListener('click', () => (tarefas.espolios.ligada ? api.pararEspolios() : api.iniciarEspolios()));
    el('[data-a="espolios"]').addEventListener('click', () => api.espoliosAgora());
    el('[data-t="colecao"]').addEventListener('click', () => (tarefas.colecao.ligada ? api.pararColecao() : api.iniciarColecao()));
    el('[data-a="colecao"]').addEventListener('click', () => api.colecaoAgora());
    // módulos: liga/desliga e abre a janela dedicada
    const LIGAR_MOD = { chave: ['iniciarChave', 'pararChave'], masmorra: ['iniciarMasmorra', 'pararMasmorra'], contrato: ['iniciarContrato', 'pararContrato'], conquistas: ['iniciarConquistas', 'pararConquistas'] };
    for (const b of painel.querySelectorAll('[data-sw]')) b.addEventListener('click', () => { const [on, off] = LIGAR_MOD[b.dataset.sw]; api[tarefas[b.dataset.sw].ligada ? off : on](); });
    for (const b of painel.querySelectorAll('[data-ab]')) b.addEventListener('click', () => ({ chave: abrirJanelaChaves, masmorra: abrirJanelaMasmorras, contrato: abrirJanelaChefes, conquistas: abrirJanelaConquistas })[b.dataset.ab]());
    // ⚙️ configurações: cada campo grava em CONFIG e fica salvo; intervalo menor já vale para a próxima vez
    const CFG_TAREFA = { vendaACadaMin: 'venda', espolioACadaMin: 'espolios', colecaoACadaMin: 'colecao', chaveACadaMin: 'chave', masmorraACadaMin: 'masmorra', contratoACadaMin: 'contrato', conquistasACadaMin: 'conquistas' };
    let cfgRaiz = painel.querySelector('.bc-config'); // vira a janela de configurações (mais abaixo)
    function preencherConfig() {
      for (const inp of cfgRaiz.querySelectorAll('[data-cfg]')) {
        const v = CONFIG[inp.dataset.cfg];
        if (inp.type === 'checkbox') inp.checked = !!v;
        else inp.value = inp.dataset.lista ? v.join(', ') : inp.dataset.mult ? Math.round(v / +inp.dataset.mult) : v;
      }
      try { renderOrdemAreas(); } catch {}
      try { renderIconesBarra(); } catch {}
      try { renderAvisosLaterais(); } catch {}
    }
    // 🎯 ordem das áreas: a lista com ▲ escreve no campo escondido data-cfg="ordemAreas" (salvo como as outras configurações)
    const NOMES_ORDEM = { chave: '🗝️ Chave das masmorras', tarefa: '📅 Tarefa de caça do dia', grupo: '👥 Missão do Grupo', trofeu: '🏆 Bestiário / Coleção' };
    function ordemAreas() {
      const o = (Array.isArray(CONFIG.ordemAreas) ? CONFIG.ordemAreas : []).filter((x, i, a) => NOMES_ORDEM[x] && a.indexOf(x) === i);
      for (const x of Object.keys(NOMES_ORDEM)) if (!o.includes(x)) o.push(x);
      return o;
    }
    function renderOrdemAreas() {
      const o = ordemAreas();
      for (const lista of document.querySelectorAll('.bc-ordem-lista')) {
        lista.innerHTML = o.map((x, i) => `<div style="display:flex;align-items:center;gap:6px"><small style="opacity:.6;width:14px">${i + 1}.</small><span style="flex:1">${NOMES_ORDEM[x]}</span><button type="button" data-ordem-subir="${x}" ${i ? '' : 'disabled style="opacity:.3"'} title="Subir">▲</button></div>`).join('');
      }
    }
    // ícones da barra: as caixinhas escrevem no campo escondido data-cfg="iconesOcultos"
    const NOMES_ICONES = { tom: 'Tom', conquistas: 'Conquistas', masmorras: 'Masmorras', chaves: 'Chaves', chefes: 'Chefes', batalhas: 'Batalhas', acomp: 'Acompanhamento', chat: 'Chat', anciao: 'Ancião', mercado: 'Mercado', guarda: 'Guarda-roupa', area: 'Área' };
    function renderIconesBarra() {
      const oc = Array.isArray(CONFIG.iconesOcultos) ? CONFIG.iconesOcultos : [];
      for (const lista of document.querySelectorAll('.bc-icones-lista')) {
        lista.innerHTML = Object.entries(NOMES_ICONES).map(([k, n]) => `<label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-size:12px${CONFIG.mostrarBarra === false ? ';opacity:.45' : ''}"><input type="checkbox" data-icone="${k}"${oc.includes(k) ? '' : ' checked'}>${n}</label>`).join('');
      }
    }
    painel.querySelector('.bc-icones-lista').addEventListener('change', (e) => {
      const cx = e.target.closest?.('[data-icone]'); if (!cx) return;
      const lista = cx.closest('.bc-icones-lista');
      const oc = [...lista.querySelectorAll('[data-icone]')].filter((x) => !x.checked).map((x) => x.dataset.icone);
      const inp = lista.closest('.bc-cf')?.querySelector('[data-cfg="iconesOcultos"]'); if (!inp) return;
      inp.value = oc.join(', '); inp.dispatchEvent(new Event('change'));
    });
    // 🔔 avisos laterais do jogo: mesma ideia, com o campo escondido data-cfg="avisosOcultos". Cada chave é o tipo que o
    // jogo usa na classe do ícone (aviso-fixo--<tipo>); um tipo novo do jogo, fora desta lista, continua aparecendo.
    const NOMES_AVISOS = { resgate: 'Baús que ficaram para trás', 'segunda-chance': 'Segunda Chance', mundo: 'Chefe do Mundo: luta', 'mundo-preparo': 'Chefe do Mundo: preparo', devorador: 'Devorador de Mundos', abismo: 'Abismo', arena: 'Arena: lutas grátis', 'arena-luta': 'Arena: desafios recebidos', 'chefe-luta': 'Chefe pronto para a luta', 'chefe-premio': 'Prêmio do chefe', masmorra: 'Prêmio da masmorra', 'tom-premio': 'Amuleto pronto no Tom', diaria: 'Prêmio do dia', missao: 'Missões e tarefas', anciao: 'Ancião: magias e pontos', feira: 'Passe e feira', evento: 'Evento', 'evento-loja': 'Loja do evento', grupo: 'Grupo: masmorra', 'grupo-missoes': 'Grupo: missões', 'grupo-premio': 'Grupo: prêmios', 'grupo-convite': 'Grupo: convites' };
    function renderAvisosLaterais() {
      const oc = Array.isArray(CONFIG.avisosOcultos) ? CONFIG.avisosOcultos : [];
      for (const lista of document.querySelectorAll('.bc-avisos-lista')) {
        lista.innerHTML = Object.entries(NOMES_AVISOS).map(([k, n]) => `<label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-size:12px"><input type="checkbox" data-aviso-lateral="${k}"${oc.includes(k) ? '' : ' checked'}>${n}</label>`).join('');
      }
    }
    painel.querySelector('.bc-avisos-lista').addEventListener('change', (e) => {
      const cx = e.target.closest?.('[data-aviso-lateral]'); if (!cx) return;
      const lista = cx.closest('.bc-avisos-lista');
      const inp = lista.closest('.bc-cf')?.querySelector('[data-cfg="avisosOcultos"]'); if (!inp) return;
      inp.value = [...lista.querySelectorAll('[data-aviso-lateral]')].filter((x) => !x.checked).map((x) => x.dataset.avisoLateral).join(', ');
      inp.dispatchEvent(new Event('change'));
    });
    painel.querySelector('.bc-ordem-lista').addEventListener('click', (e) => { // na própria lista (vai junto para a janela): some com o bot
      const b = e.target.closest?.('[data-ordem-subir]'); if (!b) return;
      const o = ordemAreas(), i = o.indexOf(b.dataset.ordemSubir); if (i < 1) return;
      [o[i - 1], o[i]] = [o[i], o[i - 1]];
      const inp = b.closest('.bc-cf')?.querySelector('[data-cfg="ordemAreas"]'); if (!inp) return;
      inp.value = o.join(', '); inp.dispatchEvent(new Event('change'));
    });
    for (const inp of painel.querySelectorAll('[data-cfg]')) {
      inp.addEventListener('change', () => {
        const k = inp.dataset.cfg;
        let v;
        if (inp.type === 'checkbox') v = inp.checked;
          else if (inp.type === 'time') v = inp.value || CONFIG_PADRAO[k];
          else if (inp.tagName === 'SELECT') v = inp.value;
          else if (inp.dataset.lista) v = inp.value.split(',').map((x) => x.trim()).filter(Boolean);
        else {
          const n = Math.min(+inp.max || Infinity, Math.max(+inp.min || 0, Math.round(+inp.value)));
          if (!Number.isFinite(n)) { preencherConfig(); return; }
          v = inp.dataset.mult ? n * +inp.dataset.mult : n;
        }
        CONFIG[k] = v;
        if (JSON.stringify(v) === JSON.stringify(CONFIG_PADRAO[k])) delete configSalva[k]; else configSalva[k] = v;
        persistir(); preencherConfig();
        const t = tarefas[CFG_TAREFA[k]];
        if (t?.ligada && t.proxima) t.proxima = Math.min(t.proxima, Date.now() + t.aCadaMin() * 60000);
        if (k === 'checarMochilaACadaMs') ultimaVisita = Math.min(ultimaVisita, Date.now());
        status(`configuração: ${(inp.closest('.bc-cf').querySelector(':scope > span')?.innerText || inp.closest('.bc-cf').innerText).replace(/\s+/g, ' ').trim() || k} = ${Array.isArray(v) ? (v.join(', ') || 'nenhum') : typeof v === 'boolean' ? (v ? 'sim' : 'não') : inp.tagName === 'SELECT' ? inp.selectedOptions[0].text : inp.value}`);
        render();
      });
    }
    el('.bc-cfg').addEventListener('click', () => abrirJanelaCfg());
    el('[data-a="cfg-fechar"]')?.addEventListener('click', () => fecharJanelaCfg());
    el('[data-a="cfg-apagar"]').addEventListener('click', () => {
      const quem = NOME_HEROI || 'este herói';
      if (!confirm(`Apagar TUDO o que o bot guardou neste navegador para ${quem}?

  Configurações, tarefas ligadas, contadores, histórico e posição das janelas voltam ao padrão, como na primeira vez. Os outros heróis não mudam.

  Nada muda no jogo: herói, itens, ouro e coroas ficam no servidor.

  A página será recarregada.`)) return;
      try { api.destruir(); } catch (e) { console.error('[bot-calibia]', e); }
      apagando = true;
      const sufixo = NOME_HEROI ? ':' + NOME_HEROI : null;
      for (const k of Object.keys(localStorage)) {
        if (k === CHAVE || k === CHAVE_ANTIGA || k === 'botBaus.v1' || (sufixo && k.startsWith('botCalibia') && k.endsWith(sufixo))) { try { localStorage.removeItem(k); } catch {} } // as 2 antigas também: senão o herói herdaria delas
      }
      location.reload();
    });
    el('[data-a="cfg-padrao"]').addEventListener('click', () => {
      if (!confirm('Voltar todas as configurações para o padrão?')) return;
      for (const k of Object.keys(configSalva)) { CONFIG[k] = JSON.parse(JSON.stringify(CONFIG_PADRAO[k])); delete configSalva[k]; }
      persistir(); preencherConfig(); status('configurações: padrões restaurados');
    });
    for (const cx of painel.querySelectorAll('[data-r]')) {
      cx.checked = !!raridades[cx.dataset.r];
      cx.addEventListener('change', () => {
        raridades[cx.dataset.r] = cx.checked; persistir();
        const lista = Object.keys(raridades).filter((r) => raridades[r]);
        status(`espólios: vende ${lista.length ? lista.join(', ') : 'nenhuma raridade'}`);
      });
    }
    const cxChave = el('[data-o=\"venderChave\"]');
    cxChave.checked = venderChave;
    cxChave.addEventListener('change', () => {
      venderChave = cxChave.checked; persistir();
      status(venderChave ? 'venda: vende também os itens da Chave' : `venda: guarda ${CONFIG.reservaPorClasse} de cada classe p/ Chave`);
    });
    function marcarBaus() { for (const cx of painel.querySelectorAll('[data-bau]')) { cx.checked = !(CONFIG.bausNaoAbrir || []).includes(cx.dataset.bau); cx.closest('label').classList.toggle('off', !cx.checked); } }
    marcarBaus();
    for (const cx of painel.querySelectorAll('[data-bau]')) {
      cx.addEventListener('change', () => {
        const fora = new Set(CONFIG.bausNaoAbrir || []);
        if (cx.checked) fora.delete(cx.dataset.bau); else fora.add(cx.dataset.bau);
        CONFIG.bausNaoAbrir = CORES_BAU.map(([c]) => c).filter((c) => fora.has(c));
        if (CONFIG.bausNaoAbrir.length) configSalva.bausNaoAbrir = CONFIG.bausNaoAbrir; else delete configSalva.bausNaoAbrir;
        persistir(); marcarBaus(); bausApi = null; bausIgnorados = null; ultimaVisita = 0;
        const nome = CORES_BAU.find(([c]) => c === cx.dataset.bau)?.[1] || cx.dataset.bau;
        status(`baús: ${nome} ${cx.checked ? 'é aberto' : 'fica fechado na mochila'}`);
      });
    }
    for (const cx of painel.querySelectorAll('[data-q]')) {
      cx.checked = !!venderQualidade[cx.dataset.q];
      cx.addEventListener('change', () => {
        venderQualidade[cx.dataset.q] = cx.checked; persistir();
        status(cx.dataset.q === 'classe' ? `venda: itens da sua classe não marcados como piores ${cx.checked ? 'são vendidos (menos os melhores)' : 'ficam guardados'}` : `venda: itens com ${cx.dataset.q === 'mais' ? '+' : '★'} ${cx.checked ? 'são vendidos' : 'ficam guardados'}`);
      });
    }
    el('[data-a="zerar"]').addEventListener('click', () => {
      if (!confirm('Zerar todos os contadores?')) return;
      Object.assign(stats, { baus: 0, bausSessao: 0, vendidos: 0, ouro: 0, chaves: 0, espolios: 0, marcas: 0, doados: 0, masmorras: 0, vitorias: 0, derrotas: 0, chefes: 0 }); persistir(); render();
    });

    // ---------- navegação ----------
    // Sai de telas internas (Comerciante, Tom...) clicando em "voltar"
    async function sairDeSubtelas() {
      for (let i = 0; i < 4; i++) {
        const voltar = $$('.botao-voltar').find(visivel);
        if (!voltar) return;
        voltar.click();
        await sleep(400);
      }
    }

    // ----- estado do herói (cabeçalho: "Mago · Nv. 44 · Caçando" / "· Masmorra" / "· Na cidade") -----
    const infoCabecalho = () => $('.cabecalho__info')?.innerText.replace(/\s+/g, ' ') || '';
    const meuNivel = () => numero((infoCabecalho().match(/Nv\.\s*(\d+)/) || [])[1]);
    // o que vem depois do nível: "Caçando", "Masmorra", "Na cidade"...
    const estadoTxt = () => (infoCabecalho().match(/Nv\.\s*\d+\s*·\s*([^\d]+?)\s+\d/) || [])[1] || '';
    const estaCacando = () => /Caçando/i.test(estadoTxt());
    const estaNaCidade = () => /Na cidade/i.test(estadoTxt());
    // masmorra ou luta com chefe em andamento (não mexer em nada)
    const emLuta = () => /masmorra|lutando|luta/i.test(document.title) || /Masmorra|Lut|Chefe|Combate|Desafio/i.test(estadoTxt());
    // fora da caça e fora da cidade (usado só enquanto espera uma luta que o bot começou)
    const foraDaRotina = () => !!estadoTxt() && !estaCacando() && !estaNaCidade();
    const lugarAtual = () => ($('.barra-lugar')?.innerText.split('\n')[0] || '').trim();
    // fica na área do contrato até a luta estar liberada (abates + espólios da área)
    const manualAtiva = () => !!(escolhaManual && Date.now() < escolhaManual.ate);
    const areaFixaAtiva = () => !!CONFIG.areaFixa;
    // o contrato só leva o herói para a área do chefe com o módulo Contratos ligado (desligado, o contrato aberto no jogo não mexe na caça)
    const contratoDaCaca = () => (tarefas.contrato.ligada && contrato && !contrato.lutaPronta && contrato.area ? contrato : null);
    const areaAlvo = () => (manualAtiva() && escolhaManual.area) || contratoDaCaca()?.area || (areaFixaAtiva() ? ((CONFIG.areaFixaMissoes && areaExtra()) || CONFIG.areaFixa) : (areaExtra() || areaDoNivel() || areaCaca));
    // contrato ativo esperando abates/espólios: vai caçar na área do chefe, mesmo se você estiver na cidade
    const cacaDoContrato = () => !manualAtiva() && !!contratoDaCaca();
    const precisaTrocarArea = () => {
      if (paradoPorVida || !areaAlvo() || foraDaRotina()) return false;
      if (Date.now() - trocaDeFora < PAUSA_TROCA_FORA) return false; // outro aparelho trocou há pouco: não briga com ele
      if (tarefas.chave.ligada && !faltaChaveLida && Date.now() - inicioFaltaChave < 60000 && !cacaDoContrato()) return false; // espera saber o que falta para a chave (evita ir e voltar ao ligar)
      if (cacaDoContrato()) return !(estaCacando() && lugarAtual() === contrato.area);
      if (CONFIG.cacarSempre && estaNaCidade() && naCidadeDesde && Date.now() - naCidadeDesde > 2 * 60000) return true; // parado na cidade
      if (tarefas.chave.ligada && faltaChave?.area && !manualAtiva() && estaNaCidade() && naCidadeDesde && Date.now() - naCidadeDesde > 2 * 60000) return true; // 🗝️ bot de chaves: sai da cidade para caçar o espólio que falta
      if (Date.now() - fimTarefaBot < 20000) return false; // acabou de trocar pelo servidor: a tela do jogo leva uns segundos para mostrar
      return estaCacando() && lugarAtual() !== areaAlvo();
    };

    // você trocou de área sozinho (o bot não estava fazendo nada): vale a sua escolha por um tempo
    function verTrocaManual() {
      const lugar = estaCacando() ? lugarAtual() : '';
      if (!lugar) return;
      if (!ultimoLugarVisto) { ultimoLugarVisto = lugar; return; }
      if (lugar === ultimoLugarVisto) return;
      if (Date.now() - trocaDaqui > 30000) { // ninguém nesta aba pediu a troca
        const de = ultimoLugarVisto; ultimoLugarVisto = lugar; trocaDeFora = Date.now();
        status(`⚠️ a área mudou de ${de} para ${lugar} sem pedido desta aba: foi outro navegador ou aparelho nesta conta (outro bot aberto neste personagem?) · o bot não troca de área por ${PAUSA_TROCA_FORA / 60000} min`);
        if (Date.now() - avisouFora > 30 * 60000) { avisouFora = Date.now(); avisar('⚠️ Outro bot nesta conta?', `A área mudou para ${lugar} por fora desta aba. Deixe o bot aberto em um lugar só para cada personagem.`); }
        return;
      }
      const foiVoce = !ocupado && Date.now() - fimTarefaBot > 15000 && Date.now() - ultimoCliqueVoce < 120000; // sem clique seu: não é escolha sua (pode ser outro bot)
      ultimoLugarVisto = lugar;
      if (!foiVoce || !(CONFIG.areaManualMin > 0)) return;
      escolhaManual = { area: lugar, ate: Date.now() + CONFIG.areaManualMin * 60000 };
      if (lugar !== contratoDaCaca()?.area && lugar !== areaExtra() && !areasDeChave.has(lugar)) { areaCaca = lugar; areaDoBot = null; } // vira a sua área de caça (área de chave não vira)
      persistir(); status(`área escolhida por você: ${lugar} — o bot fica aqui por ${CONFIG.areaManualMin} min`);
    }
    // guarda a área onde você caça normalmente (se não for a área do contrato)
    function lembrarAreaDeCaca() {
      verTrocaManual();
      if (!estaCacando()) return;
      const lugar = lugarAtual();
      if (!lugar) return;
      if (tarefas.chave.ligada && !faltaChaveLida) return;  // ainda não sabe a área da chave (logo depois de ligar)
      if (!areaCaca) { areaCaca = lugar; persistir(); return; }
      if (lugar === contratoDaCaca()?.area || lugar === areaExtra() || lugar === areaDoBot || areasDeChave.has(lugar) || (tarefas.contrato.ligada && chefesConhecidos.some((c) => c.ativa && c.area === lugar))) return; // área de contrato de chefe (ou para onde o bot levou) não vira área de caça
      if (lugar !== areaCaca) { areaCaca = lugar; persistir(); }
    }

    // clica nos avisos "Antes de entrar" (Continuar → Entrar/Lutar)
    async function confirmarAvisos() {
      // o aviso "Antes de entrar" pode levar alguns segundos para aparecer (e entre um passo e outro)
      for (let i = 0; i < 5; i++) {
        const aviso = await esperar(() => $$('.aviso-novidades').find(visivel), i === 0 ? 8000 : 4000);
        if (!aviso) return;
        const ok = $$('button', aviso).filter(visivel)
          .find((b) => !b.classList.contains('botao--secundario') && /^(Continuar|Entrar|Lutar|Enfrentar|Começar|Confirmar|Trocar)$/i.test(b.innerText.trim()));
        if (!ok) return;
        const antes = aviso.innerText;
        ok.click();
        // espera o aviso sumir ou mudar de passo, para não clicar duas vezes no mesmo
        await esperar(() => { const a = $$('.aviso-novidades').find(visivel); return !a || a.innerText !== antes; }, 4000);
        await sleep(300);
      }
    }

    // fecha a tela de resultado ("Você venceu") e o resumo "Enquanto você estava fora"
    async function fecharResultados() {
      for (let i = 0; i < 4; i++) {
        const b = $$('.tela__conteudo button, .aviso-novidades button').filter(visivel)
          .find((x) => /^(Fechar|Continuar)$/i.test(x.innerText.trim()));
        if (!b) return;
        b.click();
        await sleep(700);
      }
    }

    // espera a masmorra/luta começar e terminar; devolve o texto do resultado
    async function esperarLuta() {
      const rodando = () => emLuta() || foraDaRotina();
      const comecou = await esperar(rodando, 10000);
      if (!comecou) throw new Error('a luta não começou');
      const fim = Date.now() + CONFIG.lutaMaxMin * 60000;
      while (rodando() && Date.now() < fim) await sleep(3000);
      if (rodando()) throw new Error('a luta passou do tempo máximo');
      await sleep(1500);
      return textoTela() || document.body.innerText;
    }

    // 📡 ações pelo servidor: as mesmas chamadas que os botões do jogo fazem (sem abrir telas)
    async function postJogo(caminho, corpo) {
      const id = idPersonagem();
      if (!id) throw new Error('herói não identificado');
      const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/${caminho}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: corpo ? JSON.stringify(corpo) : undefined });
      const j = await r.json().catch(() => null);
      estadoJogo = null; // o estado do herói mudou
      if (!r.ok) throw new Error(j?.error?.message || j?.message || `o jogo recusou (${r.status})`);
      return j;
    }
    const getJogo = (caminho) => { const id = idPersonagem(); return id ? lerJson(`/api/v1/personagens/${encodeURIComponent(id)}/${caminho}`) : Promise.resolve(null); };
    // espera a masmorra/luta que o bot começou pelo servidor terminar (naDungeon volta a false)
    async function esperarDungeonPelaApi() {
      const fim = Date.now() + CONFIG.lutaMaxMin * 60000;
      await sleep(4000);
      for (;;) {
        const p = (await lerEstadoDoJogo(0).catch(() => null))?.personagem;
        if (p && !p.naDungeon) return p;
        if (Date.now() > fim) throw new Error('a luta passou do tempo máximo');
        await sleep(5000);
      }
    }
    // 📡 caça na área pelo servidor (caca/sair + caca/iniciar, como o botão "Trocar para esta área").
    // false = não deu para saber o id da área (usa a tela); erro do jogo = exceção com a mensagem dele.
    async function cacarPelaApi(alvo) {
      const area = (await lerCatalogo().catch(() => null))?.areas?.find((a) => a.nome === alvo);
      if (!area) return false;
      const est = await lerEstadoDoJogo(0);
      const p = est?.personagem;
      if (!p) return false;
      if (p.naDungeon || est.caca?.dungeon) throw new Error('o herói está numa masmorra/luta');
      if (est.caca && !est.caca.dungeon && est.caca.areaId === area.id) return true;
      if (est.caca) await postJogo('caca/sair');
      const j = await postJogo('caca/iniciar', { areaId: area.id });
      if (j?.caca?.areaId !== area.id) throw new Error(`o jogo não começou a caça em ${alvo}`);
      return true;
    }

    // põe o herói caçando na área certa (área do contrato ou a sua de sempre)
    async function garantirCaca() {
      const alvo = areaAlvo();
      await fecharResultados();
      if (!alvo) { retomarCaca = false; persistir(); return; }
      if (await cacarPelaApi(alvo)) {
        retomarCaca = false; areaDoBot = alvo === areaCaca ? null : alvo; ultimoLugarVisto = alvo; persistir();
        if (lugarAtual() !== alvo) status(`caçando em ${alvo}`);
        return;
      }
      if (estaCacando() && lugarAtual() === alvo) { retomarCaca = false; persistir(); return; }
      g('aba-mapa')?.click();
      await sleep(400);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(g('aba-mapa-caca'))))) throw new Error('mapa não abriu');
      g('aba-mapa-caca').click();
      await sleep(500);
      await esperar(() => $$('.card-area').some(visivel), 3000); guardarAreasDoMapa();
      const card = await esperar(() => $$('.card-area').find((c) => visivel(c) && $('.card-area__nome', c)?.innerText.trim() === alvo));
      if (!card) throw new Error(`área "${alvo}" não encontrada no mapa`);
      card.click();
      // parado: "Iniciar caça"; já caçando em outra área: "Trocar para esta área"
      const iniciar = await esperar(() => [g('iniciar-caca'), g('trocar-area')].find(clicavel) || null);
      if (!iniciar) throw new Error('botão de caçar nesta área não apareceu');
      iniciar.click();
      await sleep(1200);
      await confirmarAvisos();
      if (await esperar(() => estaCacando() && lugarAtual() === alvo, 5000)) {
        retomarCaca = false; areaDoBot = alvo === areaCaca ? null : alvo; persistir();
        status(`caçando em ${alvo}`);
      } else throw new Error(`não consegui caçar em ${alvo}`);
    }

    async function abrirMochila() {
      g('aba-mochila')?.click();
      await sleep(500);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(g('atalho-tom'))))) throw new Error('mochila não abriu');
    }

    // ---------- 📡 leituras pelo servidor (as mesmas consultas que o jogo faz; só leitura) ----------
    // Evitam abrir telas só para olhar. Se uma consulta falhar, quem chamou lê a tela como antes.
    let estadoJogo = null, estadoJogoEm = 0, catalogoJogo = null;
    async function lerJson(url) {
      const r = await fetch(url, { credentials: 'include' });
      return r.ok ? r.json() : null;
    }
    // estado do herói (mochila, diária, tarefas, Grupo…): /personagens/{id}/caca, guardado por alguns segundos
    async function lerEstadoDoJogo(maxIdadeMs = 15000) {
      if (estadoJogo && Date.now() - estadoJogoEm < maxIdadeMs) return estadoJogo;
      const id = idPersonagem();
      if (!id) return null;
      const j = await lerJson(`/api/v1/personagens/${id}/caca`);
      if (!j?.personagem) return null;
      estadoJogo = j; estadoJogoEm = Date.now();
      try { calcularFaltaChave(j.personagem); } catch (e) { console.error('[bot-calibia]', e); }
      try { mochilaPeloServidor(j.personagem); } catch (e) { console.error('[bot-calibia]', e); }
      try { amostrarCaca(j); } catch (e) { console.error('[bot-calibia]', e); }
      return j;
    }
    // catálogo do jogo (áreas com nome e níveis): não muda durante a sessão
    async function lerCatalogo() {
      if (!catalogoJogo) { const j = await lerJson('/api/v1/catalogo'); if (Array.isArray(j?.areas)) catalogoJogo = j; }
      return catalogoJogo;
    }
    const nomeDaArea = (id) => catalogoJogo?.areas?.find((a) => a.id === id)?.nome || null;

    // ---------- BAÚS ----------
    let abaAnterior = null, semBotao = 0, qtdIgnorada = null, ultimaVisita = 0, esperaBaus = 0;
    // 📡 em vez de abrir a Mochila de minuto em minuto, pergunta ao servidor (a mesma consulta que o jogo faz ao abrir)
    // se há baús; só vai à Mochila quando há. Se a consulta falhar, vai como antes.
    let bausApi = null, bausIgnorados = null, consultandoBaus = false, irNaMochila = false;
    async function contarBausPelaApi() {
      const bolsa = (await lerEstadoDoJogo(0))?.personagem?.bolsa;
      if (!bolsa || typeof bolsa !== 'object') return null;
      return Object.entries(bolsa).reduce((s, [k, q]) => s + (k.startsWith('bau-') && bauPermitido(k) ? (+q || 0) : 0), 0);
    }
    // 🎁 com algum baú desmarcado no painel, abre só os marcados, um tipo por vez, pela mesma chamada da tela do baú
    // (POST /personagens/{id}/baus/abrir {item}); o "Abrir todos" da Mochila abriria os desmarcados também.
    let abrindoBausApi = false;
    async function abrirBausPelaApi() {
      if (abrindoBausApi) return;
      abrindoBausApi = true; ultimaVisita = Date.now();
      try {
        const id = idPersonagem(), p = (await lerEstadoDoJogo(0))?.personagem;
        if (!id || !p?.bolsa || p.naDungeon) return;
        let n = 0;
        for (const [item, q0] of Object.entries(p.bolsa)) {
          if (!item.startsWith('bau-') || !(+q0 > 0) || !bauPermitido(item)) continue;
          for (let i = 0, resta = +q0; resta > 0 && i < 60; i++) {
            if (pausado || trocouHeroi) return;
            const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/baus/abrir`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify({ item }) });
            const j = await r.json().catch(() => null);
            if (!r.ok) { status(`baús: o jogo não abriu ${item}${j?.error?.message ? `: ${j.error.message}` : ` (${r.status})`}`); break; }
            const k = Math.max(1, j?.aberturas?.length || 0), depois = j?.personagem?.bolsa?.[item];
            n += k; resta = depois != null ? +depois || 0 : resta - k;
            await sleep(400);
          }
        }
        estadoJogo = null; bausApi = null;
        if (n) { stats.bausSessao += n; stats.baus += n; persistir(); render(); status(`abriu ${n} baú${n > 1 ? 's' : ''} (só os marcados)`); }
      } catch (e) { console.error('[bot-calibia]', e); status('erro (baús): ' + e.message); }
      finally { abrindoBausApi = false; }
    }
    function consultarBaus() {
      if (consultandoBaus) return;
      consultandoBaus = true; ultimaVisita = Date.now();
      contarBausPelaApi()
        .then((n) => {
          bausApi = n;
          if (n === null) irNaMochila = true;                  // não deu para saber: confere na Mochila
          else if (n !== bausIgnorados) { bausIgnorados = null; if (n > 0) irNaMochila = true; }
        })
        .catch(() => { bausApi = null; irNaMochila = true; })
        .finally(() => { consultandoBaus = false; });
    }

    function voltarAbaAnterior() {
      if (!abaAnterior) return;
      const aba = g(abaAnterior); abaAnterior = null;
      aba?.click();
    }

    function tickBaus() {
      if (ocupado || pausado || trocouHeroi || outraSessaoDesde || foraDoHorario() || emLuta() || Date.now() < esperaBaus || esperandoPresente()) return;
      if (abaAntesDoTom || emTom()) { abaAnterior = null; return; } // você está no Tom: não mexe na tela
      try {
        if (equiparDaAbertura()) return; // saiu algo melhor do baú: equipa em vez de fechar
        const fechar = g('fechar-abertura');
        if (clicavel(fechar)) { fechar.click(); return; }

        if (escolheBaus()) { // só os baús marcados: pela API, sem a Mochila (o badge conta também os desmarcados)
          if (Date.now() - ultimaVisita >= Math.min(CONFIG.checarMochilaACadaMs, 30000)) abrirBausPelaApi();
          return;
        }
        const abaMochila = g('aba-mochila');
        if (!abaMochila) return;
        const qtd = numero($('.nav__marca', abaMochila)?.textContent || 0);
        if (qtd !== qtdIgnorada) qtdIgnorada = null;
        const temBadge = qtd > 0 && qtdIgnorada === null;
        const naMochila = abaMochila.getAttribute('aria-current') === 'page';

        if (naMochila) {
          ultimaVisita = Date.now();
          const abrir = $('[data-guia="abrir-todos"], .mochila__abrir-baus');
          if (clicavel(abrir)) {
            const n = numero(abrir.textContent) || 1;
            abrir.click();
            esperaBaus = Date.now() + 3500; // o botão ainda aparece por um instante: não conta 2x
            stats.bausSessao += n; stats.baus += n; bausApi = null; bausIgnorados = null; persistir(); render();
            status(`abriu ${n} baú${n > 1 ? 's' : ''}`);
            semBotao = 0;
            return;
          }
          if (temBadge && ++semBotao < CONFIG.tentativasSemBotao) return;
          if (temBadge) qtdIgnorada = qtd;
          if (bausApi) bausIgnorados = bausApi; // o servidor conta baús que a Mochila não deixa abrir: não volta por eles
          semBotao = 0;
          voltarAbaAnterior();
          return;
        }

        if (temBadge || irNaMochila) {
          irNaMochila = false;
          abaAnterior = abaAtual();
          abaMochila.click();
          return;
        }
        if (Date.now() - ultimaVisita >= CONFIG.checarMochilaACadaMs) consultarBaus();
      } catch (e) { console.error('[bot-calibia]', e); status('erro (baús): ' + e.message); }
    }

    // ---------- CHAVE DO DESERTO ----------
    async function abrirTelaDaChave(nome = CONFIG.masmorra) {
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-masmorras'))))) throw new Error('Tom não abriu');
      g('servico-masmorras').click();
      const linha = await esperar(() => $$('.linha-encomenda').find((l) => visivel(l) && $('.linha-encomenda__nome', l)?.innerText.trim() === nome));
      if (!linha) throw new Error(`"${nome}" não encontrada no Tom`);
      linha.click();
      if (!(await esperar(() => visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('tela da chave não abriu');
      await sleep(300);
    }

    function lerTelaDaChave() {
      const tela = textoTela();
      const naMochila = (tela.match(/na mochila:\s*(\d+)/) || [])[1];
      const pedidos = [...tela.matchAll(/(\d+)\/(\d+)\s*\n\s*na mochila/g)];
      const entregues = pedidos.filter((m) => m[1] === m[2]).length;
      return {
        chaves: naMochila != null ? +naMochila : null,
        progresso: pedidos.length ? `${entregues}/${pedidos.length}` : '—',
      };
    }

    // faz as chaves de todas as masmorras marcadas (janela das Chaves)
    let chaveSo = null; // escolhida na janela do Tom: entrega só essa
    async function fazerChave() {
      const alvos = chaveSo ? [chaveSo] : masmorrasChave.length ? masmorrasChave : [CONFIG.masmorra];
      chaveSo = null;
      const msgs = [];
      for (const nome of alvos) {
        try { msgs.push(await fazerChaveDe(nome)); } catch (e) { msgs.push(`${nome}: ${e.message}`); }
      }
      status(msgs.join(' · '));
    }

    async function fazerChaveDe(nome) {
      // 📡 nada na mochila do que falta entregar: nem abre o Tom
      const p = await sincronizarChavesAgora().catch(() => null);
      if (chaveTemEntrega(nome, p) === false && faltaChaveSemArea?.masmorra !== nome) {
        const m = masmorrasConhecidas.find((x) => x.nome === nome);
        return `${nome.replace(/^(Masmorra d[aoe]s? |Ruínas de |Salões dos |Torre d[oa] |Cidadela d[oa] )/, '')}: nada para entregar (${m ? `${m.entregues}/${m.total}` : '—'})`;
      }
      // 📡 entrega pelo servidor (o botão "Entregar" da tela da chave); a tela só quando falta aprender a área de um espólio
      const did = idApiDaMasmorra(nome) || (await carregarFichaDoJogo().catch(() => null))?.dungeons?.find((d) => d.nome === nome)?.id;
      if (did && p && faltaChaveSemArea?.masmorra !== nome) return entregarChavePelaApi(nome, did, p);
      status(`indo no Tom (${nome})…`);
      await abrirTelaDaChave(nome);
      try { guardarAreasDaTelaDaChave(nome); } catch (e) { console.error('[bot-calibia]', e); }
      let info = lerTelaDaChave();
      const chavesAntes = info.chaves;
      let entregas = 0;

      for (let i = 0; i < 20; i++) {
        const botao = $('.bancada__acao', telaAtual() || document);
        if (!clicavel(botao) || botao.classList.contains('botao--falta')) break;
        botao.click();
        entregas++;
        await sleep(1200);
        // fecha qualquer janela de "chave pronta"
        if (clicavel(g('fechar-abertura'))) { g('fechar-abertura').click(); await sleep(500); }
        // se a tela saiu da chave, volta pra ela
        if (!visivel($('.bancada__acao', telaAtual() || document))) await abrirTelaDaChave(nome);
      }

      info = lerTelaDaChave();
      const feitas = chavesAntes != null && info.chaves != null ? Math.max(0, info.chaves - chavesAntes) : 0;
      stats.chaves += feitas;
      if (nome === CONFIG.masmorra) { stats.chavesNaMochila = info.chaves; stats.progresso = info.progresso; }
      persistir();
      // volta pra lista: a janela das Chaves lê as quantidades atualizadas
      $$('.botao-voltar').find(visivel)?.click();
      await sleep(500);
      lerTelaChaves();

      const curto = nome.replace(/^(Masmorra d[aoe]s? |Ruínas de |Salões dos |Torre d[oa] |Cidadela d[oa] )/, '');
      if (feitas) return `${curto}: fez ${feitas} chave${feitas > 1 ? 's' : ''} 🗝️`;
      if (entregas) return `${curto}: entregou ${entregas}x (${info.progresso})`;
      return `${curto}: nada para entregar (${info.progresso})`;
    }

    async function entregarChavePelaApi(nome, did, p) {
      const curto = nome.replace(/^(Masmorra d[aoe]s? |Ruínas de |Salões dos |Torre d[oa] |Cidadela d[oa] )/, '');
      const itemChave = fichaJogo?.dungeons?.find((d) => d.id === did)?.chave?.id || itemDaChave(masmorrasConhecidas.find((m) => m.nome === nome));
      const antes = +p.bolsa?.[itemChave] || 0;
      status(`🗝️ entregando ao Tom (${curto})…`);
      let entregas = 0, ultimo = JSON.stringify([p.dungeons?.[did]?.encomenda, antes]), depois = p, erro = '';
      for (let i = 0; i < 20; i++) {
        let j;
        try { j = await postJogo(`dungeons/${encodeURIComponent(did)}/encomenda`); } catch (e) { erro = e.message; break; }
        depois = j?.personagem || j || depois;
        const agora = JSON.stringify([depois?.dungeons?.[did]?.encomenda, +depois?.bolsa?.[itemChave] || 0]);
        if (agora === ultimo) break; // nada mudou: não há mais o que entregar
        ultimo = agora; entregas++;
        if (chaveTemEntrega(nome, depois) === false) break;
        await sleep(600);
      }
      const pAtual = (await lerEstadoDoJogo(0).catch(() => null))?.personagem || depois;
      sincronizarChaves(pAtual);
      const qtd = +pAtual?.bolsa?.[itemChave] || 0, feitas = Math.max(0, qtd - antes);
      stats.chaves += feitas;
      const m = masmorrasConhecidas.find((x) => x.nome === nome);
      if (nome === CONFIG.masmorra) { stats.chavesNaMochila = qtd; if (m) stats.progresso = `${m.entregues}/${m.total}`; }
      persistir();
      const prog = m ? `${m.entregues}/${m.total}` : '—';
      if (feitas) return `${curto}: fez ${feitas} chave${feitas > 1 ? 's' : ''} 🗝️`;
      if (entregas) return `${curto}: entregou (${prog})`;
      return `${curto}: nada para entregar (${erro || prog})`;
    }

    // ---------- VENDA ----------
    const CLASSES = ['guerreiro', 'arqueiro', 'mago'];
    const TIPOS_DE_CLASSE = ['arma', 'escudo', 'aljava', 'livro'];
    const minhaClasse = () => {
      const m = document.body.innerText.match(/(Guerreir[oa]|Arqueir[oa]|Mag[oa])\s*·\s*Nv/i);
      return m ? m[1].toLowerCase().replace(/a$/, 'o') : null;
    };

    let ultimoAberto = null;

    // Lê cada tipo de equipamento na mochila: veredito, tipo, classe, nível e quantidade
    async function lerEquipamentos() {
      ultimoAberto = null;
      await carregarFichaDoJogo().catch(() => null); // tipo, classe e nível vêm da lista de itens do próprio jogo
      g('categoria-mochila-equipamentos')?.click();
      await sleep(400);
      const elementos = $$('.mochila__item[data-guia^="item-"]').filter(visivel);
      const copias = {};
      for (const e of elementos) { const n = e.getAttribute('data-guia').slice(5); copias[n] = (copias[n] || 0) + 1; }

      const classeDoHeroi = minhaClasse();
      const itens = [];
      for (const nome of Object.keys(copias)) {
        const item = g('item-' + nome);
        if (!visivel(item)) continue;
        item.click();
        ultimoAberto = nome; // o item aberto perde o data-guia (vira --selecionado)
        await sleep(250);
        const veredito = g('veredito');
        const painelItem = veredito?.closest('.detalhe-item') || $('.detalhe-item');
        const texto = painelItem?.innerText || '';
        const linhaTipo = ($('.detalhe-item__texto', painelItem || document)?.innerText.split('\n')[1] || '').toLowerCase();
        // palavra inteira: "Armadura" não pode contar como "Arma"
        const primeiraPalavra = linhaTipo.trim().split(/[\s·]+/)[0];
        let tipo = TIPOS_DE_CLASSE.includes(primeiraPalavra) ? primeiraPalavra : null;
        let classe = (texto.match(/só para (guerreiro|arqueiro|mago)/i) || [])[1]?.toLowerCase() || null;
        if (!classe && tipo && veredito && !veredito.classList.contains('detalhe-item__veredito--classe')) classe = classeDoHeroi;
        let nivel = numero((texto.match(/Nível\s*(\d+)/) || [])[1]);
        const def = defDoItem(nome); // dados do jogo (não dependem do texto da tela): preferidos quando existem
        if (def?.slot) {
          tipo = TIPOS_DE_CLASSE.includes(def.tipo) ? def.tipo : null;
          classe = def.classes?.length === 1 ? def.classes[0] : null;
          if (def.nivel) nivel = def.nivel;
        }
        const mais = numero((nome.match(/\+(\d+)/) || [])[1]);
        const grau = numero((nome.match(/\*(\d+)/) || [])[1]);
        itens.push({
          nome,
          melhor: !!veredito && veredito.classList.contains('detalhe-item__veredito--melhor'),
          titulo: $('.detalhe-item__nome', painelItem || document)?.innerText.trim() || '',
          copias: copias[nome],
          base: !!veredito && (CONFIG.vereditosParaVender.some((c) => veredito.classList.contains(c)) || (venderQualidade.classe && !veredito.classList.contains('detalhe-item__veredito--melhor') && !/melhor/i.test(veredito.innerText))) && clicavel(g('destino-comerciante')),
          precoCom: numero((gv('destino-comerciante')?.innerText.match(/([\d.]+)\s*de ouro/) || [])[1]),
          precoMerc: numero((gv('destino-mercado')?.innerText.match(/([\d.]+)\s*de ouro/) || [])[1]),
          vendivel: !!veredito && (CONFIG.vereditosParaVender.some((c) => veredito.classList.contains(c)) || (venderQualidade.classe && !veredito.classList.contains('detalhe-item__veredito--melhor') && !/melhor/i.test(veredito.innerText))) && clicavel(g('destino-comerciante'))
            && (!mais || venderQualidade.mais) && (!grau || venderQualidade.grau),
          tipo, classe, mais, grau, nivel,
        });
      }
      return itens;
    }

    // Decide o que vender, reservando itens de classe para a chave (os de menor nível)
    function decidirVenda(itens) {
      const reservados = new Set();
      for (const i of itens) if (nuncaVender(i.titulo)) reservados.add(i.nome); // 🛡️ lista "nunca vende"
      if (!venderChave && CONFIG.reservaPorClasse > 0) {
        for (const classe of CLASSES) {
          const daClasse = itens
            .filter((i) => i.vendivel && i.tipo && i.classe === classe && i.nivel >= 10) // travados/selados não contam
            .sort((a, b) => a.nivel - b.nivel);
          let guardados = 0;
          for (const i of daClasse) {
            if (guardados >= CONFIG.reservaPorClasse) break;
            reservados.add(i.nome);
            guardados += i.copias;
          }
        }
      }
      return {
        vender: itens.filter((i) => i.vendivel && !reservados.has(i.nome) && !guardarParaOficina(i)).map((i) => i.nome),
        reservados: [...reservados],
      };
    }

    async function vender() {
      status('analisando equipamentos…');
      await abrirMochila();
      let itens = await lerEquipamentos();
      if (CONFIG.equiparMelhor && itens.some((i) => i.melhor)) {
        try { if (await equiparMelhores(itens)) { await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); status('equipar: ' + e.message); await sairDeSubtelas(); await abrirMochila(); itens = await lerEquipamentos(); }
      }
      if (CONFIG.equiparJoias) {
        try { if (await equiparJoias()) { await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); status('anel/amuleto: ' + e.message); }
      }
      if (CONFIG.anunciarMercado) {
        try { if (await anunciarNoMercado(itens)) { await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); status('mercado: ' + e.message); await sairDeSubtelas(); await abrirMochila(); itens = await lerEquipamentos(); }
      }
      if (CONFIG.anunciarMercado && CONFIG.mercadoBaixarHoras > 0 && ofertasBot.length && Date.now() - revisouPrecos > 6 * 3600000) {
        revisouPrecos = Date.now(); persistir();
        try { await revisarPrecos(); } catch (e) { console.error('[bot-calibia]', e); status('mercado: ' + e.message); await sairDeSubtelas(); }
        await abrirMochila(); itens = await lerEquipamentos();
      }
      if (CONFIG.desmancharSobras || CONFIG.forjarSobras) {
        try { if (await cuidarDaOficina(itens)) { await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); status('ferreiro: ' + e.message); await sairDeSubtelas(); await abrirMochila(); itens = await lerEquipamentos(); }
      }
      let txtGuarda = '';
      if (colecoesAuto.length) {
        try { const r = await entregarNasColecoes(itens); if (r.qtd) { txtGuarda = r.msg + ' · '; await abrirMochila(); itens = await lerEquipamentos(); } }
        catch (e) { console.error('[bot-calibia]', e); txtGuarda = 'guarda-roupa: ' + e.message + ' · '; }
      }
      const { vender: lista, reservados } = decidirVenda(itens);
      const naOficina = itens.filter((i) => guardarParaOficina(i) && !reservados.includes(i.nome)).reduce((s, i) => s + i.copias, 0);
      if (!lista.length) { status(`${txtGuarda}nada para vender${reservados.length ? ` (${reservados.length} guardado(s) p/ chave)` : ''}${naOficina ? ` · ${naOficina} sobra(s) guardada(s) p/ o Ferreiro` : ''}`); return; }

      // 📡 vende pelo servidor, a mesma chamada que a tela do Comerciante faz (POST /comercio/vender {itens:[{item, quantidade}]}).
      // Vende só os ids da lista, na quantidade que a mochila tem de verdade (lida da API), e nunca os travados.
      const id = idPersonagem();
      const p = (await lerEstadoDoJogo(0))?.personagem;
      if (!id || !p?.bolsa) throw new Error('não deu para ler a mochila pela API');
      if (p.naDungeon) { status('venda: na masmorra não dá — vendo quando sair'); return; }
      const travados = new Set(p.itensTravados || []);
      const pedido = lista.map((n) => ({ item: n, quantidade: Math.min(itens.find((x) => x.nome === n)?.copias || 1, +p.bolsa[n] || 0) }))
        .filter((x) => x.quantidade > 0 && !travados.has(x.item));
      if (!pedido.length) { status(txtGuarda + 'nada para vender (a mochila mudou)'); return; }
      const ouroAntes = +p.ouro || 0;
      const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/comercio/vender`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify({ itens: pedido }) });
      const j = await r.json().catch(() => null);
      estadoJogo = null; // a mochila mudou
      if (!r.ok) throw new Error('o jogo recusou a venda' + (j?.error?.message ? `: ${j.error.message}` : ` (${r.status})`));
      const depois = j?.personagem || j;
      const qtdItens = pedido.reduce((t, x) => t + x.quantidade, 0);
      const totalOuro = Number.isFinite(+depois?.ouro) ? Math.max(0, +depois.ouro - ouroAntes) : 0;
      stats.vendidos += qtdItens; stats.ouro += totalOuro; persistir();
      status(`${txtGuarda}vendeu ${qtdItens} ite${qtdItens > 1 ? 'ns' : 'm'} por ${fmt(totalOuro)} de ouro`);
    }

    // ---------- ESPÓLIOS PRO TOM ----------
    // Raridade vem da linha: "Raro · 20 na mochila", "Incomum · 7 na mochila" ou só "33 na mochila" (comum)
    function lerLinhaEspolio(linha) {
      const nome = $('.linha-espolio__nome', linha)?.innerText.trim() || '';
      const sub = $('.linha-espolio__sub', linha)?.innerText.trim() || '';
      const travado = /Travado/i.test(sub) || !$('.linha-espolio__preco', linha);
      const raridade = /^Raro/i.test(sub) ? 'raro' : /^Incomum/i.test(sub) ? 'incomum' : 'comum';
      const qtd = numero((sub.match(/(\d[\d.]*)\s*na mochila/) || [])[1]);
      return { linha, nome, raridade, qtd, travado };
    }

    // o que o bot nunca vende nem doa sozinho: os protegidos, os do contrato, as entregas do Grupo e os espólios das chaves
    const protegidosDoBot = () => new Set([...CONFIG.espoliosProtegidos, ...(contrato?.espolios || []), ...grupoEntregas(), ...espoliosDasChaves(), ...espoliosDeTodasAsChaves(), ...itensDasRecompensasSeguidas()].map((n) => String(n).toLowerCase()));
    // 📡 vende ao Tom pelo servidor, a mesma chamada que a tela dele faz (POST /tom/vender {itens:[{item, quantidade}]}).
    // A raridade vem da lista de itens do jogo; os protegidos são comparados pelo id e pelo nome do jogo.
    // Devolve null se não deu para usar a API (aí vende pela tela, como antes).
    async function venderEspoliosPelaApi(permitidas, soSimular) {
      const F = await carregarFichaDoJogo().catch(() => null);
      const id = idPersonagem();
      if (!F?.R || !F.especialDoTom || !id) return null;
      const p = (await lerEstadoDoJogo(0).catch(() => null))?.personagem;
      if (!p?.bolsa) return null;
      if (p.naDungeon) { status('espólios: na masmorra não dá — vendo quando sair'); return []; }
      const R = F.R, travados = new Set(p.itensTravados || []), presos = p.mercado?.travados || {};
      const protegidos = protegidosDoBot();
      const alvos = [];
      for (const [item, q0] of Object.entries(p.bolsa)) {
        const d = R[item], qtd = (+q0 || 0) - (+presos[item] || 0);
        if (!d || d.tipo !== 'colecionavel' || qtd <= 0 || travados.has(item)) continue;
        try { if (F.especialDoTom(item)) continue; } catch { return null; }
        const raridade = d.raridade === 'raro' || d.raridade === 'incomum' ? d.raridade : 'comum';
        if (!raridades[raridade] || protegidos.has(item) || protegidos.has(String(d.nome || '').toLowerCase())) continue;
        alvos.push({ item, quantidade: qtd, nome: d.nome || item, raridade });
      }
      if (soSimular) return alvos.map((e) => `${e.nome} (${e.raridade}, ${e.quantidade})`);
      if (!alvos.length) { status(`espólios: nada para vender (${permitidas.join(', ')})`); return []; }
      const marcasAntes = +p.marcas || 0;
      const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/tom/vender`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify({ itens: alvos.map(({ item, quantidade }) => ({ item, quantidade })) }) });
      const j = await r.json().catch(() => null);
      estadoJogo = null; // a mochila mudou
      if (!r.ok) throw new Error('o Tom recusou a venda' + (j?.error?.message ? `: ${j.error.message}` : ` (${r.status})`));
      const depois = j?.personagem || j, qtdTotal = alvos.reduce((t, e) => t + e.quantidade, 0);
      const marcas = Number.isFinite(+depois?.marcas) ? Math.max(0, +depois.marcas - marcasAntes) : 0;
      stats.espolios += qtdTotal; stats.marcas += marcas; persistir();
      status(`vendeu ${fmt(qtdTotal)} espólios (${alvos.length} tipos) por ${fmt(marcas)} Marcas`);
      return [];
    }

    async function venderEspolios(soSimular = false) {
      const permitidas = Object.keys(raridades).filter((r) => raridades[r]);
      if (!permitidas.length) { status('espólios: nenhuma raridade marcada'); return; }

      // coleção ligada: doa antes, para a venda não levar o que falta na coleção
      if (tarefas.colecao.ligada && !soSimular) {
        try { await doarColecao(); } catch (e) { console.error('[bot-calibia]', e); status('coleção: ' + e.message); }
      }
      const pelaApi = await venderEspoliosPelaApi(permitidas, soSimular);
      if (pelaApi !== null) return pelaApi;
      await lerEstadoDoJogo(0).catch(() => null); // a lista dos espólios das Chaves vem do estado do jogo: lê de novo antes
      if (!estadoJogo?.personagem?.dungeons && (raridades.incomum || raridades.raro)) { status('espólios: não consegui ler as receitas das chaves — não vendo agora'); return; }
      status('indo vender espólios no Tom…');
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-vender'))))) throw new Error('Tom não abriu');
      g('servico-vender').click();
      if (!(await esperar(() => $$('.linha-espolio').some(visivel) && visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('tela de espólios não abriu');
      await sleep(300);

      const protegidos = [...CONFIG.espoliosProtegidos, ...(contrato?.espolios || []), ...grupoEntregas(), ...espoliosDasChaves(), ...espoliosDeTodasAsChaves()].map((n) => n.toLowerCase());
      const alvos = $$('.linha-espolio').filter(visivel).map(lerLinhaEspolio)
        .filter((e) => e.nome && !e.travado && raridades[e.raridade] && !protegidos.includes(e.nome.toLowerCase()));
      if (soSimular) return alvos.map((e) => `${e.nome} (${e.raridade}, ${e.qtd})`);
      if (!alvos.length) { status(`espólios: nada para vender (${permitidas.join(', ')})`); return; }

      for (const e of alvos) {
        if (!e.linha.classList.contains('linha-espolio--marcada')) { e.linha.click(); await sleep(120); }
      }
      await sleep(300);

      // conferência: só os alvos podem estar marcados
      const marcadas = $$('.linha-espolio--marcada').filter(visivel).map(lerLinhaEspolio);
      const nomesAlvo = new Set(alvos.map((e) => e.nome));
      const intrusos = marcadas.filter((m) => !nomesAlvo.has(m.nome));
      if (intrusos.length || marcadas.length !== alvos.length) {
        status(`espólios: conferência falhou (${marcadas.length}/${alvos.length}) — cancelado`);
        $$('button').find((b) => b.innerText.trim() === 'Desmarcar' && visivel(b))?.click();
        return;
      }
      const qtdTotal = marcadas.reduce((s, m) => s + m.qtd, 0);
      const marcas = numero($('.bancada__acao', telaAtual() || document).innerText);

      $('.bancada__acao', telaAtual() || document).click();
      const confirmar = await esperar(() => clicavel(g('confirmar-venda-tom')) && g('confirmar-venda-tom'));
      if (!confirmar) throw new Error('confirmação do Tom não apareceu');
      confirmar.click();
      await sleep(1200);

      stats.espolios += qtdTotal; stats.marcas += marcas; persistir();
      status(`vendeu ${fmt(qtdTotal)} espólios (${alvos.length} tipos) por ${fmt(marcas)} Marcas`);
    }

    // ---------- COLEÇÃO DE ESPÓLIOS DO TOM ----------
    // Doa ao Tom os espólios que a coleção ainda aceita (cada um conta para os troféus).
    // Nunca doa os protegidos (CONFIG.espoliosProtegidos) nem os que o contrato ainda pede.
    function lerLinhaColecao(linha) {
      const nome = $('.linha-espolio__nome', linha)?.innerText.trim() || '';
      const sub = $('.linha-espolio__sub', linha)?.innerText.trim() || '';
      return { linha, nome, travado: /Travado/i.test(sub), qtd: numero((sub.match(/(\d[\d.]*)\s*na mochila/) || [])[1]) };
    }

    // 📡 a Coleção só lista os espólios da mochila que ela ainda aceita (cada linha tem o id na imagem). Depois de cada
    // visita o bot guarda o que ela aceitou e o que ficou de fora; até a próxima, só volta ao Tom se aparecer na mochila
    // um espólio aceito (ou que ele nunca viu). A cada 6 h confere na tela de todo jeito.
    const idDaLinha = (linha) => ($('img', linha)?.getAttribute('src') || '').match(/\/itens\/([^/.]+)\.webp/)?.[1] || null;
    async function colecaoTemNovidade() {
      if (!colecaoVista || Date.now() - colecaoVista.quando > 6 * 3600000) return null;
      const bolsa = (await lerEstadoDoJogo(0).catch(() => null))?.personagem?.bolsa;
      if (!bolsa) return null;
      const fora = new Set(colecaoVista.fora);
      return Object.entries(bolsa).some(([id, q]) => q > 0 && !fora.has(id) && !(id in colecaoVista.aceitos && q <= colecaoVista.aceitos[id]));
    }
    async function guardarColecaoVista(idsAceitos) {
      const bolsa = (await lerEstadoDoJogo(0).catch(() => null))?.personagem?.bolsa;
      if (!bolsa || idsAceitos.includes(null)) { colecaoVista = null; persistir(); return; }
      const aceitos = Object.fromEntries(idsAceitos.map((id) => [id, bolsa[id] || 0]));
      colecaoVista = { aceitos, fora: Object.keys(bolsa).filter((id) => !(id in aceitos)), quando: Date.now() };
      persistir();
    }
    async function doarColecao(soSimular = false) {
      if (!soSimular && (await colecaoTemNovidade()) === false) { status('coleção: nada novo para doar'); return; }
      await lerEstadoDoJogo(0).catch(() => null); // as receitas das chaves (protegidas) vêm do estado do jogo
      status('coleção: indo no Tom…');
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-colecao'))))) throw new Error('Tom não abriu');
      g('servico-colecao').click();
      if (!(await esperar(() => visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('coleção não abriu');
      await sleep(400);

      const protegidos = [...CONFIG.espoliosProtegidos, ...(contrato?.espolios || []), ...grupoEntregas(), ...espoliosDasChaves(), ...espoliosDeTodasAsChaves()].map((n) => n.toLowerCase());
      const linhas = () => $$('[data-guia="colecao-espolio"]').filter(visivel);
      const lerAlvos = () => linhas().map(lerLinhaColecao).filter((e) => e.nome && !e.travado && !protegidos.includes(e.nome.toLowerCase()));
      if (soSimular) return lerAlvos().map((e) => `${e.nome} (${e.qtd})`);

      // cada doação do jogo para no próximo troféu (bronze, prata ou ouro) e o que sobra fica na mochila:
      // repete enquanto a coleção ainda aceitar o que sobrou (no máximo 3, uma por troféu)
      const doou = new Set();
      let total = 0, aviso = '';
      for (let vez = 0; vez < 3; vez++) {
        const alvos = lerAlvos();
        if (!alvos.length) break;
        for (const e of alvos) {
          if (!e.linha.classList.contains('linha-espolio--marcada')) { e.linha.click(); await sleep(150); }
        }
        await sleep(300);

        // conferência: só os alvos podem estar marcados
        const marcadas = $$('.linha-espolio--marcada').filter(visivel).map(lerLinhaColecao);
        const nomesAlvo = new Set(alvos.map((e) => e.nome));
        if (marcadas.length !== alvos.length || marcadas.some((m) => !nomesAlvo.has(m.nome))) {
          aviso = `conferência falhou (${marcadas.length}/${alvos.length}) — cancelado`;
          $$('button').find((b) => b.innerText.trim() === 'Desmarcar' && visivel(b))?.click();
          break;
        }
        const acao = $('.bancada__acao', telaAtual() || document);
        if (!acaoLivre(acao) || !/Doar/i.test(acao.innerText)) { aviso = `botão Doar indisponível (${acao?.innerText.trim() || '—'})`; break; }
        const qtd = numero(acao.innerText) || alvos.reduce((s, m) => s + m.qtd, 0);
        const progresso = () => linhas().map((l) => `${idDaLinha(l)} ${$('.linha-espolio__cada', l)?.innerText || ''}`).join('|'); // quanto cada um já tem na coleção
        const antes = progresso();

        acao.click();
        const confirmar = await esperar(() => clicavel(g('confirmar-doar')) && g('confirmar-doar'));
        if (!confirmar) throw new Error('confirmação da doação não apareceu');
        confirmar.click();
        if (!(await esperar(() => !g('confirmar-doar') && progresso() !== antes, 8000))) { aviso = 'o jogo não confirmou a doação'; break; }
        await sleep(400);

        total += qtd; alvos.forEach((e) => doou.add(e.nome));
        stats.doados += qtd; persistir();
      }
      if (!aviso) await guardarColecaoVista(linhas().map(idDaLinha)); // o que a coleção ainda aceita; com aviso, tenta de novo na próxima vez
      const resumo = total ? `doou ${fmt(total)} espólios (${doou.size} tipo${doou.size > 1 ? 's' : ''}) 🏆` : '';
      status(`coleção: ${[resumo, aviso].filter(Boolean).join(' · ') || 'nada para doar'}`);
    }

    // ---------- MASMORRA ----------
    // entra nas masmorras marcadas (janela das Masmorras), em rodízio, pulando as sem chave
    async function entrarMasmorra() {
      if (emLuta()) return;
      if (contrato?.lutaPronta) { status('masmorra: esperando a luta do chefe'); return; }
      await sincronizarChavesAgora().catch(() => null); // 📡 chaves na mochila agora (sem abrir o Tom)
      const nv = meuNivel();
      const marcadas = masmorrasEntrar.length ? masmorrasEntrar : [CONFIG.masmorraId];
      const ok = marcadas.filter((id) => {
        const d = dungeonsConhecidas.find((x) => x.id === id);
        const k = chavesDe(id);
        return (!d || (!d.fechada && d.nivel <= nv)) && (k === undefined || k > CONFIG.chavesDeReserva) && !masmorraEmPausa(id);
      });
      if (!ok.length) { status('masmorra: nenhuma marcada com chave'); return; }
      // 🗝️ uma chave marcada pede o espólio que esta masmorra dá (ex.: Selo do Deserto → Masmorra do Deserto): ela vem antes do rodízio
      const paraChave = masmorraParaChave((await lerEstadoDoJogo(15000).catch(() => null))?.personagem);
      const id = paraChave && ok.includes(paraChave.id) ? paraChave.id : ok[(ok.indexOf(ultimaMasmorra) + 1) % ok.length];
      if (paraChave && id === paraChave.id) status(`🗝️ masmorra: indo na ${dungeonsConhecidas.find((d) => d.id === id)?.nome || id} pelo ${nomeDoEspolio(paraChave.item)} (${paraChave.chave})`);
      ultimaMasmorra = id; persistir();
      await entrarNaMasmorra(id);
    }

    // 📡 masmorra pelo servidor: GET dungeons/{id}?modo= diz o motivo quando não dá (sem chave, sem Marcas, modo travado,
    // Domínio completo…); POST dungeons/{id}/entrar entra. A vitória vem do contador do próprio jogo (dungeons[id].vitorias).
    async function entrarNaMasmorra(id) {
      const did = String(id).replace(/^masmorra-/, '');
      const nomeM = dungeonsConhecidas.find((d) => d.id === id)?.nome || fichaJogo?.dungeons?.find((d) => d.id === did)?.nome || 'masmorra';
      const MODOS = ['normal', 'dificil', 'pesadelo'];
      const pref = MODOS.includes(modoDe(id)) ? modoDe(id) : 'normal', ip = MODOS.indexOf(pref);
      const ordem = [pref, ...MODOS.slice(ip + 1), ...MODOS.slice(0, ip).reverse()]; // o escolhido; se completo/travado, sobe; senão desce
      let modo = null, primeiroMotivo = '';
      for (const m of ordem) {
        const info = await getJogo(`dungeons/${encodeURIComponent(did)}${m === 'normal' ? '' : `?modo=${m}`}`).catch(() => null);
        if (!info) throw new Error('o jogo não respondeu sobre a masmorra');
        if (!info.motivo) { modo = m; break; }
        primeiroMotivo = primeiroMotivo || info.motivo;
        if (!/dom[ií]nio|modo|dif[ií]cil|pesadelo|libera|desbloque|complet/i.test(info.motivo)) break; // sem chave, sem Marcas, nível…: vale para todos os modos
      }
      if (!modo) { status(`masmorra (${nomeM}): ${primeiroMotivo || 'não dá para entrar agora'}`); return; }
      const p0 = (await lerEstadoDoJogo(0).catch(() => null))?.personagem;
      const itemChave = fichaJogo?.dungeons?.find((d) => d.id === did)?.chave?.id;
      const chaves = itemChave && p0?.bolsa ? +p0.bolsa[itemChave] || 0 : chavesDe(id);
      if (chaves !== undefined) { stats.chavesMasmorra = chaves; render(); }
      if (chaves !== undefined && chaves <= CONFIG.chavesDeReserva) { status(`masmorra: sem chaves (${chaves})`); return; }
      await pocoesAntesDaLuta(`da ${nomeM}`);
      const vitAntes = +p0?.dungeons?.[did]?.vitorias || 0;
      retomarCaca = true; persistir();
      await postJogo(`dungeons/${encodeURIComponent(did)}/entrar${modo === 'normal' ? '' : `?modo=${modo}`}`);
      status(`na ${nomeM} (${modo})…`); render();
      const p = await esperarDungeonPelaApi();
      stats.masmorras++;
      if (chaves !== undefined) stats.chavesMasmorra = Math.max(0, chaves - 1);
      sincronizarChaves(p);
      if ((+p.dungeons?.[did]?.vitorias || 0) > vitAntes) { stats.vitorias++; status(`masmorra: vitória na ${nomeM}! 🏆`); }
      else { stats.derrotas++; aposDerrota(id, modo); }
      persistir();
      await sleep(1500); await fecharResultados();
    }
    async function entrarNaMasmorraPelaTela(id) {
      g('aba-mapa')?.click();
      await sleep(400);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(gv('aba-mapa-dungeons'))))) throw new Error('mapa não abriu');
      let card = null;
      for (let tentativa = 0; tentativa < 2 && !card; tentativa++) {
        gv('aba-mapa-dungeons').click();
        card = await esperar(() => clicavel(gv(id)) && gv(id), 6000);
      }
      if (!card) throw new Error('masmorra não encontrada no mapa');
      card.click();
      const MODOS = ['normal', 'dificil', 'pesadelo'];
      let modo = MODOS.includes(modoDe(id)) ? modoDe(id) : 'normal';
      if (!(await esperar(() => visivel(gv('categoria-' + modo)) || visivel(gv('categoria-normal'))))) throw new Error('tela da masmorra não abriu');
      // modo ainda travado nesta masmorra: usa o maior liberado
      while (MODOS.indexOf(modo) > 0 && (!gv('categoria-' + modo) || gv('categoria-' + modo).classList.contains('categorias__item--travada'))) modo = MODOS[MODOS.indexOf(modo) - 1];
      // se o modo já deu todo o Domínio o jogo bloqueia ("Domínio completo · siga no Difícil"): sobe um modo
      for (let i = MODOS.indexOf(modo); i < MODOS.length; i++) {
        modo = MODOS[i];
        const aba = gv('categoria-' + modo);
        if (!aba || aba.classList.contains('categorias__item--travada')) { status(`masmorra: os modos liberados já deram todo o Domínio (${modo})`); return; }
        if (aba.getAttribute('aria-selected') !== 'true') { aba.click(); await sleep(500); }
        // espera o modo ficar selecionado e o botão dele aparecer (a tela troca com atraso)
        const acao = await esperar(() => {
          const a = $('.bancada__acao', telaAtual() || document);
          return aba.getAttribute('aria-selected') === 'true' && visivel(a) && a.innerText.trim() && a;
        }, 5000);
        if (!acao) throw new Error(`botão da masmorra não apareceu (${modo})`);
        if (!/Domínio completo/i.test(acao.innerText)) break;
      }
      const tela = await esperar(() => { const t = textoTela(); return /Gasta 1 ao entrar/.test(t) && t; }, 4000);
      if (!tela) throw new Error('não consegui ler as chaves da masmorra');
      const chaves = numero((tela.match(/Gasta 1 ao entrar\s*·\s*você tem (\d+)/) || [])[1]);
      const marcasTenho = numero((tela.match(/Marcas pagas ao entrar\s*·\s*você tem ([\d.]+)/) || [])[1]);
      const custo = numero((tela.match(/Chave d[aoe]s? [^\n]+ e (\d+)/) || [])[1]) || 60;
      stats.chavesMasmorra = chaves; render();
      if (chaves <= CONFIG.chavesDeReserva) { status(`masmorra: sem chaves (${chaves})`); return; }
      if (marcasTenho < custo) { status(`masmorra: Marcas insuficientes (${marcasTenho}/${custo})`); return; }

      const entrar = $('.bancada__acao', telaAtual() || document);
      if (!clicavel(entrar) || !/Entrar/.test(entrar.innerText)) { status(`masmorra: botão Entrar indisponível (${modo})`); return; }
      retomarCaca = true; persistir();
      entrar.click();
      await sleep(900);
      await confirmarAvisos();
      status(`na ${dungeonsConhecidas.find((d) => d.id === id)?.nome || 'masmorra'} (${modo})…`); render();

      const resultado = await esperarLuta();
      stats.masmorras++; stats.chavesMasmorra = chaves - 1;
      // a chave gasta: atualiza a contagem dessa masmorra (janela das Chaves/Masmorras)
      const kd = masmorrasConhecidas.find((x) => x.nome === dungeonsConhecidas.find((d) => d.id === id)?.nome);
      if (kd) kd.qtd = chaves - 1;
      if (/Você venceu/i.test(resultado)) { stats.vitorias++; status('masmorra: vitória! 🏆'); }
      else { stats.derrotas++; aposDerrota(id, modo); }
      persistir();
      await fecharResultados();
    }

    // ---------- CONTRATO DO CHEFE DO DIA ----------
    async function abrirContratos() {
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-chefes'))))) throw new Error('Tom não abriu');
      g('servico-chefes').click();
      if (!(await esperar(() => $$('.chefe-linha').some(visivel)))) throw new Error('contratos não abriram');
      await sleep(300);
    }

    function lerTelaDoContrato() {
      const tela = textoTela();
      const chefe = tela.split('\n')[0].trim();
      const area = (tela.match(/na área: ([^\n]+)/) || [])[1]?.trim() || null;
      const ab = tela.match(/Abates[^\n]*\n\s*([\d.]+)\/([\d.]+)/);
      const abates = ab ? [numero(ab[1]), numero(ab[2])] : null;
      // blocos "Nome\nx/y\nna mochila: n"
      const espolios = [...tela.matchAll(/([^\n]+)\n\s*([\d.]+)\/([\d.]+)\n\s*na mochila: (\d+)/g)]
        .map((m) => ({ nome: m[1].trim(), tem: numero(m[2]), precisa: numero(m[3]) }));
      const acao = $('.bancada__acao', telaAtual() || document);
      return { chefe, area, abates, espolios, acao, acaoTxt: acao?.innerText.replace(/\s+/g, ' ').trim() || '' };
    }

    // linha do Tom: "Gorrak Splitskull / Fortaleza dos Orcs · luta no nível 40 / Sem contrato"
    function lerLinhaChefe(l) {
      const txt = l.innerText;
      const nome = ($('.chefe-linha__nome', l)?.innerText || txt.split('\n').map((x) => x.trim()).find(Boolean) || '').split('\n')[0].trim();
      const situacao = $('.chefe-linha__situacao', l)?.innerText.trim() || '';
      const sub = $('.chefe-linha__sub', l)?.innerText.trim() || '';
      const bg = ($('.chefe-linha__retrato', l)?.style.backgroundImage.match(/url\(["']?([^"')]+)/) || [])[1] || '';
      return {
        linha: l, nome, situacao,
        area: sub.split('·')[0].trim(),
        img: $('.chefe-linha__retrato img', l)?.getAttribute('src') || '',
        bg,
        luta: numero((txt.match(/luta no nível (\d+)/) || [])[1]),
        contratoNv: numero((txt.match(/Contrato a partir do nível (\d+)/) || [])[1]),
        livre: /Sem contrato/i.test(txt),
        ativa: !/Sem contrato|Contrato a partir do nível/i.test(txt),
        doDia: l.classList.contains('chefe-linha--do-dia'),
      };
    }

    const acaoLivre = (a) => clicavel(a) && !a.classList.contains('botao--falta');

    // 📡 contratos pelo servidor: a lista de chefes vem do próprio jogo; aceitar, entregar e lutar são as chamadas
    // dos botões do Tom (chefes/{id}/aceitar, chefes/{id}/entregar) e a luta é a "masmorra" chefe-{id}.
    // 🥇 chefes com o troféu de ouro (lido do servidor a cada checagem do contrato)
    let chefesOuro = new Set();
    const chefeNoOuro = (nome) => chefesOuro.has(nome);
    function lerChefesOuro(lista, p) {
      if (!lista?.length || !p?.chefes) return;
      const et = fichaJogo?.etapasChefes, meta = et?.length ? et[et.length - 1].vitorias : 15;
      chefesOuro = new Set(lista.filter((c) => { const s = p.chefes[c.id] || {}; return (+(s.contadas ?? s.vitorias) || 0) >= meta; }).map((c) => c.nome));
    }
    async function cuidarContratoPelaApi() {
      const lista = (await carregarFichaDoJogo().catch(() => null))?.chefes;
      let p = (await lerEstadoDoJogo(0).catch(() => null))?.personagem;
      if (!lista?.length || !p?.chefes) return false; // sem os dados do jogo: usa a tela
      lerChefesOuro(lista, p);
      if (p.naDungeon) return true;
      const cat = await lerCatalogo().catch(() => null);
      const nomeArea = (a) => cat?.areas?.find((x) => x.id === a)?.nome || a;
      // prêmio de chefe/masmorra esperando espaço na mochila
      if (Object.values(p.chefes).some((c) => Object.keys(c?.pendentes || {}).length) || Object.values(p.dungeons || {}).some((d) => Object.keys(d?.pendentes || {}).length)) {
        try { await postJogo('dungeons/premio'); status('contrato: pegou o prêmio que esperava espaço'); p = (await lerEstadoDoJogo(0))?.personagem || p; } catch (e) { status(`contrato: prêmio esperando (${e.message})`); }
      }
      const nv = +p.nivel || meuNivel();
      const situacao = (c) => {
        const k = p.chefes[c.id]?.contrato;
        if (!k) return 'Sem contrato';
        const ped = k.pedido || c.contrato || {};
        if ((k.abates || 0) < (ped.abates || 0)) return `${fmt(k.abates || 0)}/${fmt(ped.abates)} abates`;
        const falta = (ped.espolios || []).reduce((t, e) => t + Math.max(0, e.quantidade - (k.entregues?.[e.item] || 0)), 0);
        return falta ? `faltam ${falta} espólios` : 'Pronto para lutar';
      };
      guardarChefes(lista.map((c) => ({ nome: c.nome, luta: c.nivelMinimo, contratoNv: 0, area: nomeArea(c.area), situacao: situacao(c), img: imgMonstro(c.arte), bg: `/assets/cenarios/${c.area}-mini.webp`, doDia: p.doDia?.chefe === c.id, ativa: !!p.chefes[c.id]?.contrato })));
      let alvo = lista.find((c) => p.chefes[c.id]?.contrato);
      if (!alvo) {
        const podeFazer = (c) => p.chefes[c.id] && c.nivelMinimo <= nv && !desistiuDe(c.nome);
        const doDia = CONFIG.chefeDoDia ? lista.find((c) => c.id === p.doDia?.chefe && podeFazer(c)) : null;
        const todosMarcados = lista.filter((c) => chefesMarcados.includes(c.nome) && podeFazer(c)).sort((a, b) => b.nivelMinimo - a.nivelMinimo);
        const marcados = CONFIG.chefePularOuro ? todosMarcados.filter((c) => !chefeNoOuro(c.nome)) : todosMarcados;
        const i = todosMarcados.findIndex((c) => c.nome === ultimoChefe); // segue o rodízio a partir do último, pulando os do ouro
        alvo = doDia || (marcados.length ? (todosMarcados.slice(i + 1).concat(todosMarcados.slice(0, i + 1)).find((c) => marcados.includes(c)) || marcados[0]) : null);
        if (!alvo) {
          contrato = null; persistir();
          const largado = lista.find((c) => desistiuDe(c.nome) && (chefesMarcados.includes(c.nome) || (CONFIG.chefeDoDia && c.id === p.doDia?.chefe)));
          if (largado && !todosMarcados.length) { stats.contratoTxt = 'sem contrato'; status(`contrato: você desistiu de ${largado.nome}, o bot só volta a ele amanhã`); return true; }
          stats.contratoTxt = todosMarcados.length && CONFIG.chefePularOuro ? 'marcados todos no ouro' : chefesMarcados.length ? 'nenhum marcado disponível' : CONFIG.chefeDoDia ? 'chefe do dia acima do nível' : 'nenhum chefe marcado';
          if (todosMarcados.length && CONFIG.chefePularOuro) { status('contrato: os chefes marcados já estão todos no ouro 🥇'); return true; }
          status(`contrato: nada para fazer${chefesMarcados.length ? '' : ' (marque chefes no painel)'}`);
          return true;
        }
        try { await postJogo(`chefes/${encodeURIComponent(alvo.id)}/aceitar`); status(`contrato aceito: ${alvo.nome}`); }
        catch (e) { status(`contrato: não deu para aceitar ${alvo.nome} (${e.message})`); ultimoChefe = alvo.nome; persistir(); return true; }
        p = (await lerEstadoDoJogo(0))?.personagem || p;
      }
      // entrega o que der (espólios da mochila; os abates o jogo conta sozinho)
      for (let i = 0; i < 5; i++) {
        const antes = JSON.stringify(p.chefes[alvo.id]?.contrato?.entregues || {});
        try { await postJogo(`chefes/${encodeURIComponent(alvo.id)}/entregar`); } catch { break; }
        p = (await lerEstadoDoJogo(0))?.personagem || p;
        if (JSON.stringify(p.chefes[alvo.id]?.contrato?.entregues || {}) === antes) break;
      }
      const k = p.chefes[alvo.id]?.contrato, ped = k?.pedido || alvo.contrato || {};
      const faltam = (ped.espolios || []).filter((e) => (k?.entregues?.[e.item] || 0) < e.quantidade).map((e) => nomeDoEspolio(e.item));
      const info = await getJogo(`dungeons/chefe-${encodeURIComponent(alvo.id)}`).catch(() => null);
      const lutaPronta = !!(k && info && !info.motivo);
      contrato = { chefe: alvo.nome, area: nomeArea(alvo.area), abatesOk: (k?.abates || 0) >= (ped.abates || 0), espolios: faltam, lutaPronta };
      stats.contratoTxt = ped.abates ? `${alvo.nome} ${fmt(k?.abates || 0)}/${fmt(ped.abates)}` : alvo.nome;
      persistir(); render();
      if (!lutaPronta) {
        status(`contrato ${alvo.nome}: ${ped.abates ? `${fmt(k?.abates || 0)}/${fmt(ped.abates)} abates` : ''}${faltam.length ? ` · faltam ${faltam.join(', ')}` : ''}${info?.motivo && !faltam.length && contrato.abatesOk ? ` · ${info.motivo}` : ''}`);
        return true;
      }
      // tudo pronto: luta com o chefe
      await pocoesAntesDaLuta(`de ${alvo.nome}`);
      status(`lutando com ${alvo.nome}…`);
      const vitAntes = +p.chefes[alvo.id]?.vitorias || 0;
      retomarCaca = true; persistir();
      await postJogo(`dungeons/chefe-${encodeURIComponent(alvo.id)}/entrar`);
      const pf = await esperarDungeonPelaApi();
      if ((+pf.chefes?.[alvo.id]?.vitorias || 0) > vitAntes) { stats.chefes++; status(`venceu ${alvo.nome}! 👹🏆`); avisar('👹 Chefe vencido', `Você venceu ${alvo.nome}!`); }
      else { status(`perdeu para ${alvo.nome}`); avisar('👹 Derrota para o chefe', `Perdeu para ${alvo.nome}`); }
      ultimoChefe = alvo.nome; contrato = null; stats.contratoTxt = '—';
      tarefas.contrato.logo = true; // já pega o próximo contrato
      persistir();
      await sleep(1500); await fecharResultados();
      return true;
    }

    async function cuidarContrato() {
      if (emLuta()) return;
      if (await cuidarContratoPelaApi()) return;
      status('contrato: indo no Tom…');
      await abrirContratos();
      const chefes = $$('.chefe-linha').filter(visivel).map(lerLinhaChefe);
      guardarChefes(chefes);
      const nv = meuNivel();
      let alvo = chefes.find((c) => c.ativa);
      if (!alvo) {
        // 1º o Chefe do dia (se "Sempre fazer o Chefe do dia" estiver ligado); senão os marcados no painel, em rodízio (do nível mais alto pro mais baixo)
        const podeFazer = (c) => c.livre && c.luta <= nv && !desistiuDe(c.nome);
        const doDia = CONFIG.chefeDoDia ? chefes.find((c) => c.doDia && podeFazer(c)) : null;
        const todosMarcados = chefes.filter((c) => chefesMarcados.includes(c.nome) && podeFazer(c)).sort((a, b) => b.luta - a.luta);
        const marcados = CONFIG.chefePularOuro ? todosMarcados.filter((c) => !chefeNoOuro(c.nome)) : todosMarcados;
        const i = todosMarcados.findIndex((c) => c.nome === ultimoChefe);
        alvo = doDia || (marcados.length ? (todosMarcados.slice(i + 1).concat(todosMarcados.slice(0, i + 1)).find((c) => marcados.includes(c)) || marcados[0]) : null);
      }
      if (!alvo) {
        contrato = null; persistir();
        stats.contratoTxt = chefesMarcados.length ? 'nenhum marcado disponível' : CONFIG.chefeDoDia ? 'chefe do dia acima do nível' : 'nenhum chefe marcado';
        status(`contrato: nada para fazer${chefesMarcados.length ? '' : ' (marque chefes no painel)'}`);
        return;
      }
      alvo.linha.click();
      if (!(await esperar(() => visivel($('.bancada__acao', telaAtual() || document))))) throw new Error('tela do chefe não abriu');
      await sleep(400);

      let info = lerTelaDoContrato();
      if (/^Aceitar/i.test(info.acaoTxt)) {
        if (!acaoLivre(info.acao)) { status(`contrato: não deu pra aceitar (${info.acaoTxt})`); return; }
        info.acao.click();
        await sleep(1500);
        info = lerTelaDoContrato();
        status(`contrato aceito: ${info.chefe}`);
      }

      // entrega o que der
      for (let i = 0; i < 5 && /Entregar/i.test(info.acaoTxt) && acaoLivre(info.acao); i++) {
        info.acao.click();
        await sleep(1200);
        info = lerTelaDoContrato();
      }

      const abatesOk = !info.abates || info.abates[0] >= info.abates[1];
      const faltam = info.espolios.filter((e) => e.tem < e.precisa).map((e) => e.nome);
      const lutaPronta = /Lutar|Enfrentar/i.test(info.acaoTxt) && acaoLivre(info.acao);
      contrato = { chefe: info.chefe, area: info.area, abatesOk, espolios: faltam, lutaPronta };
      stats.contratoTxt = info.abates
        ? `${info.chefe} ${fmt(info.abates[0])}/${fmt(info.abates[1])}`
        : info.chefe;
      persistir(); render();

      if (!lutaPronta) {
        status(`contrato ${info.chefe}: ${info.abates ? `${fmt(info.abates[0])}/${fmt(info.abates[1])} abates` : ''}${faltam.length ? ` · faltam ${faltam.join(', ')}` : ''}`);
        return;
      }

      // tudo pronto: luta com o chefe
      status(`lutando com ${info.chefe}…`);
      retomarCaca = true; persistir();
      info.acao.click();
      await sleep(900);
      await confirmarAvisos();
      const resultado = await esperarLuta();
      if (/venceu|vitória/i.test(resultado)) { stats.chefes++; status(`venceu ${info.chefe}! 👹🏆`); avisar('👹 Chefe vencido', `Você venceu ${info.chefe}!`); }
      else { status(`perdeu para ${info.chefe}`); avisar('👹 Derrota para o chefe', `Perdeu para ${info.chefe}`); }
      ultimoChefe = info.chefe; contrato = null; stats.contratoTxt = '—';
      tarefas.contrato.logo = true; // já pega o próximo contrato
      persistir();
      await fecharResultados();
    }

    // ---------- API ----------
    // ligar/desligar pelo painel fica salvo (o Tampermonkey religa igual na próxima vez)
    const lembrar = (k, v) => { ligados[k] = v; persistir(); };
    const ligar = (nome, atrasoMs = 5000) => {
      const t = tarefas[nome];
      if (t.ligada) return;
      t.ligada = true; t.proxima = Date.now() + atrasoMs;
      status(`${nome}: ligada`); render();
    };
    const desligar = (nome, silencioso) => {
      const t = tarefas[nome]; t.ligada = false; t.proxima = null;
      if (!silencioso) status(`${nome}: desligada`);
      render();
    };

    const api = {
      iniciarBaus() { lembrar('baus', true); if (timerBaus) return; ultimaVisita = 0; timerBaus = setInterval(tickBaus, CONFIG.intervaloMs); status('baús: ligado'); render(); },
      pararBaus() { lembrar('baus', false); clearInterval(timerBaus); timerBaus = null; status('baús: desligado'); render(); },
      iniciarVenda() { lembrar('venda', true); ligar('venda', 20000); },
      pararVenda() { lembrar('venda', false); desligar('venda'); },
      iniciarChave() { lembrar('chave', true); ligar('chave', 5000); },
      pararChave() { lembrar('chave', false); desligar('chave'); },
      iniciarEspolios() { lembrar('espolios', true); ligar('espolios', 35000); },
      pararEspolios() { lembrar('espolios', false); desligar('espolios'); },
      iniciarColecao() { lembrar('colecao', true); ligar('colecao', 25000); },
      pararColecao() { lembrar('colecao', false); desligar('colecao'); },
      iniciarMasmorra() { lembrar('masmorra', true); ligar('masmorra', 60000); },
      pararMasmorra() { lembrar('masmorra', false); desligar('masmorra'); },
      iniciarContrato() { lembrar('contrato', true); ligar('contrato', 10000); },
      pararContrato() { lembrar('contrato', false); desligar('contrato'); contrato = null; persistir(); },
      masmorraAgora() { return executar('masmorra'); },
      contratoAgora() { return executar('contrato'); },
      venderAgora() { return executar('venda'); },
      chaveAgora() { return executar('chave'); },
      espoliosAgora() { return executar('espolios'); },
      colecaoAgora() { return executar('colecao'); },
      atualizarAgora() { return executar('ler'); },
      chatInfo() { return { conexao: chatWs ? chatWs.readyState : null, mensagens: mensagensChat.length, ultima: mensagensChat.at(-1) || null }; }, // diagnóstico do chat ao vivo
      conquistasAgora() { return executar('conquistas'); },
      iniciarConquistas() { lembrar('conquistas', true); ligar('conquistas', 3000); },
      pararConquistas() { lembrar('conquistas', false); desligar('conquistas'); },
      chefesAgora() { return executar('chefes'); },
      chavesAgora() { return executar('chaves'); },
      masmorrasAgora() { return executar('masmorrasLer'); }, acompanharAgora() { return executar('acomp'); },
      // Mostra o que seria vendido/guardado, sem vender: await botCalibia.simular()
      async simular() {
        if (ocupado) return 'ocupado';
        ocupado = true;
        const abaOrigem = abaAtual();
        try {
          await abrirMochila();
          const itens = await lerEquipamentos();
          return { itens, ...decidirVenda(itens) };
        } finally {
          g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click();
          ocupado = false;
        }
      },
      // Mostra o que seria doado à coleção, sem doar: await botCalibia.simularColecao()
      async simularColecao() {
        if (ocupado) return 'ocupado';
        ocupado = true;
        const abaOrigem = abaAtual();
        try { return await doarColecao(true); }
        finally {
          await sairDeSubtelas();
          g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click();
          ocupado = false;
        }
      },
      // Mostra quais espólios seriam vendidos, sem vender: await botCalibia.simularEspolios()
      async simularEspolios() {
        if (ocupado) return 'ocupado';
        ocupado = true;
        const abaOrigem = abaAtual();
        try { return await venderEspolios(true); }
        finally {
          await sairDeSubtelas();
          g(abaOrigem && abaOrigem !== 'aba-mochila' ? abaOrigem : 'aba-caca')?.click();
          ocupado = false;
        }
      },
      // Para tudo agora, sem mudar o que fica salvo como ligado
      parar() {
        clearInterval(timerBaus); timerBaus = null;
        for (const n of Object.keys(tarefas)) desligar(n, true);
        status('tudo parado');
      },
      doacao() { mostrarDoacao(); },
      amizade() { mostrarAmizade(); },
      presente() { return abrirPresente(); },
      destruir() { api.parar(); if (window.fetch === fetchVigia) window.fetch = fetchDoJogo; window.__botCalibiaOficiais = null; clearInterval(window.__botCalibiaOnline); atalhoArea.remove(); fecharJanelaArea(); fecharJanelaCfg(); try { canalBot?.close(); } catch {} removeEventListener('pointerdown', window.__botCalibiaCliqueVoce, true); removeEventListener('keydown', window.__botCalibiaCliqueVoce, true); CONFIG.skinHeroi = 'original'; aplicarSkin(); CONFIG.joiasVisuais = {}; aplicarJoiasVisuais(); atalhoSkins.remove(); fecharJanelaSkins(); atalhoBat.remove(); fecharJanelaBat(); fecharDoacao(); fecharAmizade(); barraAtalhos.remove(); estiloBarra.remove(); estiloOcultos.remove(); clearInterval(timerRelogio); painel.remove(); atalhoTom.remove(); fecharJanelaTom(); fecharJanelaConquistas(); fecharJanelaTrofeus(); atalhoConq.remove(); atalhoChefes.remove(); fecharJanelaChefes(); atalhoChaves.remove(); fecharJanelaChaves(); atalhoDung.remove(); fecharJanelaMasmorras(); fecharJanelaEst(); fecharJanelaInfo(); fecharJanelaLog(); atalhoAcomp.remove(); fecharJanelaAcomp(); atalhoChat.remove(); fecharJanelaChat(); window.__botCalibiaPegaWs = null; if (chatWs) chatWs.removeEventListener('message', aoMsgDoChatWs); atalhoAnciao.remove(); fecharJanelaAnciao(); atalhoMercado.remove(); fecharJanelaMercado(); atalhoGuarda.remove(); fecharJanelaGuarda(); estiloTela.remove(); estiloCaca.remove(); estiloAvisos.remove(); clearInterval(timerTelas); document.removeEventListener('click', cliqueNosBaus, true); delete document.documentElement.dataset.bcBaus; removeEventListener('resize', window.__botCalibiaResize); document.removeEventListener('click', window.__botCalibiaCliqueChat, true); },
      config: CONFIG,
      stats,
      raridades,
    };
    // ---------- atalho flutuante para o Tom ----------
    // 🧔 Tom: abre o Tom no jogo (vira "↩ Voltar" enquanto você está nele)
    // ⧉ janela: abre a janela separada do Tom. Arraste o atalho para mudar de lugar.
    const atalhoTom = document.createElement('div');
    atalhoTom.id = 'bot-calibia-tom';
    atalhoTom.innerHTML = '<button class="bt-tom" title="Abrir a janela do Tom (arraste para mudar de lugar)"></button><button class="bt-janela" style="display:none"></button>';
    atalhoTom.style.cssText = 'position:fixed;z-index:2147483646;display:flex;flex-direction:column;align-items:center;gap:4px;touch-action:none;user-select:none';
    const botaoTom = atalhoTom.querySelector('.bt-tom'), botaoJanela = atalhoTom.querySelector('.bt-janela');
    botaoTom.style.cssText = 'width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee;color:#f3e9d2;'
      + 'font:22px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px #0008;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0';
    botaoTom.style.position = 'relative'; botaoTom.style.overflow = 'hidden';
    botaoJanela.remove(); // o ícone do Tom já abre a janela
    document.body.appendChild(atalhoTom);
    const posicionarTom = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 110));
      atalhoTom.style.left = x + 'px'; atalhoTom.style.top = y + 'px';
      stats.posTom = { x, y };
    };
    stats.posTom ? posicionarTom(stats.posTom.x, stats.posTom.y) : posicionarTom(innerWidth - 80, innerHeight - 180);
    let arrastouTom = false;
    atalhoTom.addEventListener('pointerdown', (e) => {
      const x0 = e.clientX, y0 = e.clientY, dx = x0 - atalhoTom.offsetLeft, dy = y0 - atalhoTom.offsetTop;
      arrastouTom = false;
      const mover = (ev) => {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastouTom = true;
        if (arrastouTom) posicionarTom(ev.clientX - dx, ev.clientY - dy);
      };
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); if (arrastouTom) persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
    });

    // está numa tela do Tom (ou de dentro dele): aba Mochila aberta, mas sem a tela principal da mochila
    const emTom = () => abaAtual() === 'aba-mochila' && !visivel(g('atalho-tom')) && !!telaAtual();
    let abaAntesDoTom = null;
    function atualizarAtalhoTom() {
      if (abaAntesDoTom && !emTom() && !ocupado) abaAntesDoTom = null; // você saiu do Tom por conta própria
      const voltar = false; // o ícone abre a janela; não mostra mais "Voltar"
      const html = `<img src="${IMG_TOM}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 12%;${voltar ? 'filter:brightness(.5)' : ''}">`
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font-size:10px;font-weight:700;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${voltar ? '↩ Voltar' : 'Tom'}</span>`;
      if (botaoTom.dataset.html !== html) { botaoTom.dataset.html = html; botaoTom.innerHTML = html; }
    }
    async function esperarBotLivre() {
      if (!ocupado) return true;
      status('Tom: esperando o bot terminar…');
      if (await esperar(() => !ocupado, 30000)) return true;
      status('Tom: o bot ainda está ocupado, tente de novo');
      return false;
    }
    async function abrirTomNoJogo() {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('Tom: não dá para abrir durante a luta'); return; }
      const origem = abaAtual();
      try {
        await abrirMochila();
        g('atalho-tom').click();
        // só vira "Voltar" depois que a tela do Tom abriu de fato
        if (await esperar(emTom, 4000)) abaAntesDoTom = origem && origem !== 'aba-mochila' ? origem : 'aba-caca';
      } catch (e) { status('não consegui abrir o Tom: ' + e.message); }
      atualizarAtalhoTom();
    }
    async function voltarDoTom() {
      const destino = abaAntesDoTom; abaAntesDoTom = null;
      await sairDeSubtelas();
      g(destino)?.click();
      atualizarAtalhoTom();
    }
    botaoTom.addEventListener('click', () => { if (!arrastouTom) abrirJanelaTom(); }); // abre direto a janela do Tom
    botaoJanela.addEventListener('click', () => { if (!arrastouTom) abrirJanelaTom(); });

    // ---------- janela separada do Tom ----------
    // Usa uma janela "picture-in-picture" do Chrome (fica por cima de tudo). Se o navegador
    // não tiver, abre como janela flutuante dentro da página.
    let janelaTom = null; // { raiz, win }
    // 🦊 janela do Tom no visual da tela do Tom do jogo: usa as próprias classes do jogo (título, faixa do Tom, Procurados,
    // cartões de serviço); na janela separada (picture-in-picture) o bot copia as folhas de estilo do jogo para ela.
    const cartaoTom = (acao, img, nome, curto, chip = '') => `<button type="button" class="card servico texto-contornado" data-jt="${acao}"><span class="servico__icone"><img alt="" src="${img}" data-jt-img="${acao}"></span><span class="servico__texto"><span class="servico__linha"><span class="servico__nome">${nome}</span><span class="servico__chip" data-jt-chip="${acao}"${chip ? '' : ' style="display:none"'}>${chip}</span></span><span class="servico__curto" data-jt-curto="${acao}">${curto}</span></span></button>`;
    const HTML_JANELA_TOM = `
      <style>
        .jt{--px:calc(100cqw / 768);font-family:"Jersey 15",system-ui,sans-serif;color:#f4efe6;background:#1b130d;min-height:100%;box-sizing:border-box}
        .jt .tela__conteudo{height:auto;min-height:0;overflow:visible}
        .jt .painel--conteudo{overflow:visible;max-height:none;padding:calc(14 * var(--px)) calc(16 * var(--px)) calc(18 * var(--px))}
        .jt .titulo-tela{cursor:move;user-select:none}
        .jt .jt-x{background:none;border:0;color:#f4efe6;font:inherit;font-size:calc(40 * var(--px));line-height:1;cursor:pointer;padding:0 calc(10 * var(--px));text-shadow:0 2px 0 #000}
        .jt .jt-x:hover{color:#ffd36b}
        .jt .titulo-tela__ouro{display:flex;align-items:center;gap:calc(6 * var(--px))}
        .jt .npc-faixa__balao{cursor:default;text-align:left}
        .jt .npc-faixa__fala{min-height:2.4em}
        .jt .servico:disabled{opacity:.5;cursor:default}
        .jt .servico__icone img[data-jt-img="masmorra"]{width:100%;height:100%;object-fit:cover;border-radius:calc(8 * var(--px))}
        .jt .slot{position:relative}.jt .jt-q{position:absolute;right:-2px;bottom:-2px;font-size:calc(22 * var(--px));line-height:1;padding:0 3px;border-radius:4px;background:#000c;color:#7dff9a}
        .jt .jt-chaves{display:flex;flex-direction:column;gap:calc(4 * var(--px));margin:calc(4 * var(--px)) 0 calc(8 * var(--px))}
        .jt .jt-ch{display:flex;align-items:center;gap:calc(10 * var(--px));font-size:calc(26 * var(--px));padding:calc(4 * var(--px)) calc(12 * var(--px));background:#0005;border-radius:calc(10 * var(--px))}
        .jt .jt-ch img{width:calc(40 * var(--px));height:calc(40 * var(--px));object-fit:contain;image-rendering:pixelated}
        .jt .jt-filtros{display:flex;gap:calc(6 * var(--px));margin:calc(6 * var(--px)) 0}.jt .jt-filtros .botao{flex:1}.jt .jt-filtros .botao.on{filter:brightness(1.35);outline:2px solid #ffd36b}
        .jt .jt-bancada{position:sticky;bottom:0;z-index:2;display:flex;flex-direction:column;gap:calc(6 * var(--px));margin-top:calc(8 * var(--px))}.jt .jt-bancada .bancada__acao{width:100%;display:flex;align-items:center;justify-content:center;gap:.3em}.jt .jt-m img{height:1.1em;width:auto;vertical-align:middle;image-rendering:pixelated}.jt .jt-conf{display:flex;gap:calc(8 * var(--px))}.jt .jt-conf .botao{flex:1}
        .jt .jt-aviso{font-size:calc(24 * var(--px));line-height:1.2}.jt .jt-tag{color:#ffb347}.jt .jt-proc{color:#7dff9a}.jt .linha-espolio:disabled{opacity:.45;cursor:default}
        .jt button.jt-ch{width:100%;border:1px solid #0000;color:inherit;font:inherit;font-size:calc(26 * var(--px));text-align:left;cursor:pointer}.jt button.jt-ch:hover:not(:disabled){border-color:#ffd36b;background:#0008}.jt button.jt-ch:disabled{opacity:.5;cursor:default}.jt .jt-ch i{font-style:normal;color:#ffb347}.jt .jt-ch.tem{border-color:#ffb34766}
        .jt .jt-ch span{flex:1}.jt .jt-ch b{color:#c9b48a;font-weight:400}.jt .jt-ch.ok b{color:#7dff9a}
        .jt .jt-rec{display:flex;flex-direction:column;gap:calc(4 * var(--px));margin:calc(4 * var(--px)) 0 calc(8 * var(--px))}.jt .jt-rc{background:#0005;border-radius:calc(10 * var(--px));border:1px solid #0000}.jt .jt-rc.on{border-color:#ffd36b66}.jt .jt-rc.ok{opacity:.6}
        .jt .jt-rc-t .slot img{object-fit:contain;width:100%;height:100%}.jt .jt-rc-t{display:flex;align-items:center;gap:calc(10 * var(--px));padding:calc(6 * var(--px)) calc(10 * var(--px));cursor:pointer}.jt .jt-rc-t:hover{background:#0004}.jt .jt-rc-n{flex:1;display:flex;flex-direction:column;min-width:0;font-size:calc(24 * var(--px));line-height:1.15}.jt .jt-rc-n b{font-weight:400;color:#f4efe6}.jt .jt-rc-n small{font-size:calc(21 * var(--px));color:#c9b48a}
        .jt .jt-bar{display:block;height:calc(6 * var(--px));background:#0008;border-radius:3px;margin-top:2px;overflow:hidden}.jt .jt-bar i{display:block;height:100%;background:linear-gradient(90deg,#c98a2e,#ffd36b)}
        .jt .jt-estrela{background:none;border:0;font-size:calc(34 * var(--px));cursor:pointer;color:#c9b48a;padding:0 calc(4 * var(--px))}.jt .jt-estrela.on{color:#ffd36b}.jt .jt-rc-t .jt-ret{flex:none;width:calc(76 * var(--px));height:calc(76 * var(--px));border-radius:calc(8 * var(--px));background:#1a140e center/cover;overflow:hidden}.jt .jt-ret img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}.jt .jt-fz{flex:none;padding:calc(4 * var(--px)) calc(10 * var(--px));border:1px solid #8a6a2f;border-radius:calc(8 * var(--px));background:#0006;color:#c9b48a;font:inherit;font-size:calc(22 * var(--px));cursor:pointer}.jt .jt-fz.on{background:#2f7a3a;border-color:#7dff9a;color:#fff}.jt .jt-rc.tranca .jt-ret img{filter:grayscale(1) brightness(.6)}.jt .jt-rc-i .botao{width:100%;font-size:calc(28 * var(--px))}.jt .jt-ctr{display:flex;flex-direction:column;gap:calc(26 * var(--px));padding:calc(8 * var(--px)) calc(6 * var(--px)) calc(16 * var(--px))}.jt .jt-ctr>.jt-topo{display:flex;align-items:center;gap:calc(20 * var(--px));font-size:calc(25 * var(--px));line-height:1.25;color:#c9b48a}.jt .jt-ctr>.jt-topo .botao{flex:none;width:auto;padding-inline:calc(28 * var(--px))}.jt .jt-ctr .jt-tit{display:flex;align-items:center;justify-content:space-between;gap:calc(16 * var(--px));margin:0 0 calc(14 * var(--px));font-size:calc(32 * var(--px));font-weight:400;line-height:1.2;color:#ffb347}.jt .jt-ctr .jt-tit .botao{flex:none;width:auto;padding-inline:calc(24 * var(--px))}.jt .jt-ctr .jt-rec{gap:calc(14 * var(--px));margin:0}.jt .jt-ctr .jt-rc{border-color:#ffffff14}.jt .jt-ctr .jt-rc.on{border-color:#ffd36b66}.jt .jt-ctr .jt-rc-t{gap:calc(20 * var(--px));padding:calc(16 * var(--px)) calc(18 * var(--px))}.jt .jt-ctr .jt-ret{width:calc(96 * var(--px));height:calc(96 * var(--px))}.jt .jt-ctr .jt-rc-n{gap:calc(6 * var(--px));font-size:calc(29 * var(--px));line-height:1.2}.jt .jt-ctr .jt-rc-n small{font-size:calc(24 * var(--px))}.jt .jt-ctr .jt-bar{height:calc(12 * var(--px));margin-top:calc(6 * var(--px))}.jt .jt-ctr .jt-rc-i{gap:calc(14 * var(--px));padding:calc(16 * var(--px)) calc(18 * var(--px)) calc(20 * var(--px));border-top:1px solid #ffffff14}.jt .jt-ctr .jt-it{gap:calc(18 * var(--px))}.jt .jt-ctr .jt-it .jt-rc-n{font-size:calc(27 * var(--px));gap:calc(2 * var(--px))}.jt .jt-ctr .jt-aviso{font-size:calc(25 * var(--px));line-height:1.35}.jt .jt-ctr .jt-conf{gap:calc(16 * var(--px));margin-top:calc(8 * var(--px))}.jt .jt-ctr .jt-fz{padding:calc(10 * var(--px)) calc(18 * var(--px));font-size:calc(25 * var(--px))}.jt .jt-ctr .procurados__sub{line-height:1.35}.jt .jt-rc-i{padding:0 calc(10 * var(--px)) calc(8 * var(--px)) calc(24 * var(--px));display:flex;flex-direction:column;gap:calc(4 * var(--px))}.jt .jt-it{display:flex;align-items:center;gap:calc(10 * var(--px))}
      </style>
      <div class="jt"><main class="tela__conteudo tela__conteudo--paineis">
        <header class="painel titulo-tela titulo-tela--ouro" data-jt-arrastar><button type="button" class="jt-x" data-jt="fechar" title="Fechar">✕</button><h1 class="titulo-tela__texto texto-contornado">Tom</h1><span class="titulo-tela__ouro texto-ouro texto-contornado" title="Suas Marcas"><span data-jt="marcasTom">—</span><img alt="" src="${location.origin}/assets/ui/marca.webp"><button type="button" class="jt-x" data-jt="atualizar" title="Ler de novo">↻</button></span></header>
        <div class="npc-faixa"><img class="npc-faixa__retrato" alt="Tom" src="${IMG_TOM}"><div class="npc-faixa__balao texto-contornado"><span class="npc-faixa__nome">Bot Calibia</span><span class="npc-faixa__fala" data-jt="status">—</span><span class="npc-faixa__ver-mais" data-jt="lido"></span></div></div>
        <section class="painel painel--conteudo servicos">
          <div class="procurados procurados--balao texto-contornado"><div class="procurados__texto"><span class="procurados__titulo">Procurados da semana</span><span class="procurados__sub" data-jt="procTroca">valem ×2</span></div><div class="procurados__lista" data-jt="procurados"></div></div>
          <div data-jt="escolha" style="display:none"></div>
          <div data-jt="servicos"><div class="servicos__grupo"><h3 class="servicos__titulo texto-contornado">Espólios</h3>
            ${cartaoTom('espolios', location.origin + '/assets/itens/pele-de-lobo.webp', 'Vender espólios', 'Escolha o que vender ao Tom por Marcas')}
            ${cartaoTom('colecao', location.origin + '/assets/itens/garra-de-urso.webp', 'Doar à coleção', 'Escolha o que doar: cada um dá troféus')}
          </div>
          <div class="servicos__grupo"><h3 class="servicos__titulo texto-contornado">Encomendas</h3>
            ${cartaoTom('contrato', location.origin + '/assets/monstros/orc-berserker.webp', 'Contrato de chefe', 'sem contrato')}
            ${cartaoTom('masmorra', location.origin + '/assets/dungeon/deserto-tumba.webp', 'Entrar na masmorra', 'O bot entra agora na masmorra marcada no painel')}
            ${cartaoTom('chave', location.origin + '/assets/itens/chave-do-deserto.webp', 'Entregar chave', 'O bot entrega ao Tom os espólios da chave')}
            <div class="jt-chaves" data-jt="chaves"></div>
          </div>
          <div class="servicos__grupo"><h3 class="servicos__titulo texto-contornado">Recompensas</h3>
            ${cartaoTom('recompensas', location.origin + '/assets/itens/anel-da-fortuna.webp', 'Recompensas do Tom', 'Anéis, mascotes e aparências: o que cada uma pede, de onde vem e quanto falta')}
          </div>
          <div class="servicos__grupo"><h3 class="servicos__titulo texto-contornado">No jogo</h3>
            ${cartaoTom('abrir', IMG_TOM, 'Abrir o Tom no jogo', 'Vai para a tela do Tom, com a Loja das Marcas e as Recompensas')}
          </div></div>
        </section>
      </main></div>`;

    // Marcas e espólios são lidos da tela do Tom sempre que ela aparece (sua ou do bot)
    function lerTelaTom() {
      const vender = g('servico-vender');
      if (!visivel(vender)) return;
      // lê da própria tela do Tom (em tela larga o jogo mostra mais de uma tela ao mesmo tempo)
      const tela = vender.closest('.tela__conteudo') || telaAtual();
      const m = (tela?.innerText || '').match(/^\s*Tom\s*\n\s*([\d.]+)\s*\n/);
      if (m) stats.marcasTom = numero(m[1]);
      // "Vender espólios · 775 espólios": o número está no próprio botão
      const e = vender.innerText.match(/(\d[\d.]*)\s+espólios/);
      if (e) stats.espoliosTom = numero(e[1]);
    }

    // ↻ atualizar: passa pelo Tom e lê Marcas, espólios, Chave do Deserto e contrato
    async function lerDadosDoTom() {
      status('Tom: lendo os dados…');
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-vender'))))) throw new Error('Tom não abriu');
      await sleep(300);
      lerTelaTom();
      // Chave do Deserto (as mesmas chaves que abrem a masmorra)
      g('servico-masmorras')?.click();
      const linha = await esperar(() => $$('.linha-encomenda').find((l) => visivel(l) && l.innerText.includes(CONFIG.masmorra)));
      if (linha) {
        linha.click();
        if (await esperar(() => visivel($('.bancada__acao', telaAtual() || document)))) {
          await sleep(300);
          const info = lerTelaDaChave();
          stats.chavesNaMochila = info.chaves; stats.progresso = info.progresso;
          if (info.chaves != null) stats.chavesMasmorra = info.chaves;
        }
      }
      // contrato (só lê a lista, não aceita nada)
      await abrirMochila();
      g('atalho-tom').click();
      if (await esperar(() => visivel(g('servico-chefes')))) {
        g('servico-chefes').click();
        if (await esperar(() => $$('.chefe-linha').some(visivel))) {
          const chefes = $$('.chefe-linha').filter(visivel).map(lerLinhaChefe);
          guardarChefes(chefes);
          const ativa = chefes.find((c) => c.ativa);
          const situacao = ativa && ativa.linha.innerText.split('\n').map((x) => x.trim()).filter((x) => x && x !== '▶').pop();
          stats.contratoTxt = ativa ? `${ativa.nome} · ${situacao}` : 'sem contrato';
        }
      }
      persistir(); render();
      status('Tom: dados atualizados');
    }

    async function abrirJanelaTom() {
      if (janelaTom) { janelaTom.win?.focus(); return; }
      let win = null, raiz;
      if (!CONFIG.janelasNaPagina && window.documentPictureInPicture && !documentPictureInPicture.window) { // só uma por vez
        try {
          win = await documentPictureInPicture.requestWindow({ width: 400, height: 660 });
          win.document.title = 'Tom';
          for (const s of document.querySelectorAll('link[rel="stylesheet"], style')) { const n = s.cloneNode(true); if (s.href) n.href = s.href; win.document.head.appendChild(n); } // o visual do jogo (endereços completos)
          win.document.body.style.cssText = 'margin:0;background:#1b130d;container-type:inline-size';
          raiz = win.document.body;
          win.addEventListener('pagehide', () => { janelaTom = null; });
        } catch (e) { win = null; }
      }
      if (!win) {
        raiz = document.createElement('div');
        raiz.id = 'bot-calibia-janela-tom';
        const p = stats.posJanelas?.['bot-calibia-janela-tom'];
        raiz.style.cssText = `position:fixed;z-index:2147483647;width:${p?.w || 380}px;max-height:88vh;overflow:auto;overscroll-behavior:contain;resize:horizontal;min-width:280px;container-type:inline-size;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;left:${p ? Math.max(0, Math.min(p.x, innerWidth - 100)) : Math.max(0, innerWidth - 700)}px;top:${p ? Math.max(0, Math.min(p.y, innerHeight - 40)) : 60}px`;
        document.body.appendChild(raiz); caberNaTela(raiz);
      }
      raiz.innerHTML = HTML_JANELA_TOM;
      janelaTom = { raiz, win };
      if (!win) { // arrastar pelo título (e lembrar a posição e a largura)
        const guardar = () => { (stats.posJanelas ||= {})['bot-calibia-janela-tom'] = { x: raiz.offsetLeft, y: raiz.offsetTop, w: raiz.offsetWidth }; persistir(); };
        raiz.querySelector('[data-jt-arrastar]').style.touchAction = 'none'; raiz.querySelector('[data-jt-arrastar]').addEventListener('pointerdown', (e) => {
          if (e.target.closest('button')) return;
          const dx = e.clientX - raiz.offsetLeft, dy = e.clientY - raiz.offsetTop;
          const mover = (ev) => { raiz.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 100)) + 'px'; raiz.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; };
          const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); guardar(); caberNaTela(raiz); };
          addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
        });
        let t = 0, w0 = raiz.offsetWidth;
        if (window.ResizeObserver) new ResizeObserver(() => { if (Math.abs(raiz.offsetWidth - w0) > 2) { w0 = raiz.offsetWidth; clearTimeout(t); t = setTimeout(guardar, 400); } }).observe(raiz);
      }
      for (const b of raiz.querySelectorAll('button[data-jt]')) b.addEventListener('click', () => acaoJanelaTom(b.dataset.jt));
      raiz.addEventListener('click', cliqueEscolhaTom);
      raiz.addEventListener('click', (e) => { // entregar só a chave tocada
        const b = e.target.closest('[data-jt-chave]'); if (!b || b.disabled) return;
        if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; }
        chaveSo = b.dataset.jtChave; status(`🗝️ ${chaveSo}: entregando…`); renderJanelaTom();
        executar('chave').then(() => lerTomPelaApi(0));
      });
      escolhaTom = null;
      lerTomPelaApi(0);
    }
    function fecharJanelaTom() {
      if (!janelaTom) return;
      if (janelaTom.win) janelaTom.win.close(); else janelaTom.raiz.remove();
      janelaTom = null;
    }
    async function acaoJanelaTom(acao) {
      if (acao === 'fechar') return fecharJanelaTom();
      if (acao === 'abrir') return abrirTomNoJogo();
      if (acao === 'atualizar') { if (escolhaTom) carregarEscolhaTom(); return lerTomPelaApi(0); } // lê da API, sem abrir telas
      if (acao === 'espolios' || acao === 'colecao') return abrirEscolhaTom(acao === 'espolios' ? 'vender' : 'doar');
      if (acao === 'recompensas' || acao === 'contrato') return abrirEscolhaTom(acao);
      if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; }
      const fns = { espolios: api.espoliosAgora, chave: api.chaveAgora, masmorra: api.masmorraAgora, colecao: api.colecaoAgora };
      await fns[acao]?.();
    }
    // dados do Tom tirados da API (/personagens/{id}/caca), sem abrir telas do jogo
    let tomApi = null, lendoTomApi = false;
    function tomDaApi(j) {
      const p = j?.personagem;
      if (!p) return null;
      const bolsa = p.bolsa || {}, travados = new Set(p.itensTravados || []);
      const r = { marcas: +p.marcas || 0, espolios: null, tipos: 0, procurados: [], procTroca: +p.procurados?.trocaEm || 0, chaves: [], contrato: null, em: estadoJogoEm || Date.now() };
      if (espoliosDoJogo.size) {
        r.espolios = 0;
        for (const [k, v] of Object.entries(bolsa)) if (espoliosDoJogo.has(k) && !travados.has(k) && +v > 0) { r.espolios += +v; r.tipos++; }
      }
      r.procurados = (p.procurados?.itens || []).map((id) => ({ id, nome: nomesJogo?.[id] || nomeDoEspolio(id), tem: +bolsa[id] || 0 }));
      for (const m of masmorrasConhecidas) {
        const d = p.dungeons?.[idApiDaMasmorra(m.nome)], item = itemDaChave(m);
        if (!d && !item) continue;
        let total = 0, feito = 0;
        for (const x of d?.receita || []) { const q = +x.quantidade || 1; total += q; feito += Math.min(q, +d.encomenda?.[x.item] || 0); }
        r.chaves.push({ nome: m.nome, chave: m.chave || m.nome, qtd: item ? (+bolsa[item] || 0) : null, feito, total, entrega: chaveTemEntrega(m.nome, p) });
      }
      for (const [id, c] of Object.entries(p.chefes || {})) {
        if (!c?.contrato) continue;
        const ent = Object.values(c.contrato.entregues || {}).reduce((s, v) => s + (+v || 0), 0);
        r.contrato = `${nomesJogo?.[id] || id.replace(/-/g, ' ').replace(/\b\w/g, (x) => x.toUpperCase())} · ${fmt(+c.contrato.abates || 0)} abates${ent ? ` · ${fmt(ent)} espólios entregues` : ''}`;
        break;
      }
      // mantém os números do painel em dia
      stats.marcasTom = r.marcas;
      if (r.espolios != null) stats.espoliosTom = r.espolios;
      const minha = r.chaves.find((c) => c.nome === CONFIG.masmorra);
      if (minha && minha.qtd != null) { stats.chavesNaMochila = minha.qtd; stats.chavesMasmorra = minha.qtd; stats.progresso = `${minha.feito}/${minha.total} entregues`; }
      stats.contratoTxt = r.contrato || 'sem contrato';
      return r;
    }
    async function lerTomPelaApi(idade = 30000) {
      if (lendoTomApi) return;
      lendoTomApi = true;
      try { await Promise.all([nomesDoJogo(), lerCatalogo().catch(() => null)]); const j = await lerEstadoDoJogo(idade); const r = tomDaApi(j); if (r) tomApi = r; }
      catch {} finally { lendoTomApi = false; }
      renderJanelaTom();
    }
    function renderJanelaTom() {
      if (!janelaTom) return;
      const R = janelaTom.raiz, q = (k) => R.querySelector(`[data-jt="${k}"]`);
      if (!q('status')) return;
      if (!lendoTomApi && (!tomApi || Date.now() - tomApi.em > 30000)) lerTomPelaApi(30000); // a cada 30 s com a janela aberta
      const t = tomApi, troca = (sel, v) => { const e = R.querySelector(sel); if (e && e.textContent !== v) e.textContent = v; };
      const chip = (acao, v) => { const e = R.querySelector(`[data-jt-chip="${acao}"]`); if (!e) return; e.style.display = v ? '' : 'none'; if (e.textContent !== v) e.textContent = v; };
      troca('[data-jt="marcasTom"]', String(fmt(t ? t.marcas : stats.marcasTom)));
      chip('espolios', t?.espolios != null ? `${fmt(t.espolios)} espólios` : stats.espoliosTom != null ? `${fmt(stats.espoliosTom)} espólios` : '');
      const ctr = t ? t.contrato : (stats.contratoTxt && stats.contratoTxt !== 'sem contrato' ? stats.contratoTxt : null);
      chip('contrato', ctr ? 'ativo' : '');
      troca('[data-jt-curto="contrato"]', ctr ? `${ctr} · toque para ver os chefes ou desistir` : 'Sem contrato agora · toque para ver os chefes e escolher um');
      const chefe = chefesConhecidos.find((c) => c.ativa) || chefesConhecidos.find((c) => c.doDia), ic = R.querySelector('[data-jt-img="contrato"]');
      if (chefe?.img && ic && ic.getAttribute('src') !== urlJogo(chefe.img)) ic.src = urlJogo(chefe.img);
      const minha = t?.chaves.find((c) => c.nome === CONFIG.masmorra);
      chip('chave', minha ? `${minha.qtd != null ? fmt(minha.qtd) : '?'} na mochila · ${minha.feito}/${minha.total}` : '');
      troca('[data-jt-curto="masmorra"]', `O bot entra agora na ${CONFIG.masmorra}`);
      troca('[data-jt-curto="chave"]', `O bot entrega os espólios das chaves marcadas no painel · ou toque numa chave abaixo`);
      const htmlProc = t ? (t.procurados.length ? t.procurados.map((x) => `<span class="do-dia__botao" title="${esc(x.nome)}${x.tem ? ` · ${fmt(x.tem)} na mochila` : ''}"><span class="slot slot--mini"><img alt="${esc(x.nome)}" src="${esc(imgItemJogo(x.id))}">${x.tem ? `<span class="jt-q">${fmt(x.tem)}</span>` : ''}</span></span>`).join('') : '<span class="procurados__sub">nenhum agora</span>') : '';
      if (q('procurados').dataset.h !== htmlProc) { q('procurados').dataset.h = htmlProc; q('procurados').innerHTML = htmlProc; }
      const falta = t?.procTroca ? t.procTroca - Date.now() : 0;
      troca('[data-jt="procTroca"]', 'valem ×2' + (falta > 0 ? ` · trocam em ${falta >= 172800000 ? Math.floor(falta / 86400000) + ' dias' : falta >= 3600000 ? Math.ceil(falta / 3600000) + ' h' : Math.ceil(falta / 60000) + ' min'}` : ''));
      const htmlCh = t ? (t.chaves.length ? t.chaves.map((c) => `<button type="button" class="jt-ch texto-contornado${c.qtd ? ' ok' : ''}${c.entrega ? ' tem' : ''}" data-jt-chave="${esc(c.nome)}" title="${esc(c.nome)}: toque para o bot entregar ao Tom os espólios desta chave"${ocupado ? ' disabled' : ''}><img alt="" src="${esc(imgItemJogo(itemDaChave(masmorrasConhecidas.find((m) => m.nome === c.nome) || {}) || 'chave-do-deserto'))}" onerror="this.src='${location.origin}/assets/itens/chave-do-deserto.webp'"><span>${esc(c.chave)}</span><b>${c.qtd != null ? `${fmt(c.qtd)} na mochila` : '?'} · ${c.feito}/${c.total}${c.entrega ? ' · <i>📦 entregar</i>' : ''}</b></button>`).join('') : '<div class="jt-ch"><span>abra a tela das chaves no Tom uma vez</span></div>') : '';
      if (q('chaves').dataset.h !== htmlCh) { q('chaves').dataset.h = htmlCh; q('chaves').innerHTML = htmlCh; }
      troca('[data-jt="lido"]', t ? `lido do jogo às ${new Date(t.em).toLocaleTimeString('pt-BR').slice(0, 5)}` : 'lendo do jogo…');
      troca('[data-jt="status"]', el('.bc-status')?.textContent || '—');
      for (const b of R.querySelectorAll('.servico[data-jt]')) b.disabled = ocupado && !['abrir', 'espolios', 'colecao', 'recompensas', 'contrato'].includes(b.dataset.jt);
      renderEscolhaTom();
    }
    // 🦴 escolher o que vender ao Tom ou doar à coleção, na própria janela do Tom, como a tela do jogo:
    // a lista dos espólios da mochila (imagem, raridade, quantos, Marcas de cada um ou quanto a coleção aceita),
    // filtros por raridade, Marcar os comuns / todos / como o bot, e a confirmação. Vende por POST tom/vender e doa por POST tom/doar.

    // ---------- 🎁 Recompensas do Tom: o que cada anel, mascote, aparência e peça astral pede e de onde vem ----------
    // O servidor manda personagem.recompensas {id: {receita:[{item, quantidade}], entregues:{item: n}}}; a origem de cada item
    // vem dos dados do jogo: espólio de área, prêmio de chefe do Tom, prêmio de masmorra ou a loja do Chefe do Mundo.
    const CATS_RECOMPENSA = [['anel', '💍 Anéis'], ['mascote', '🐾 Mascotes'], ['aparencia', '👤 Aparências'], ['astral', '✨ Conjunto Astral']];
    const LUGARES_ASTRAL = { arma: 'Arma', 'mao-secundaria': 'Mão secundária', cabeca: 'Elmo', armadura: 'Armadura', pernas: 'Calça', pes: 'Botas' };
    let recompensasCache = null; // { em, lista } — a última leitura (a proteção usa as seguidas)
    function origemDoItem(id, F) {
      const a = F?.areasEspolios?.find((x) => x.itens.includes(id));
      if (a) { const k = a.itens.indexOf(id), rar = a.itens.length === 6 ? (k < 3 ? 'comum' : k < 5 ? 'incomum' : 'raro') : (F.R?.[id]?.raridade || 'comum'); return { tipo: 'area', area: a.area, texto: `caça em ${nomeDaArea(a.area) || a.area}`, rar }; }
      const tem = (x) => { try { return JSON.stringify(x || '').includes(`"${id}"`); } catch { return false; } };
      const c = F?.chefes?.find((x) => tem(x.premio));
      if (c) return { tipo: 'chefe', area: c.area, texto: `prêmio do chefe ${c.nome} (contrato do Tom${c.area ? `, ${nomeDaArea(c.area) || c.area}` : ''})` };
      const d = F?.dungeons?.find((x) => tem(x.premio));
      if (d) return { tipo: 'masmorra', texto: `prêmio da masmorra ${d.nome}` };
      if (F?.lojaMundo?.includes(id)) return { tipo: 'mundo', texto: 'loja do Chefe do Mundo (Tesouros, por Insígnias)' };
      return { tipo: '?', texto: 'origem não encontrada nos dados do jogo' };
    }
    function nomeRecompensa(id, info, F, classe) {
      const R = F?.R || {};
      if (/^astral-/.test(id)) { const resto = id.replace(/^astral-/, ''), lugar = resto.replace(/-(guerreiro|arqueiro|mago)$/, ''); return F?.nomesAstral?.[resto] || R[id]?.nome || `${LUGARES_ASTRAL[lugar] || lugar} (Conjunto Astral)`; }
      if (info?.item && R[info.item]?.nome) return R[info.item].nome;
      if (info?.aparencia != null) { const v = (typeof OFICIAIS !== 'undefined' ? OFICIAIS.visual : []).find(([n]) => +n === info.aparencia); if (v) return v[1]; }
      if (info?.nome) return info.nome;
      if (info?.mascote) { const m = (typeof OFICIAIS !== 'undefined' ? OFICIAIS.mascote : []).find(([k]) => k === info.mascote); if (m) return m[1]; }
      return id.replace(/-/g, ' ').replace(/^\w/, (x) => x.toUpperCase());
    }
    function montarRecompensas(p, F) {
      const lista = [], classe = p.classe || minhaClasse(), bolsa = p.bolsa || {};
      for (const [id, r] of Object.entries(p.recompensas || {})) {
        if (!Array.isArray(r?.receita)) continue;
        const m = id.match(/^astral-.+-(guerreiro|arqueiro|mago)$/);
        if (m && classe && m[1] !== classe) continue;                       // só as peças da classe do herói
        const info = F?.recompensasInfo?.[id] || {};
        const cat = m ? 'astral' : info.mascote ? 'mascote' : info.aparencia != null ? 'aparencia' : 'anel';
        const itens = r.receita.map((x) => {
          const q = +x.quantidade || 0, ent = Math.min(q, +r.entregues?.[x.item] || 0), moch = +bolsa[x.item] || 0;
          return { item: x.item, nome: F?.R?.[x.item]?.nome || nomeDoEspolio(x.item), q, ent, moch, falta: Math.max(0, q - ent - moch), origem: origemDoItem(x.item, F) };
        });
        const total = itens.reduce((t, x) => t + x.q, 0), feito = itens.reduce((t, x) => t + Math.min(x.q, x.ent + x.moch), 0), ent = itens.reduce((t, x) => t + x.ent, 0);
        // o mesmo ícone que o jogo mostra: anel = item; mascote = arte do monstro; aparência = rosto do herói nela; peça astral = item
        const ap = p.aparencia || {};
        const img = cat === 'anel' && info.item ? imgItemJogo(info.item)
          : cat === 'mascote' ? `${location.origin}/assets/monstros/${info.monstro || info.mascote}.webp`
          : cat === 'aparencia' ? `${location.origin}/assets/herois/${classe}-${ap.sexo || 'masculino'}-${info.aparencia}-rosto.webp?r=11`
          : cat === 'astral' ? `${location.origin}/assets/itens/${id}.webp`
          : imgItemJogo((itens.find((x) => x.origem.tipo !== 'area') || itens[0])?.item);
        lista.push({ id, cat, nome: nomeRecompensa(id, info, F, classe), img, itens, total, feito, ent, recebida: !!r.recebida, pronta: itens.every((x) => x.ent + x.moch >= x.q) });
      }
      return lista;
    }
    function itensDasRecompensasSeguidas() {
      const seg = new Set(CONFIG.recompensasSeguir || []); if (!seg.size) return [];
      const rec = estadoJogo?.personagem?.recompensas;
      if (rec) { // o que as seguidas ainda pedem (o que já foi entregue sai da proteção)
        const out = [];
        for (const id of seg) for (const x of rec[id]?.receita || []) if ((+rec[id].entregues?.[x.item] || 0) < (+x.quantidade || 0)) out.push(x.item);
        stats.recProtegidos = out; return out;
      }
      return stats.recProtegidos || [];
    }
    async function carregarRecompensasTom() {
      const E = escolhaTom; if (!E) return;
      E.carregando = true; renderEscolhaTom();
      try {
        const [F] = await Promise.all([carregarFichaDoJogo(), lerCatalogo().catch(() => null)]);
        const p = (await lerEstadoDoJogo(0))?.personagem;
        if (!p?.recompensas) throw new Error('não deu para ler as recompensas do herói');
        E.lista = montarRecompensas(p, F); recompensasCache = { em: Date.now(), lista: E.lista };
        itensDasRecompensasSeguidas();
      } catch (e) { E.lista = E.lista || []; E.msg = '❌ ' + e.message; }
      E.carregando = false; renderEscolhaTom();
    }
    function renderRecompensasTom(box) {
      const E = escolhaTom, seg = new Set(CONFIG.recompensasSeguir || []), aberto = E.aberto || '';
      const filtro = E.filtro || '', vis = (E.lista || []).filter((x) => !filtro || (filtro === 'seguidas' ? seg.has(x.id) : x.cat === filtro));
      const pct = (x) => (x.total ? Math.floor((100 * x.feito) / x.total) : 0);
      const corOrigem = { area: '#7fe08a', chefe: '#ffb347', masmorra: '#9fc6ff', mundo: '#d9a6ff', '?': '#e89c9c' };
      let h = `<div class="oficina__topo oficina__topo--linha"><button type="button" class="botao botao--secundario botao--pequeno" data-jte="voltar">‹ Voltar</button><span class="oficina__rotulo">Toque numa recompensa para ver os itens</span></div>`;
      h += `<div class="jt-filtros" style="flex-wrap:wrap">${[['', 'Todas'], ...CATS_RECOMPENSA, ['seguidas', '⭐ Seguidas']].map(([k, n]) => `<button type="button" class="botao botao--secundario botao--pequeno${filtro === k ? ' on' : ''}" data-jtr-f="${k}">${n} (${(E.lista || []).filter((x) => !k || (k === 'seguidas' ? seg.has(x.id) : x.cat === k)).length})</button>`).join('')}</div>`;
      if (E.carregando && !E.lista) h += '<div class="procurados__sub">lendo as recompensas…</div>';
      else if (!vis.length) h += `<div class="procurados__sub">${filtro === 'seguidas' ? 'Nenhuma seguida: toque em ☆ numa recompensa para o bot guardar os itens dela.' : 'nenhuma recompensa aqui'}</div>`;
      for (const [cat, titulo] of CATS_RECOMPENSA) {
        const doGrupo = vis.filter((x) => x.cat === cat); if (!doGrupo.length) continue;
        h += `<div class="oficina__topo"><span class="oficina__rotulo">${titulo}</span></div><div class="jt-rec">`;
        for (const x of doGrupo) {
          const on = aberto === x.id, s = seg.has(x.id);
          h += `<div class="jt-rc${on ? ' on' : ''}${x.recebida ? ' ok' : ''}"><div class="jt-rc-t" data-jtr-abrir="${esc(x.id)}"><span class="slot slot--mini"><img alt="" src="${esc(x.img)}"></span><span class="jt-rc-n"><b>${esc(x.nome)}</b><small>${x.recebida ? '✅ recebida' : x.pronta ? '📦 tudo na mochila: entregue ao Tom' : `${pct(x)}% · ${fmt(x.ent)} entregues de ${fmt(x.total)}`}</small><i class="jt-bar"><i style="width:${pct(x)}%"></i></i></span><button type="button" class="jt-estrela${s ? ' on' : ''}" data-jtr-seguir="${esc(x.id)}" title="${s ? 'Deixar de seguir' : 'Seguir: o bot não vende nem doa os itens que ela ainda pede'}">${s ? '⭐' : '☆'}</button></div>`;
          if (on) h += `<div class="jt-rc-i">${x.itens.map((i) => `<div class="jt-it"><span class="slot slot--mini slot--${i.origem.rar || 'comum'}"><img alt="" src="${esc(imgItemJogo(i.item))}"></span><span class="jt-rc-n"><b>${esc(i.nome)}</b><small style="color:${corOrigem[i.origem.tipo] || '#ccc'}">${esc(i.origem.texto)}</small><small>${fmt(i.ent)}/${fmt(i.q)} entregues · ${fmt(i.moch)} na mochila${i.falta ? ` · <span class="jt-tag">faltam ${fmt(i.falta)}</span>` : ' · <span class="jt-proc">✓</span>'}</small></span></div>`).join('')}</div>`;
          h += '</div>';
        }
        h += '</div>';
      }
      // onde caçar: o que falta das seguidas (ou de todas, sem nenhuma seguida), por área
      const base = (E.lista || []).filter((x) => !x.recebida && (!seg.size || seg.has(x.id)));
      const porArea = {}, outros = {};
      for (const x of base) for (const i of x.itens) {
        if (!i.falta) continue;
        if (i.origem.tipo === 'area') { const k = i.origem.area; (porArea[k] ||= { nome: nomeDaArea(k) || k, itens: {} }).itens[i.nome] = (porArea[k].itens[i.nome] || 0) + i.falta; }
        else { const k = i.origem.tipo === 'chefe' ? 'Chefes do Tom (contratos)' : i.origem.texto.replace(/ \(.*\)$/, ''); (outros[k] ||= {})[i.nome] = (outros[k][i.nome] || 0) + i.falta; }
      }
      const areas = Object.values(porArea).sort((a, b) => Object.values(b.itens).reduce((s, v) => s + v, 0) - Object.values(a.itens).reduce((s, v) => s + v, 0));
      if (areas.length || Object.keys(outros).length) {
        h += `<div class="oficina__topo"><span class="oficina__rotulo">🗺️ O que falta, por lugar${seg.size ? ' (seguidas)' : ' (todas)'}</span></div><div class="jt-chaves">`;
        h += areas.map((a) => `<div class="jt-ch"><span>${esc(a.nome)}</span><b>${Object.entries(a.itens).map(([n, v]) => `${esc(n)} ×${fmt(v)}`).join(' · ')}</b></div>`).join('');
        h += Object.entries(outros).map(([o, l]) => `<div class="jt-ch"><span>${esc(o)}</span><b>${Object.entries(l).map(([n, v]) => `${esc(n)} ×${fmt(v)}`).join(' · ')}</b></div>`).join('');
        h += '</div>';
      }
      if (E.msg) h += `<div class="jt-aviso">${esc(E.msg)}</div>`;
      h += `<div class="procurados__sub" style="margin-top:6px">⭐ Seguir protege da venda e da doação os itens que a recompensa ainda pede. A entrega é no Tom do jogo (Recompensas).</div>`;
      if (box.dataset.h !== h) { box.dataset.h = h; box.innerHTML = h; }
    }
    function cliqueRecompensasTom(ev) {
      const E = escolhaTom, b = ev.target.closest('[data-jtr-f],[data-jtr-abrir],[data-jtr-seguir]'); if (!b) return false;
      if (b.dataset.jtrSeguir) {
        const id = b.dataset.jtrSeguir, l = new Set(CONFIG.recompensasSeguir || []);
        l.has(id) ? l.delete(id) : l.add(id);
        CONFIG.recompensasSeguir = [...l]; guardarCfg('recompensasSeguir'); itensDasRecompensasSeguidas();
        status(l.has(id) ? `⭐ seguindo ${E.lista?.find((x) => x.id === id)?.nome || id}: o bot guarda os itens dela` : 'recompensa deixada de seguir');
      } else if (b.dataset.jtrAbrir) E.aberto = E.aberto === b.dataset.jtrAbrir ? '' : b.dataset.jtrAbrir;
      else if (b.dataset.jtrF != null) E.filtro = b.dataset.jtrF;
      renderEscolhaTom(); return true;
    }
    // ---------- 👹 Contratos de chefes na janela do Tom: o contrato atual (com Desistir), todos os chefes e Aceitar ----------
    // Aceitar e desistir são os pedidos dos botões do jogo (chefes/{id}/aceitar e chefes/{id}/cancelar).
    async function carregarContratosTom() {
      const E = escolhaTom; if (!E) return;
      E.carregando = true; renderEscolhaTom();
      try {
        const [F, cat] = await Promise.all([carregarFichaDoJogo(), lerCatalogo().catch(() => null)]), p = (await lerEstadoDoJogo(0))?.personagem;
        if (!F?.chefes?.length || !p?.chefes) throw new Error('não deu para ler os chefes');
        const nv = +p.nivel || meuNivel(), et = F.etapasChefes || [], meta = et.length ? et[et.length - 1].vitorias : 15, travados = new Set(p.itensTravados || []);
        E.marcas = +p.marcas || 0; E.lutando = !!p.naDungeon; E.diaVira = +p.doDia?.trocaEm || 0;
        E.lista = F.chefes.filter((c) => p.chefes[c.id]).map((c) => {
          const s = p.chefes[c.id], k = s.contrato, area = cat?.areas?.find((a) => a.id === c.area), curto = k ? !!k.curto : (+s.tentativas || 0) > 0;
          let novo = null; try { novo = F.pedidoContrato?.(c, curto) || null; } catch {}
          const ped = k?.pedido || novo || {};
          return {
            id: c.id, nome: c.nome, luta: c.nivelMinimo, nivel: Math.min(c.nivelMinimo, area?.niveis?.min ?? c.nivelMinimo), area: area?.nome || c.area, img: imgMonstro(c.arte), bg: `/assets/cenarios/${c.area}-mini.webp`,
            doDia: p.doDia?.chefe === c.id, vit: +(s.contadas ?? s.vitorias) || 0, meta, ativo: !!k, abates: +k?.abates || 0, pede: +ped.abates || 0, marcas: ped.marcas ?? null,
            itens: (ped.espolios || []).map((e) => ({ item: e.item, nome: F.R?.[e.item]?.nome || nomeDoEspolio(e.item), q: +e.quantidade || 0, ent: Math.min(+e.quantidade || 0, +k?.entregues?.[e.item] || 0), moch: travados.has(e.item) ? 0 : +p.bolsa?.[e.item] || 0 })),
          };
        });
        E.nv = nv;
      } catch (e) { E.lista = E.lista || []; E.msg = '❌ ' + e.message; }
      E.carregando = false; renderEscolhaTom();
    }
    function renderContratosTom(box) {
      const E = escolhaTom, L = E.lista || [], atual = L.find((c) => c.ativo), marcasTxt = (n) => `${fmt(n)} ${n === 1 ? 'Marca' : 'Marcas'}`;
      const ret = (c) => `<span class="jt-ret" style="background-image:url('${esc(urlJogo(c.bg))}')"><img alt="" src="${esc(urlJogo(c.img))}"></span>`;
      const itens = (c) => c.itens.map((i) => `<div class="jt-it"><span class="slot slot--mini"><img alt="" src="${esc(imgItemJogo(i.item))}"></span><span class="jt-rc-n"><b>${esc(i.nome)}</b><small>${c.ativo ? `${fmt(i.ent)}/${fmt(i.q)} entregues` : `pede ${fmt(i.q)}`} · ${fmt(i.moch)} na mochila</small></span></div>`).join('');
      const nomeDia = (c) => (c.doDia ? ' <span class="jt-tag">★ do dia</span>' : ''), trofeu = (c) => (c.vit >= c.meta ? `🥇 ${fmt(c.vit)} vitórias` : `${fmt(c.vit)}/${c.meta} vitórias`);
      const off = E.enviando ? ' disabled' : '';
      let h = '<div class="jt-ctr"><div class="jt-topo"><button type="button" class="botao botao--secundario botao--pequeno" data-jte="voltar">‹ Voltar</button><span>Toque num chefe para ver o que ele pede</span></div>';
      if (E.msg) h += `<div class="jt-aviso">${esc(E.msg)}</div>`;
      if (E.carregando && !E.lista) h += '<div class="procurados__sub">lendo os chefes…</div>';
      if (atual) {
        const pct = atual.pede ? Math.min(100, Math.floor(100 * atual.abates / atual.pede)) : 0;
        h += `<section><h4 class="jt-tit">Contrato atual</h4><div class="jt-rec"><div class="jt-rc on"><div class="jt-rc-t" style="cursor:default">${ret(atual)}<span class="jt-rc-n"><b>${esc(atual.nome)}${nomeDia(atual)}</b><small>${esc(atual.area)} · luta no nível ${atual.luta}</small><small>${fmt(atual.abates)}/${fmt(atual.pede)} abates</small><i class="jt-bar"><i style="width:${pct}%"></i></i></span></div><div class="jt-rc-i">${itens(atual)}`;
        if (E.confirmar) {
          const perde = [atual.marcas > 0 ? `as ${marcasTxt(atual.marcas)} pagas` : '', atual.abates > 0 ? `${fmt(atual.abates)} abates` : '', ...atual.itens.filter((i) => i.ent > 0).map((i) => `${fmt(i.ent)} ${i.nome}`)].filter(Boolean);
          h += `<div class="jt-aviso"><b>Desistir do contrato de ${esc(atual.nome)}?</b> ${perde.length ? `Você perde ${esc(perde.join(', '))}. O Tom não devolve.` : 'Você ainda não fez nada neste contrato.'} Para lutar com ele depois, só com um contrato novo, do zero.${tarefas.contrato.ligada ? ' O bot de contratos está ligado: ele não pega este chefe de novo hoje, mas pode aceitar outro que esteja marcado.' : ''}</div><div class="jt-conf"><button type="button" class="botao botao--secundario" data-jtc="manter"${off}>Manter</button><button type="button" class="botao botao--perigo" data-jtc="desistir"${off}>${E.enviando ? 'Desistindo…' : 'Desistir'}</button></div>`;
        } else h += `<div class="jt-conf"><button type="button" class="botao botao--secundario" data-jtc="perguntar"${off || (E.lutando ? ' disabled' : '')}>Desistir do contrato</button><button type="button" class="botao" data-jtc="cuidar" title="O bot entrega os espólios que tiver e luta com o chefe se já estiver pronto"${off || (ocupado ? ' disabled' : '')}>Cuidar agora</button></div>`;
        h += '</div></div></div></section>';
      } else if (E.lista?.length) h += `<div class="procurados__sub">Sem contrato agora. Escolha um chefe abaixo, ou <button type="button" class="jt-fz" data-jtc="cuidar"${ocupado ? ' disabled' : ''}>🤖 deixe o bot escolher</button></div>`;
      const libera = L.filter((c) => !c.ativo && c.nivel <= E.nv), tranca = L.filter((c) => !c.ativo && c.nivel > E.nv).sort((a, b) => a.nivel - b.nivel);
      const linha = (c) => {
        const on = E.aberto === c.id, faz = chefesMarcados.includes(c.nome), preso = c.nivel > E.nv, falta = c.marcas != null ? c.marcas - E.marcas : 0;
        let r = `<div class="jt-rc${on ? ' on' : ''}${preso ? ' tranca' : ''}"><div class="jt-rc-t" data-jtc-abrir="${esc(c.id)}">${ret(c)}<span class="jt-rc-n"><b>${esc(c.nome)}${nomeDia(c)}</b><small>${esc(c.area)} · luta no nível ${c.luta}</small><small>${preso ? `🔒 contrato a partir do nível ${c.nivel}` : trofeu(c)}${desistiuDe(c.nome) ? ' · <span class="jt-tag">você desistiu hoje</span>' : ''}</small></span>${preso ? '' : `<button type="button" class="jt-fz${faz ? ' on' : ''}" data-jtc-fazer="${esc(c.nome)}" title="O bot faz este chefe (em rodízio com os outros marcados)">${faz ? '✓ fazer' : 'fazer'}</button>`}</div>`;
        if (on) {
          r += `<div class="jt-rc-i"><div class="jt-aviso">Pede ${fmt(c.pede)} abates em ${esc(c.area)}${c.marcas != null ? ` e ${marcasTxt(c.marcas)} para entrar (você tem ${fmt(E.marcas)})` : ''}, mais:</div>${itens(c)}`;
          if (!preso) r += atual ? `<div class="procurados__sub">Um contrato por vez: termine ou desista de ${esc(atual.nome)} antes.</div>` : falta > 0 ? `<div class="procurados__sub">Faltam ${marcasTxt(falta)}.</div>` : `<button type="button" class="botao" data-jtc-aceitar="${esc(c.id)}"${off || (E.lutando ? ' disabled' : '')}>${E.enviando ? 'Aceitando…' : c.marcas ? `Aceitar por ${marcasTxt(c.marcas)}` : 'Aceitar contrato'}</button>`;
          r += '</div>';
        }
        return r + '</div>';
      };
      if (libera.length) h += `<section><h4 class="jt-tit">Chefes do seu nível (${libera.length})</h4><div class="jt-rec">${libera.map(linha).join('')}</div></section>`;
      if (tranca.length) h += `<section><h4 class="jt-tit"><span>Próximos (${tranca.length})</span><button type="button" class="botao botao--secundario botao--pequeno" data-jtc="todos">${E.todos ? 'Esconder' : 'Ver todos'}</button></h4>${E.todos ? `<div class="jt-rec">${tranca.map(linha).join('')}</div>` : `<div class="procurados__sub">Próximo: ${esc(tranca[0].nome)}, no nível ${tranca[0].nivel}</div>`}</section>`;
      h += '</div>';
      if (box.dataset.h !== h) { box.dataset.h = h; box.innerHTML = h; }
    }
    function cliqueContratosTom(ev) {
      const E = escolhaTom, b = ev.target.closest('[data-jtc],[data-jtc-fazer],[data-jtc-aceitar],[data-jtc-abrir]'); if (!b) return false;
      if (b.disabled) return true;
      const a = b.dataset.jtc;
      if (b.dataset.jtcFazer) {
        const nome = b.dataset.jtcFazer;
        chefesMarcados = chefesMarcados.includes(nome) ? chefesMarcados.filter((n) => n !== nome) : [...chefesMarcados, nome];
        persistir(); render();
        status(chefesMarcados.length ? `contrato: faz ${chefesMarcados.join(', ')}` : CONFIG.chefeDoDia ? 'contrato: só o Chefe do dia' : 'contrato: nenhum chefe marcado');
      } else if (b.dataset.jtcAceitar) { enviarContratoTom('aceitar', b.dataset.jtcAceitar); return true; }
      else if (b.dataset.jtcAbrir) E.aberto = E.aberto === b.dataset.jtcAbrir ? '' : b.dataset.jtcAbrir;
      else if (a === 'perguntar') { E.confirmar = true; E.msg = ''; }
      else if (a === 'manter') E.confirmar = false;
      else if (a === 'todos') E.todos = !E.todos;
      else if (a === 'desistir') { const c = E.lista?.find((x) => x.ativo); if (c && E.confirmar) enviarContratoTom('cancelar', c.id); return true; }
      else if (a === 'cuidar') {
        if (ocupado) { status('bot ocupado — tente de novo em instantes'); return true; }
        E.msg = ''; Promise.resolve(api.contratoAgora()).then(() => { if (escolhaTom === E) carregarContratosTom(); });
      }
      renderEscolhaTom(); return true;
    }
    async function enviarContratoTom(acao, id) {
      const E = escolhaTom, c = E?.lista?.find((x) => x.id === id); if (!c || E.enviando) return;
      if (tarefaAtual === 'contrato') { E.msg = '⏳ O bot está cuidando do contrato agora. Tente de novo em instantes.'; return renderEscolhaTom(); }
      E.enviando = true; E.msg = ''; renderEscolhaTom();
      try {
        await postJogo(`chefes/${encodeURIComponent(id)}/${acao}`);
        if (acao === 'cancelar') {
          chefesDesistidos = Object.fromEntries(Object.entries(chefesDesistidos).filter(([, ate]) => ate > Date.now()));
          chefesDesistidos[c.nome] = E.diaVira > Date.now() ? E.diaVira : Date.now() + 86400000;
          contrato = null; ultimoChefe = c.nome; stats.contratoTxt = 'sem contrato';
          E.msg = `✅ Você desistiu do contrato de ${c.nome}.`;
        } else { delete chefesDesistidos[c.nome]; E.aberto = ''; E.msg = `✅ Contrato aceito: ${c.nome}.${tarefas.contrato.ligada ? '' : ' O bot de contratos está desligado: ligue no painel para ele cuidar.'}`; }
        if (tarefas.contrato.ligada) tarefas.contrato.proxima = Date.now() + (acao === 'cancelar' ? 60000 : 5000); // ao desistir, um minuto para você escolher outro
        persistir(); status('👹 ' + E.msg.slice(2));
      } catch (e) { E.msg = '❌ ' + e.message; }
      E.enviando = false; E.confirmar = false;
      if (escolhaTom === E) await carregarContratosTom();
      if (!ocupado) lerChefes().catch(() => {});
      lerTomPelaApi(0);
    }
    let escolhaTom = null; // { modo: 'vender'|'doar'|'recompensas', lista, marcados:Set, filtro, confirmar, msg, carregando, enviando }
    const RARIDADES_TOM = { comum: 'Comum', incomum: 'Incomum', raro: 'Raro' };
    function abrirEscolhaTom(modo) {
      escolhaTom = { modo, lista: null, marcados: new Set(), filtro: '', confirmar: false, msg: '', carregando: false, enviando: false };
      const R = janelaTom?.raiz; if (R) (R.querySelector('[data-jt="escolha"]') || {}).scrollTop = 0;
      renderJanelaTom(); carregarEscolhaTom();
    }
    async function carregarEscolhaTom() {
      const E = escolhaTom; if (!E) return;
      if (E.modo === 'recompensas') return carregarRecompensasTom();
      if (E.modo === 'contrato') return carregarContratosTom();
      E.carregando = true; renderEscolhaTom();
      try {
        const F = await carregarFichaDoJogo(), p = (await lerEstadoDoJogo(0))?.personagem;
        if (!F?.R || !p?.bolsa) throw new Error('não deu para ler a mochila');
        if (E.modo === 'doar' && !F.bronzeColecao) throw new Error('não consegui ler a lista da coleção do jogo');
        const R = F.R, travados = new Set(p.itensTravados || []), presos = p.mercado?.travados || {}, proc = p.procurados?.itens || [], prot = protegidosDoBot(), ouro = F.etapasTrofeu?.ouro || 2.5;
        const lista = [];
        for (const [item, q0] of Object.entries(p.bolsa)) {
          const d = R[item], qtd = (+q0 || 0) - (+presos[item] || 0);
          if (!d || d.tipo !== 'colecionavel' || qtd <= 0) continue;
          let especial = false; try { especial = !!F.especialDoTom?.(item); } catch {}
          const raridade = d.raridade === 'raro' || d.raridade === 'incomum' ? d.raridade : 'comum';
          const e = { item, nome: d.nome || nomeDoEspolio(item), raridade, qtd, travado: travados.has(item), protegido: prot.has(item) || prot.has(String(d.nome || '').toLowerCase()), procurado: proc.includes(item) };
          if (E.modo === 'vender') {
            if (especial) continue; // o jogo não deixa vender esses ao Tom
            e.marcas = (d.marcas ?? Math.max(1, Math.round((d.precoVenda ?? 1) / 10))) * (e.procurado ? 2 : 1);
            e.leva = qtd;
          } else {
            const bronze = F.bronzeColecao[item]; if (!bronze) continue;
            const aceita = Math.ceil(bronze * ouro) - (+p.colecao?.[item] || 0); if (aceita <= 0) continue;
            e.aceita = aceita; e.leva = Math.min(qtd, aceita);
          }
          lista.push(e);
        }
        const ordemR = { raro: 0, incomum: 1, comum: 2 };
        lista.sort((a, b) => (a.travado - b.travado) || (b.procurado - a.procurado) || ordemR[a.raridade] - ordemR[b.raridade] || (b.marcas || 0) - (a.marcas || 0) || a.nome.localeCompare(b.nome, 'pt'));
        E.lista = lista; E.marcas = +p.marcas || 0;
        for (const id of [...E.marcados]) if (!lista.some((x) => x.item === id && !x.travado)) E.marcados.delete(id);
      } catch (e) { E.lista = E.lista || []; E.msg = '❌ ' + e.message; }
      E.carregando = false; renderEscolhaTom();
    }
    function renderEscolhaTom() {
      const R = janelaTom?.raiz; if (!R) return;
      const box = R.querySelector('[data-jt="escolha"]'), serv = R.querySelector('[data-jt="servicos"]'), procBox = R.querySelector('.procurados');
      const E = escolhaTom;
      if (box) box.style.display = E ? '' : 'none';
      if (serv) serv.style.display = E ? 'none' : '';
      if (procBox) procBox.style.display = E && E.modo !== 'vender' ? 'none' : '';
      const tit = R.querySelector('.titulo-tela__texto'); if (tit) tit.textContent = E ? (E.modo === 'vender' ? 'Vender espólios' : E.modo === 'doar' ? 'Coleção de espólios' : E.modo === 'contrato' ? 'Contratos' : 'Recompensas do Tom') : 'Tom';
      if (!E || !box) return;
      if (E.modo === 'recompensas') return renderRecompensasTom(box);
      if (E.modo === 'contrato') return renderContratosTom(box);
      const vender = E.modo === 'vender', marca = `<img alt="marcas" src="${location.origin}/assets/ui/marca.webp">`;
      const vis = (E.lista || []).filter((x) => !E.filtro || x.raridade === E.filtro);
      const sel = (E.lista || []).filter((x) => E.marcados.has(x.item));
      const qtd = sel.reduce((t, x) => t + x.leva, 0), marcas = sel.reduce((t, x) => t + x.leva * (x.marcas || 0), 0);
      const nRaras = sel.filter((x) => x.raridade !== 'comum').length, nProt = sel.filter((x) => x.protegido).length;
      let h = `<div class="oficina__topo oficina__topo--linha"><button type="button" class="botao botao--secundario botao--pequeno" data-jte="voltar">‹ Voltar</button><span class="oficina__rotulo">${vender ? 'Toque no que quer vender' : 'Toque no que quer doar'}</span></div>`;
      h += `<div class="jt-filtros">${[['', 'Todos'], ['comum', 'Comuns'], ['incomum', 'Incomuns'], ['raro', 'Raros']].map(([k, n]) => `<button type="button" class="botao botao--secundario botao--pequeno${E.filtro === k ? ' on' : ''}" data-jte-f="${k}">${n} (${(E.lista || []).filter((x) => !k || x.raridade === k).length})</button>`).join('')}</div>`;
      h += `<div class="oficina__topo"><span class="oficina__rotulo">Seus espólios</span></div><div class="jt-filtros jt-marcar">${sel.length ? '<button type="button" class="botao botao--secundario botao--pequeno oficina__marcar" data-jte="desmarcar">Desmarcar</button>' : ''}<button type="button" class="botao botao--secundario botao--pequeno oficina__marcar" data-jte="comuns">Marcar os comuns</button><button type="button" class="botao botao--secundario botao--pequeno oficina__marcar" data-jte="todos">Marcar todos</button><button type="button" class="botao botao--secundario botao--pequeno oficina__marcar" data-jte="bot" title="${vender ? 'Marca o que o bot venderia: as raridades marcadas no painel, sem os protegidos' : 'Marca o que o bot doaria: tudo o que a coleção aceita, sem os protegidos'}">🤖 Como o bot</button></div>`;
      if (E.carregando && !E.lista) h += '<div class="procurados__sub">lendo a mochila…</div>';
      else if (!vis.length) h += `<div class="procurados__sub">${E.lista?.length ? 'nenhum espólio desta raridade' : vender ? 'nenhum espólio para vender na mochila' : 'nenhum espólio da mochila que a coleção ainda aceita'}</div>`;
      else h += `<div class="lista-espolios" role="listbox">${vis.map((x) => {
        const on = E.marcados.has(x.item);
        const sub = `<span class="linha-espolio__raridade--${x.raridade}">${RARIDADES_TOM[x.raridade]} · </span>${x.travado ? 'Travado · destrave na Mochila' : `${fmt(x.qtd)} na mochila`}${x.procurado && vender ? ' · <span class="jt-proc">procurado ×2</span>' : ''}${x.protegido ? ' · <span class="jt-tag" title="O bot guarda este espólio (protegido, contrato, Grupo ou chave)">🛡️ o bot guarda</span>' : ''}`;
        const preco = vender ? `<span class="em-marcas">${fmt(x.marcas)} ${marca}</span><span class="linha-espolio__cada">cada</span>` : `<span class="linha-espolio__cada">aceita ${fmt(x.aceita)}</span>`;
        return `<button type="button" role="option" aria-selected="${on}" class="linha-espolio${on ? ' linha-espolio--marcada' : ''}" data-jte-item="${esc(x.item)}"${x.travado ? ' disabled' : ''}><span class="slot slot--${x.raridade} slot--mini" title="${esc(x.nome)}"><img alt="" src="${esc(imgItemJogo(x.item))}"><span class="slot__raridade" aria-hidden="true"></span></span><span class="linha-espolio__texto"><span class="linha-espolio__nome">${esc(x.nome)}</span><span class="linha-espolio__sub">${sub}</span></span><span class="linha-espolio__preco">${preco}</span><span class="linha-espolio__caixa" aria-hidden="true">${on ? '✓' : ''}</span></button>`;
      }).join('')}</div>`;
      const aviso = [nRaras ? `${nRaras === 1 ? '1 marcado é incomum ou raro' : `${nRaras} marcados são incomuns ou raros`}: servem para chaves e contratos.` : '', nProt ? `${nProt === 1 ? '1 marcado' : `${nProt} marcados`} o bot guarda (🛡️).` : ''].filter(Boolean).join(' ');
      h += '<div class="painel bancada mesa texto-contornado jt-bancada">';
      if (E.msg) h += `<div class="jt-aviso">${esc(E.msg)}</div>`;
      if (E.confirmar && sel.length) {
        h += `<div class="jt-aviso">${vender ? `Vender ${fmt(qtd)} espólios (${sel.length} tipos) ao Tom por cerca de ${fmt(marcas)} Marcas?` : `Doar ${fmt(qtd)} espólios (${sel.length} tipos) à coleção? Espólio doado não vale Marcas.`}${aviso ? ' ' + aviso : ''}</div><div class="jt-conf"><button type="button" class="botao botao--secundario" data-jte="cancelar">Cancelar</button><button type="button" class="botao" data-jte="confirmar"${E.enviando ? ' disabled' : ''}>${E.enviando ? (vender ? 'Vendendo…' : 'Doando…') : vender ? 'Vender' : 'Doar'}</button></div>`;
      } else {
        if (aviso) h += `<div class="jt-aviso">⚠️ ${esc(aviso)}</div>`;
        h += `<button type="button" class="botao bancada__acao${sel.length ? '' : ' botao--falta'}" data-jte="acao"${sel.length ? '' : ' disabled'}>${sel.length ? (vender ? `Vender ${fmt(qtd)} · ${fmt(marcas)} <span class="jt-m">${marca}</span>` : `Doar ${fmt(qtd)}`) : vender ? 'Marque o que vender' : 'Marque o que doar'}</button>`;
      }
      h += '</div>';
      if (box.dataset.h !== h) { box.dataset.h = h; box.innerHTML = h; }
    }
    function cliqueEscolhaTom(ev) {
      const E = escolhaTom; if (!E) return;
      if (E.modo === 'recompensas' && cliqueRecompensasTom(ev)) return;
      if (E.modo === 'contrato' && cliqueContratosTom(ev)) return;
      const b = ev.target.closest('[data-jte],[data-jte-f],[data-jte-item]'); if (!b || b.disabled) return;
      const livres = () => (E.lista || []).filter((x) => !x.travado && (!E.filtro || x.raridade === E.filtro));
      const mudou = () => { E.confirmar = false; E.msg = ''; renderEscolhaTom(); };
      if (b.dataset.jteItem) { const id = b.dataset.jteItem; E.marcados.has(id) ? E.marcados.delete(id) : E.marcados.add(id); return mudou(); }
      if (b.dataset.jteF != null) { E.filtro = b.dataset.jteF; return mudou(); }
      const a = b.dataset.jte;
      if (a === 'voltar') { escolhaTom = null; return renderJanelaTom(); }
      if (a === 'desmarcar') { E.marcados.clear(); return mudou(); }
      if (a === 'comuns') { livres().filter((x) => x.raridade === 'comum').forEach((x) => E.marcados.add(x.item)); return mudou(); }
      if (a === 'todos') { livres().forEach((x) => E.marcados.add(x.item)); return mudou(); }
      if (a === 'bot') { E.marcados.clear(); (E.lista || []).filter((x) => !x.travado && !x.protegido && (E.modo === 'doar' || raridades[x.raridade])).forEach((x) => E.marcados.add(x.item)); return mudou(); }
      if (a === 'acao') { E.confirmar = true; E.msg = ''; return renderEscolhaTom(); }
      if (a === 'cancelar') { E.confirmar = false; return renderEscolhaTom(); }
      if (a === 'confirmar') return enviarEscolhaTom();
    }
    async function enviarEscolhaTom() {
      const E = escolhaTom; if (!E || E.enviando) return;
      const sel = (E.lista || []).filter((x) => E.marcados.has(x.item) && !x.travado);
      if (!sel.length) return;
      const id = idPersonagem(); if (!id) return;
      E.enviando = true; renderEscolhaTom();
      const vender = E.modo === 'vender', itens = sel.map((x) => ({ item: x.item, quantidade: x.leva })), qtd = itens.reduce((t, x) => t + x.quantidade, 0);
      try {
        const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/tom/${vender ? 'vender' : 'doar'}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify({ itens }) });
        const j = await r.json().catch(() => null);
        estadoJogo = null;
        if (!r.ok) throw new Error(`o Tom recusou${j?.error?.message ? `: ${j.error.message}` : ` (${r.status})`}`);
        const depois = j?.personagem || j;
        if (vender) {
          const ganhou = Number.isFinite(+depois?.marcas) ? Math.max(0, +depois.marcas - (E.marcas || 0)) : 0;
          stats.espolios += qtd; stats.marcas += ganhou;
          E.msg = `✅ Vendeu ${fmt(qtd)} espólios (${sel.length} tipos) por ${fmt(ganhou)} Marcas.`;
        } else { stats.doados += qtd; colecaoVista = null; E.msg = `✅ Doou ${fmt(qtd)} espólios (${sel.length} tipos) à coleção 🏆`; }
        persistir(); status((vender ? '🦴 ' : '🏆 ') + E.msg.slice(2));
        E.marcados.clear();
      } catch (e) { E.msg = '❌ ' + e.message; }
      E.enviando = false; E.confirmar = false;
      await carregarEscolhaTom(); lerTomPelaApi(0);
    }

    // cria uma janela "picture-in-picture" (fica por cima de tudo); se não der, flutua dentro da página.
    // Só pode haver uma picture-in-picture por vez: se já houver (ex.: a do Tom), esta abre dentro da página.
    async function criarJanela(id, largura, altura, html, aoFechar, opcoes = {}) {
      let win = null, raiz;
      if (!opcoes.naPagina && !CONFIG.janelasNaPagina && window.documentPictureInPicture && !documentPictureInPicture.window) {
        try {
          win = await documentPictureInPicture.requestWindow({ width: largura, height: altura });
          win.document.body.style.cssText = 'margin:0;background:#2a2118';
          raiz = win.document.body;
          win.addEventListener('pagehide', aoFechar);
        } catch (e) { win = null; }
      }
      if (!win) {
        raiz = document.createElement('div');
        raiz.id = id;
        const p = (stats.posJanelas ||= {})[id]; // posição e tamanho que você deixou
        raiz.style.cssText = `position:fixed;z-index:2147483647;width:${p?.w || largura - 20}px;${p?.h ? `height:${p.h}px;` : 'max-height:85vh;'}overflow:auto;resize:both;min-width:220px;min-height:140px;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;left:${p ? Math.max(0, Math.min(p.x, innerWidth - 100)) : Math.max(0, innerWidth - largura - 300)}px;top:${p ? Math.max(0, Math.min(p.y, innerHeight - 40)) : 60}px`;
        document.body.appendChild(raiz);
      }
      raiz.innerHTML = html;
      opcoes.preencher?.(raiz); // conteúdo que entra antes de medir (senão parece que você redimensionou a janela)
      if (!win) { // arrastar pela barra de título
        raiz.querySelector('h3').style.touchAction = 'none'; raiz.querySelector('h3').addEventListener('pointerdown', (e) => {
          if (e.target.closest('button') || raiz.dataset.fixo === '1') return; // 📌 fixada: não arrasta
          const dx = e.clientX - raiz.offsetLeft, dy = e.clientY - raiz.offsetTop;
          const mover = (ev) => { raiz.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 100)) + 'px'; raiz.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; };
          const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); guardarPos(); };
          addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
        });
        const guardarPos = () => { if (!raiz.isConnected) return; stats.posJanelas[id] = { x: raiz.offsetLeft, y: raiz.offsetTop, ...(raiz.dataset.redim ? { w: raiz.offsetWidth, h: raiz.offsetHeight } : (stats.posJanelas[id]?.w ? { w: stats.posJanelas[id].w, h: stats.posJanelas[id].h } : {})) }; persistir(); };
        const w0 = raiz.offsetWidth, h0 = raiz.offsetHeight; let tRed = 0;
        if (window.ResizeObserver && !opcoes.alturaLivre) new ResizeObserver(() => { if (Math.abs(raiz.offsetWidth - w0) > 2 || Math.abs(raiz.offsetHeight - h0) > 2) { raiz.dataset.redim = '1'; clearTimeout(tRed); tRed = setTimeout(guardarPos, 400); } }).observe(raiz);
      }
      return { raiz, win };
    }

    // ---------- janela dos Contratos de chefes ----------
    // Ícone redondo próprio (imagem do chefe do contrato atual) + janela com todos os chefes que o
    // seu nível libera: imagem, área, nível, situação e a caixinha "fazer" (a mesma do painel).
    const IMG_CHEFE_PADRAO = location.origin + '/assets/monstros/skeleton-warrior.webp';
    const urlJogo = (u) => (u ? new URL(u, location.origin).href : '');

    // guarda tudo que a lista de contratos mostra (usado pela janela e pelo painel)
    function guardarChefes(chefes) {
      chefesConhecidos = chefes.map(({ nome, luta, contratoNv, area, situacao, img, bg, doDia, ativa }) => ({ nome, luta, contratoNv, area, situacao, img, bg, doDia, ativa }));
      persistir();
    }
    // lê a lista de contratos sempre que ela aparece na tela (sua ou do bot)
    function lerTelaContratos() {
      const linhas = $$('.chefe-linha').filter(visivel);
      if (!linhas.length) return;
      const chefes = linhas.map(lerLinhaChefe);
      if (JSON.stringify(chefes.map((c) => [c.nome, c.situacao])) !== JSON.stringify(chefesConhecidos.map((c) => [c.nome, c.situacao]))) guardarChefes(chefes);
      const ativo = chefes.find((c) => c.ativa);
      if (ativo && ativo.area && contrato?.chefe !== ativo.nome) {
        contrato = { chefe: ativo.nome, area: ativo.area, abatesOk: false, espolios: [], lutaPronta: false };
        stats.contratoTxt = `${ativo.nome} · ${ativo.situacao}`; persistir();
        if (tarefas.contrato.ligada) { status(`contrato ${ativo.nome}: vou caçar em ${ativo.area}`); tarefas.contrato.proxima = Date.now() + 3000; }
      }
    }
    async function lerChefes() {
      const lista = (await carregarFichaDoJogo().catch(() => null))?.chefes, p = (await lerEstadoDoJogo(0).catch(() => null))?.personagem;
      if (lista?.length && p?.chefes) {
        const cat = await lerCatalogo().catch(() => null), nomeArea = (a) => cat?.areas?.find((x) => x.id === a)?.nome || a;
        guardarChefes(lista.map((c) => { const k = p.chefes[c.id]?.contrato, ped = k?.pedido || c.contrato || {}; return { nome: c.nome, luta: c.nivelMinimo, contratoNv: 0, area: nomeArea(c.area), situacao: !k ? 'Sem contrato' : (k.abates || 0) < (ped.abates || 0) ? `${fmt(k.abates || 0)}/${fmt(ped.abates)} abates` : 'contrato ativo', img: imgMonstro(c.arte), bg: `/assets/cenarios/${c.area}-mini.webp`, doDia: p.doDia?.chefe === c.id, ativa: !!k }; }));
        status('contratos: atualizados pelo servidor'); return;
      }
      status('contratos: lendo…');
      await abrirContratos();
      guardarChefes($$('.chefe-linha').filter(visivel).map(lerLinhaChefe));
      status('contratos: atualizados');
    }
    async function abrirChefeNoJogo(nome) {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try {
        await abrirContratos();
        $$('.chefe-linha').filter(visivel).map(lerLinhaChefe).find((c) => c.nome === nome)?.linha.click();
      } catch (e) { status('contratos: ' + e.message); }
    }

    // ícone flutuante
    const atalhoChefes = document.createElement('button');
    atalhoChefes.id = 'bot-calibia-chefes';
    atalhoChefes.title = 'Contratos de chefes (arraste para mudar de lugar)';
    atalhoChefes.style.cssText = 'position:fixed;z-index:2147483646;width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee center/cover;'
      + 'cursor:pointer;box-shadow:0 4px 14px #0008;padding:0;overflow:hidden;touch-action:none;user-select:none';
    document.body.appendChild(atalhoChefes);
    const posicionarChefes = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 60));
      atalhoChefes.style.left = x + 'px'; atalhoChefes.style.top = y + 'px';
      stats.posChefes = { x, y };
    };
    stats.posChefes ? posicionarChefes(stats.posChefes.x, stats.posChefes.y) : posicionarChefes(innerWidth - 80, innerHeight - 250);
    let arrastouChefes = false;
    atalhoChefes.addEventListener('pointerdown', (e) => {
      const x0 = e.clientX, y0 = e.clientY, dx = x0 - atalhoChefes.offsetLeft, dy = y0 - atalhoChefes.offsetTop;
      arrastouChefes = false;
      const mover = (ev) => {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastouChefes = true;
        if (arrastouChefes) posicionarChefes(ev.clientX - dx, ev.clientY - dy);
      };
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); if (arrastouChefes) persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
    });
    atalhoChefes.addEventListener('click', () => { if (!arrastouChefes) abrirJanelaChefes(); });
    function atualizarAtalhoChefes() {
      const ativo = chefesConhecidos.find((c) => c.ativa);
      const alvo = ativo || chefesConhecidos.find((c) => chefesMarcados.includes(c.nome));
      const html = `<span style="position:absolute;inset:0;background:${alvo?.bg ? `url('${urlJogo(alvo.bg)}') center/cover` : 'none'};opacity:.55"></span>`
        + `<img src="${urlJogo(alvo?.img) || IMG_CHEFE_PADRAO}" alt="" style="position:absolute;inset:4px 4px 10px;width:calc(100% - 8px);height:calc(100% - 14px);object-fit:contain;image-rendering:pixelated">`
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${ativo?.situacao && /Pronto/i.test(ativo.situacao) ? '⚔ Lutar!' : 'Chefes'}</span>`;
      if (atalhoChefes.dataset.html !== html) { atalhoChefes.dataset.html = html; atalhoChefes.style.position = 'fixed'; atalhoChefes.innerHTML = html; }
    }

    let janelaChefes = null;
    const HTML_JANELA_CHEFES = `
      <style>
        .jch{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}
        .jch h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}
        .jch .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
        .jch .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        .jch .tg.on{background:#2f7a3a}
        .jch .lin{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        .jch .lin b{color:#ffd36b;text-align:right}
        .jch .ch{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}
        .jch .ch:hover{background:#3a2c1a}
        .jch .ch.ativo{border-color:#c9a04a;background:#4a3822}
        .jch .ret{flex:none;width:44px;height:44px;border-radius:6px;background:#1a140e center/cover;display:flex;align-items:center;justify-content:center;overflow:hidden}
        .jch .ret img{width:40px;height:40px;object-fit:contain;image-rendering:pixelated}
        .jch .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        .jch .tx small{opacity:.75;font-size:11px}
        .jch .sit{font-size:11px;color:#c9b48a}
        .jch .sit.pronto{color:#7fe08a;font-weight:700}
        .jch .fz{display:flex;flex-direction:column;align-items:center;font-size:10px;gap:2px;cursor:pointer}
        .jch .fz input{accent-color:#c9a04a;margin:0}
        .jch .dia{font-size:10px;color:#ffd36b}
        .jch .st{margin-top:6px;font-size:11px;opacity:.75}
      </style>
      <div class="jch">
        <h3><span style="display:flex;align-items:center;gap:6px"><img data-jch="icone" src="${IMG_CHEFE_PADRAO}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">Contratos de chefes</span><span><button class="x" data-jch="atualizar" title="Atualizar">↻</button><button class="x" data-jch="fechar" title="Fechar">✕</button></span></h3>
        <button class="tg" data-jch="ligar">BOT DE CONTRATOS: DESLIGADO</button>
        <div class="lin"><span>Contrato atual</span><b data-jch="atual">—</b></div>
        <div class="lin" data-jch="linDesistir" style="display:none"><span></span><button class="x" data-jch="desistir" style="font-size:12px;text-decoration:underline;color:#ffb347">Desistir do contrato…</button></div>
        <div class="lin"><span>Próxima checagem</span><b data-jch="prox">—</b></div>
        <div data-jch="lista"><div class="st">lendo os contratos…</div></div>
        <div class="st" data-jch="status"></div>
      </div>`;

    async function abrirJanelaChefes() {
      if (janelaChefes) { janelaChefes.win?.focus(); return; }
      janelaChefes = await criarJanela('bot-calibia-janela-chefes', 340, 520, HTML_JANELA_CHEFES, () => { janelaChefes = null; });
      janelaChefes.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jch]');
        if (b?.dataset.jch === 'fechar') return fecharJanelaChefes();
        if (b?.dataset.jch === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('chefes'); }
        if (b?.dataset.jch === 'desistir') return (async () => { if (!janelaTom) await abrirJanelaTom(); abrirEscolhaTom('contrato'); escolhaTom.confirmar = true; renderEscolhaTom(); })();
        if (b?.dataset.jch === 'ligar') return tarefas.contrato.ligada ? api.pararContrato() : api.iniciarContrato();
        if (e.target.closest('.fz')) return; // a caixinha cuida de si
        const linha = e.target.closest('[data-chefe]');
        if (linha) abrirChefeNoJogo(linha.dataset.chefe);
      });
      janelaChefes.raiz.addEventListener('change', (e) => {
        const cx = e.target.closest('input[data-fazer]');
        if (!cx) return;
        const nome = cx.dataset.fazer;
        chefesMarcados = cx.checked ? [...new Set([...chefesMarcados, nome])] : chefesMarcados.filter((n) => n !== nome);
        persistir();
        status(chefesMarcados.length ? `contrato: faz ${chefesMarcados.join(', ')}` : CONFIG.chefeDoDia ? 'contrato: só o Chefe do dia' : 'contrato: nenhum chefe marcado');
      });
      desenhouChefes = '';
      renderJanelaChefes();
      if (!chefesConhecidos.some((c) => c.img)) executar('chefes');
    }
    function fecharJanelaChefes() {
      if (!janelaChefes) return;
      if (janelaChefes.win) janelaChefes.win.close(); else janelaChefes.raiz.remove();
      janelaChefes = null;
    }
    let desenhouChefes = '';
    function renderJanelaChefes() {
      if (!janelaChefes) return;
      const q = (k) => janelaChefes.raiz.querySelector(`[data-jch="${k}"]`);
      if (!q('lista')) return;
      const on = tarefas.contrato.ligada;
      q('ligar').textContent = `BOT DE CONTRATOS: ${on ? 'LIGADO' : 'DESLIGADO'}`;
      q('ligar').classList.toggle('on', on);
      const ativo = chefesConhecidos.find((c) => c.ativa);
      q('atual').textContent = ativo ? `${ativo.nome} · ${ativo.situacao}` : stats.contratoTxt;
      q('linDesistir').style.display = ativo ? '' : 'none';
      const t = tarefas.contrato;
      q('prox').textContent = tarefaAtual === 'contrato' ? 'cuidando…' : !t.ligada || !t.proxima ? '—'
        : (() => { const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; })();
      q('status').textContent = el('.bc-status').textContent;
      if (ativo?.img) q('icone').src = urlJogo(ativo.img);

      const nv = meuNivel();
      const libera = (c) => Math.max(c.contratoNv || 0, c.luta || 0);
      const lista = chefesConhecidos.filter((c) => c.ativa || libera(c) <= nv);
      const bloqueados = chefesConhecidos.filter((c) => !c.ativa && libera(c) > nv).sort((a, b) => libera(a) - libera(b));
      const chave = JSON.stringify([lista, chefesMarcados, bloqueados.length]);
      if (chave === desenhouChefes) return;
      desenhouChefes = chave;
      const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
      let html = '';
      for (const c of lista) {
        html += `<div class="ch${c.ativa ? ' ativo' : ''}" data-chefe="${esc(c.nome)}" title="Clique para abrir no jogo">`
          + `<span class="ret" style="background-image:url('${esc(urlJogo(c.bg))}')"><img src="${esc(urlJogo(c.img))}" alt=""></span>`
          + `<span class="tx"><b>${esc(c.nome)}${c.doDia ? ' <span class="dia">★ do dia</span>' : ''}</b><small>${esc(c.area)} · luta nv ${c.luta}</small>`
          + `<span class="sit${/Pronto/i.test(c.situacao) ? ' pronto' : ''}">${esc(c.situacao)}</span></span>`
          + `<label class="fz" title="O bot faz este chefe (em rodízio com os outros marcados)"><input type="checkbox" data-fazer="${esc(c.nome)}"${chefesMarcados.includes(c.nome) ? ' checked' : ''}>fazer</label></div>`;
      }
      if (!lista.length) html = '<div class="st">nenhum chefe liberado ainda — toque em ↻</div>';
      if (bloqueados.length) html += `<div class="st">+${bloqueados.length} bloqueados · próximo: ${esc(bloqueados[0].nome)} (nível ${libera(bloqueados[0])})</div>`;
      q('lista').innerHTML = html;
    }

    // ---------- janela das Chaves das masmorras ----------
    // Ícone redondo próprio (imagem da chave) + janela com todas as masmorras do Tom: ícone da chave,
    // quantas você tem, espólios entregues para a próxima e a caixinha "fazer" (o bot faz essas chaves).
    function lerLinhaEncomenda(l) {
      const m = ($('.linha-encomenda__texto', l)?.innerText || '').match(/(\d+)\/(\d+)/);
      return {
        linha: l,
        nome: $('.linha-encomenda__nome', l)?.innerText.trim() || '',
        chave: $('.linha-encomenda__icone', l)?.getAttribute('title') || '',
        img: $('.linha-encomenda__icone img', l)?.getAttribute('src') || '',
        qtd: numero($('.slot__quantidade', l)?.innerText || 0),
        entregues: m ? +m[1] : 0, total: m ? +m[2] : 0,
      };
    }
    function guardarMasmorras(lista) {
      masmorrasConhecidas = lista.map(({ nome, chave, img, qtd, entregues, total }) => ({ nome, chave, img, qtd, entregues, total }));
      const deserto = masmorrasConhecidas.find((m) => m.nome === CONFIG.masmorra);
      if (deserto) { stats.chavesNaMochila = deserto.qtd; stats.chavesMasmorra = deserto.qtd; stats.progresso = `${deserto.entregues}/${deserto.total}`; }
      persistir();
    }
    // lê a lista de chaves sempre que ela aparece na tela (sua ou do bot)
    function lerTelaChaves() {
      const linhas = $$('.linha-encomenda').filter(visivel);
      if (!linhas.length) return;
      const lista = linhas.map(lerLinhaEncomenda);
      if (JSON.stringify(lista.map((m) => [m.nome, m.qtd, m.entregues])) !== JSON.stringify(masmorrasConhecidas.map((m) => [m.nome, m.qtd, m.entregues]))) guardarMasmorras(lista);
    }
    async function abrirListaDeChaves() {
      await abrirMochila();
      g('atalho-tom').click();
      if (!(await esperar(() => visivel(g('servico-masmorras'))))) throw new Error('Tom não abriu');
      g('servico-masmorras').click();
      if (!(await esperar(() => $$('.linha-encomenda').some(visivel)))) throw new Error('lista de chaves não abriu');
      await sleep(300);
    }
    // ---------- 🗝️ Caçar para as chaves: com o bot de chaves ligado, caça onde cai o espólio que falta ----------
    // A receita e o que já foi entregue vêm do servidor (dungeons[…].receita/encomenda); a área de cada espólio
    // vem da Coleção (Conquistas) ou da própria tela da chave no Tom ("CAÇA Fortaleza dos Minotauros").
    const slugEspolio = (n) => String(n || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    var areasDosEspolios = salvo.areasDosEspolios || {}; // eslint-disable-line no-var -- id do espólio → área; gravado pelo persistir
    var areasDeChave = new Set(salvo.areasDeChave || []); // eslint-disable-line no-var -- áreas onde o bot já caçou para chaves: não viram a sua área de caça
    var faltaChave = null, faltaChaveSemArea = null, faltaChaveLida = false, inicioFaltaChave = Date.now();      // eslint-disable-line no-var -- usados pela escolha da área, declarada antes
    const itemDaColecao = (id) => stats.colecaoTrofeus?.itens?.find((i) => i.id === id) || null;
    const areaDoEspolio = (id) => itemDaColecao(id)?.area || areasDosEspolios[id] || areaDoEspolioNoJogo(id);
    // sem a Coleção nem a tela da chave: a área vem dos dados do próprio jogo (espólios de cada área); prêmio de masmorra = '-'
    function areaDoEspolioNoJogo(id) {
      let F = null; try { F = fichaJogo; } catch { return null; }
      if (!F) { carregarFichaDoJogo().catch(() => null); return null; }
      if (!catalogoJogo) { lerCatalogo().catch(() => null); return null; }
      const a = F.areasEspolios?.find((x) => x.itens.includes(id));
      if (a) return nomeDaArea(a.area) || null;
      try { if (F.dungeons?.some((d) => JSON.stringify(d.premio || '').includes(`"${id}"`))) return '-'; } catch {}
      return null;
    }
    const nomeDoEspolio = (id) => itemDaColecao(id)?.nome || areasDosEspolios['nome:' + id] || id.replace(/-/g, ' ');
    // espólios de "chave em cadeia": não caem na caça, são o prêmio de vencer uma masmorra (dados do jogo)
    const ESPOLIO_DA_MASMORRA = { 'selo-do-deserto': 'masmorra-ankra', 'pedra-das-almas': 'masmorra-ghostlands', 'ficha-do-lorde-vampiro': 'masmorra-drefia' };
    // com os bots de chaves e de masmorras ligados: a masmorra que dá o espólio que uma chave marcada ainda pede
    function masmorraParaChave(p) {
      if (!tarefas.chave.ligada || !p?.dungeons || !p.bolsa) return null;
      for (const nome of (masmorrasChave.length ? masmorrasChave : [CONFIG.masmorra])) {
        const d = p.dungeons[idApiDaMasmorra(nome)];
        if (!d || !Array.isArray(d.receita)) continue;
        const itemChave = itemDaChave(masmorrasConhecidas.find((m) => m.nome === nome));
        if (CONFIG.chavesGuardar > 0 && itemChave && (+p.bolsa[itemChave] || 0) >= CONFIG.chavesGuardar) continue;
        for (const r of d.receita) {
          const id = ESPOLIO_DA_MASMORRA[r.item];
          if (id && r.quantidade - (d.encomenda?.[r.item] || 0) - (+p.bolsa[r.item] || 0) > 0) return { id, item: r.item, chave: nome };
        }
      }
      return null;
    }
    function calcularFaltaChave(p) {
      if (!tarefas.chave?.ligada || !p?.dungeons || !p.bolsa) { faltaChave = null; faltaChaveSemArea = null; return; }
      const alvos = masmorrasChave.length ? masmorrasChave : [CONFIG.masmorra];
      const nv = p.nivel || meuNivel();
      let achou = null, semArea = null;
      const cheias = [];
      for (const nome of alvos) {
        const d = p.dungeons[idApiDaMasmorra(nome)];
        if (!d || !Array.isArray(d.receita)) continue;
        const itemChave = itemDaChave(masmorrasConhecidas.find((m) => m.nome === nome));
        if (CONFIG.chavesGuardar > 0 && itemChave && (+p.bolsa[itemChave] || 0) >= CONFIG.chavesGuardar) { cheias.push(nome); continue; } // já tem chaves suficientes desta masmorra
        for (const r of d.receita) {
          if (r.item.startsWith('item-de-') || ESPOLIO_DA_MASMORRA[r.item]) continue; // peça de classe (sem área certa) ou espólio de masmorra (o bot de masmorras cuida)
          const falta = r.quantidade - (d.encomenda?.[r.item] || 0) - (+p.bolsa[r.item] || 0);
          if (falta <= 0) continue;                                     // já entregue ou já na mochila
          const area = areaDoEspolio(r.item);
          if (area === '-') continue;                                   // não cai em área de caça (ex.: Selo do Deserto vem da masmorra)
          if (!area) { semArea = semArea || { masmorra: nome, item: r.item }; continue; }
          const a = catalogoJogo?.areas?.find((x) => x.nome === area);
          if (a?.niveis?.min > nv) continue;                            // área acima do seu nível
          achou = { masmorra: nome, item: r.item, nome: nomeDoEspolio(r.item), area, falta };
          break;
        }
        if (achou) break;
      }
      const antes = faltaChave?.area;
      faltaChaveLida = true;
      if (achou && !areasDeChave.has(achou.area)) { areasDeChave.add(achou.area); persistir(); }
      faltaChave = achou; faltaChaveSemArea = semArea;
      if (achou && achou.area !== antes) status(`🗝️ chave: falta ${achou.falta} ${achou.nome} — caçando em ${achou.area}`);
      else if (!achou && antes && cheias.length) status(`🗝️ chaves: já tem ${CONFIG.chavesGuardar} de ${cheias.map((n) => n.replace(/^(Masmorra d[aoe]s? |Ruínas de |Salões dos |Torre d[oa] |Cidadela d[oa] )/, '')).join(', ')} — volta para a área de sempre`);
    }
    // com o bot de chaves ligado, relê o servidor pelo menos a cada 60 s (a área da chave depende da mochila de agora)
    let lendoFaltaChave = false;
    function vigiarFaltaChave() {
      if (!tarefas.chave.ligada || pausado || lendoFaltaChave || (estadoJogo && Date.now() - estadoJogoEm < 60000)) return;
      lendoFaltaChave = true;
      lerEstadoDoJogo(60000).catch(() => null).finally(() => { lendoFaltaChave = false; });
    }
    // espólios das chaves marcadas: a venda e a doação à Coleção não levam (só com o bot de chaves ligado)
    // 🛡️ espólios das receitas de TODAS as masmorras (ids e nomes), com o módulo Chaves ligado ou não: nunca vão para a venda nem para a doação
    function espoliosDeTodasAsChaves() {
      const out = [];
      for (const d of Object.values(estadoJogo?.personagem?.dungeons || {})) {
        for (const r of d?.receita || []) {
          if (!r?.item || r.item.startsWith('item-de-')) continue;
          out.push(r.item, nomeDoEspolio(r.item));
          const nomeJogo = fichaJogo?.R?.[r.item]?.nome; if (nomeJogo) out.push(nomeJogo);
        }
      }
      return out;
    }
    function espoliosDasChaves() {
      const p = estadoJogo?.personagem;
      if (!tarefas.chave?.ligada || !p?.dungeons) return [];
      const nomes = [];
      for (const nome of (masmorrasChave.length ? masmorrasChave : [CONFIG.masmorra])) {
        for (const r of p.dungeons[idApiDaMasmorra(nome)]?.receita || []) if (!r.item.startsWith('item-de-')) nomes.push(nomeDoEspolio(r.item));
      }
      return nomes;
    }
    // tela da chave no Tom: "Chifre de Minotauro / CAÇA Fortaleza dos Minotauros · incomum" → guarda a área de cada espólio
    function guardarAreasDaTelaDaChave(masmorra) {
      let mudou = false;
      for (const m of textoTela().matchAll(/([^\n]+)\n\s*CAÇA\s*\n?\s*([^\n·]+?)\s*·/g)) {
        const nome = m[1].trim(), area = m[2].trim(), id = slugEspolio(nome);
        if (id && area && areasDosEspolios[id] !== area) { areasDosEspolios[id] = area; areasDosEspolios['nome:' + id] = nome; mudou = true; }
      }
      // o que faltava sem área e a tela também não mostra "CAÇA": não vem da caça (ex.: espólio de masmorra); não volta ao Tom por ele
      const sem = faltaChaveSemArea;
      if (sem && sem.masmorra === masmorra && !areasDosEspolios[sem.item] && !itemDaColecao(sem.item)) { areasDosEspolios[sem.item] = '-'; mudou = true; }
      if (mudou) persistir();
    }

    // ---------- 📡 chaves e masmorras pelo servidor ----------
    // nome da masmorra → id do servidor (ankra, mintwallin…) e item da chave na mochila (pela imagem: chave-do-deserto…)
    const idApiDaMasmorra = (nome) => (dungeonsConhecidas.find((d) => d.nome === nome)?.id || '').replace(/^masmorra-/, '') || null;
    const itemDaChave = (m) => (m?.img || '').match(/\/itens\/([^/.]+)\.webp/)?.[1] || null;
    // atualiza chaves na mochila e entregas de cada masmorra já conhecida, sem abrir o Tom
    function sincronizarChaves(p) {
      if (!p?.dungeons || !p.bolsa || !masmorrasConhecidas.length) return false;
      let mudou = false;
      const lista = masmorrasConhecidas.map((m) => {
        const d = p.dungeons[idApiDaMasmorra(m.nome)], item = itemDaChave(m);
        if (!d || !item || !Array.isArray(d.receita)) return m;
        const total = d.receita.reduce((s, r) => s + r.quantidade, 0);
        const entregues = d.receita.reduce((s, r) => s + Math.min(r.quantidade, d.encomenda?.[r.item] || 0), 0); // encomenda = o que já foi entregue
        const qtd = p.bolsa[item] || 0;
        if (qtd !== m.qtd || entregues !== m.entregues || total !== m.total) mudou = true;
        return { ...m, qtd, entregues, total };
      });
      if (mudou) guardarMasmorras(lista);
      return true;
    }
    async function sincronizarChavesAgora() {
      const p = (await lerEstadoDoJogo(5000).catch(() => null))?.personagem;
      return p ? sincronizarChaves(p) && p : null;
    }
    // a chave desta masmorra tem algo para entregar agora? true/false; null = não dá para saber (vai ao Tom)
    function chaveTemEntrega(nome, p) {
      const d = p?.dungeons?.[idApiDaMasmorra(nome)];
      if (!d || !Array.isArray(d.receita) || !p.bolsa) return null;
      const faltam = d.receita.filter((r) => (d.encomenda?.[r.item] || 0) < r.quantidade);
      if (!faltam.length || faltam.some((r) => r.item.startsWith('item-de-'))) return null; // pronta, ou pede item de classe: o Tom decide qual serve
      return faltam.some((r) => (p.bolsa[r.item] || 0) > 0);
    }
    async function lerChaves() {
      const ds = (await carregarFichaDoJogo().catch(() => null))?.dungeons, p = (await lerEstadoDoJogo(0).catch(() => null))?.personagem;
      if (ds?.length && p?.dungeons && p.bolsa) {
        guardarMasmorras(ds.filter((d) => d.chave?.id).map((d) => {
          const e = p.dungeons[d.id], rec = e?.receita || d.chave.receita || [];
          return { nome: d.nome, chave: d.chave.nome, img: `/assets/itens/${d.chave.id}.webp`, qtd: +p.bolsa[d.chave.id] || 0, entregues: rec.reduce((s, r) => s + Math.min(r.quantidade, e?.encomenda?.[r.item] || 0), 0), total: rec.reduce((s, r) => s + r.quantidade, 0) };
        }));
        if (!dungeonsConhecidas.length) { dungeonsConhecidas = ds.map((d) => ({ id: 'masmorra-' + d.id, nome: d.nome, img: '', nivel: d.nivelMinimo, linha: '', vitorias: +p.dungeons[d.id]?.vitorias || 0, selos: [], fechada: false, chega: '' })); persistir(); }
        status('chaves: atualizadas pelo servidor'); return;
      }
      status('chaves: lendo…');
      await abrirListaDeChaves();
      guardarMasmorras($$('.linha-encomenda').filter(visivel).map(lerLinhaEncomenda));
      status('chaves: atualizadas');
    }
    async function abrirChaveNoJogo(nome) {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try {
        await abrirListaDeChaves();
        $$('.linha-encomenda').filter(visivel).map(lerLinhaEncomenda).find((m) => m.nome === nome)?.linha.click();
      } catch (e) { status('chaves: ' + e.message); }
    }

    // ícone flutuante
    const atalhoChaves = document.createElement('button');
    atalhoChaves.id = 'bot-calibia-chaves';
    atalhoChaves.title = 'Chaves das masmorras (arraste para mudar de lugar)';
    atalhoChaves.style.cssText = 'position:fixed;z-index:2147483646;width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee;'
      + 'cursor:pointer;box-shadow:0 4px 14px #0008;padding:0;overflow:hidden;touch-action:none;user-select:none';
    document.body.appendChild(atalhoChaves);
    const posicionarChaves = (x, y) => {
      x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 60));
      atalhoChaves.style.left = x + 'px'; atalhoChaves.style.top = y + 'px';
      stats.posChaves = { x, y };
    };
    stats.posChaves ? posicionarChaves(stats.posChaves.x, stats.posChaves.y) : posicionarChaves(innerWidth - 80, innerHeight - 320);
    let arrastouChaves = false;
    atalhoChaves.addEventListener('pointerdown', (e) => {
      const x0 = e.clientX, y0 = e.clientY, dx = x0 - atalhoChaves.offsetLeft, dy = y0 - atalhoChaves.offsetTop;
      arrastouChaves = false;
      const mover = (ev) => {
        if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastouChaves = true;
        if (arrastouChaves) posicionarChaves(ev.clientX - dx, ev.clientY - dy);
      };
      const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); if (arrastouChaves) persistir(); };
      addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
    });
    atalhoChaves.addEventListener('click', () => { if (!arrastouChaves) abrirJanelaChaves(); });
    const IMG_CHAVE_PADRAO = location.origin + '/assets/itens/chave-do-deserto.webp';
    function atualizarAtalhoChaves() {
      const alvo = masmorrasConhecidas.find((m) => masmorrasChave.includes(m.nome)) || masmorrasConhecidas[0];
      const html = `<img src="${urlJogo(alvo?.img) || IMG_CHAVE_PADRAO}" alt="" style="position:absolute;inset:6px 8px 12px;width:calc(100% - 16px);height:calc(100% - 18px);object-fit:contain;image-rendering:pixelated">`
        + (alvo?.qtd ? `<span style="position:absolute;top:4px;right:7px;font:700 11px system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000">${alvo.qtd}</span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Chaves</span>`;
      if (atalhoChaves.dataset.html !== html) { atalhoChaves.dataset.html = html; atalhoChaves.innerHTML = html; }
    }

    let janelaChaves = null;
    const HTML_JANELA_CHAVES = `
      <style>
        .jk{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}
        .jk h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}
        .jk .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
        .jk .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        .jk .tg.on{background:#2f7a3a}
        .jk .lin{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        .jk .lin b{color:#ffd36b;text-align:right}
        .jk .mk{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}
        .jk .mk:hover{background:#3a2c1a}
        .jk .mk.marcada{border-color:#c9a04a}
        .jk .ic{flex:none;position:relative;width:42px;height:42px;border-radius:6px;background:#1a140e;display:flex;align-items:center;justify-content:center}
        .jk .ic img{width:34px;height:34px;object-fit:contain;image-rendering:pixelated}
        .jk .ic i{position:absolute;right:2px;bottom:0;font:700 11px system-ui,sans-serif;font-style:normal;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}
        .jk .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        .jk .tx small{opacity:.75;font-size:11px}
        .jk .bar{height:5px;background:#1a140e;border-radius:3px;margin-top:3px;overflow:hidden}
        .jk .bar i{display:block;height:100%;background:#c9a04a}
        .jk .fz{display:flex;flex-direction:column;align-items:center;font-size:10px;gap:2px;cursor:pointer}
        .jk .fz input{accent-color:#c9a04a;margin:0}
        .jk .st{margin-top:6px;font-size:11px;opacity:.75}
      </style>
      <div class="jk">
        <h3><span style="display:flex;align-items:center;gap:6px"><img data-jk="icone" src="${IMG_CHAVE_PADRAO}" alt="" style="width:24px;height:24px;object-fit:contain;image-rendering:pixelated">Chaves das masmorras</span><span><button class="x" data-jk="atualizar" title="Atualizar">↻</button><button class="x" data-jk="fechar" title="Fechar">✕</button></span></h3>
        <button class="tg" data-jk="ligar">BOT DE CHAVES: DESLIGADO</button>
        <div class="lin"><span>Próxima entrega</span><b data-jk="prox">—</b></div>
        <div data-jk="lista"><div class="st">lendo as chaves…</div></div>
        <div class="st" data-jk="status"></div>
      </div>`;

    async function abrirJanelaChaves() {
      if (janelaChaves) { janelaChaves.win?.focus(); return; }
      janelaChaves = await criarJanela('bot-calibia-janela-chaves', 330, 480, HTML_JANELA_CHAVES, () => { janelaChaves = null; });
      janelaChaves.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jk]');
        if (b?.dataset.jk === 'fechar') return fecharJanelaChaves();
        if (b?.dataset.jk === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('chaves'); }
        if (b?.dataset.jk === 'ligar') return tarefas.chave.ligada ? api.pararChave() : api.iniciarChave();
        if (e.target.closest('.fz')) return; // a caixinha cuida de si
        const linha = e.target.closest('[data-masmorra]');
        if (linha) abrirChaveNoJogo(linha.dataset.masmorra);
      });
      janelaChaves.raiz.addEventListener('change', (e) => {
        const cx = e.target.closest('input[data-fazer-chave]');
        if (!cx) return;
        const nome = cx.dataset.fazerChave;
        masmorrasChave = cx.checked ? [...new Set([...masmorrasChave, nome])] : masmorrasChave.filter((n) => n !== nome);
        persistir();
        status(masmorrasChave.length ? `chaves: faz ${masmorrasChave.join(', ')}` : 'chaves: nenhuma masmorra marcada');
      });
      desenhouChaves = '';
      renderJanelaChaves();
      if (!masmorrasConhecidas.length) executar('chaves');
      else sincronizarChavesAgora().then((p) => { if (p) { desenhouChaves = ''; renderJanelaChaves(); } }).catch(() => {}); // 📡 quantidades frescas, sem abrir o Tom
    }
    function fecharJanelaChaves() {
      if (!janelaChaves) return;
      if (janelaChaves.win) janelaChaves.win.close(); else janelaChaves.raiz.remove();
      janelaChaves = null;
    }
    let desenhouChaves = '';
    function renderJanelaChaves() {
      if (!janelaChaves) return;
      const q = (k) => janelaChaves.raiz.querySelector(`[data-jk="${k}"]`);
      if (!q('lista')) return;
      const on = tarefas.chave.ligada;
      q('ligar').textContent = `BOT DE CHAVES: ${on ? 'LIGADO' : 'DESLIGADO'}`;
      q('ligar').classList.toggle('on', on);
      const t = tarefas.chave;
      q('prox').textContent = tarefaAtual === 'chave' ? 'entregando…' : !t.ligada || !t.proxima ? '—'
        : (() => { const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; })();
      q('status').textContent = el('.bc-status').textContent;
      const chave = JSON.stringify([masmorrasConhecidas, masmorrasChave]);
      if (chave === desenhouChaves) return;
      desenhouChaves = chave;
      const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
      let html = '';
      for (const m of masmorrasConhecidas) {
        const marcada = masmorrasChave.includes(m.nome);
        html += `<div class="mk${marcada ? ' marcada' : ''}" data-masmorra="${esc(m.nome)}" title="Clique para abrir no jogo">`
          + `<span class="ic"><img src="${esc(urlJogo(m.img))}" alt="">${m.qtd ? `<i>${m.qtd}</i>` : ''}</span>`
          + `<span class="tx"><b>${esc(m.nome)}</b><small>${esc(m.chave)} · ${m.qtd || 0} na mochila</small>`
          + `<small>próxima chave: ${m.entregues}/${m.total} espólios</small>`
          + `<span class="bar"><i style="width:${m.total ? Math.round((m.entregues / m.total) * 100) : 0}%"></i></span></span>`
          + `<label class="fz" title="O bot entrega ao Tom o que esta chave pede"><input type="checkbox" data-fazer-chave="${esc(m.nome)}"${marcada ? ' checked' : ''}>fazer</label></div>`;
      }
      if (!masmorrasConhecidas.length) html = '<div class="st">nenhuma masmorra lida ainda — toque em ↻</div>';
      q('lista').innerHTML = html;
      const primeira = masmorrasConhecidas.find((m) => masmorrasChave.includes(m.nome));
      if (primeira?.img) q('icone').src = urlJogo(primeira.img);
    }

    // utilitários das janelas: escapar texto, relógio da próxima vez e ícone redondo arrastável
    const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
    const relogio = (t, nomeT, txt) => (tarefaAtual === nomeT ? txt : !t.ligada || !t.proxima ? '—'
      : (() => { const s = Math.max(0, Math.round((t.proxima - Date.now()) / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; })());
    function fazAtalho(id, titulo, pos, padrao, aoClicar) {
      const b = document.createElement('button');
      b.id = id; b.title = titulo;
      b.style.cssText = 'position:fixed;z-index:2147483646;width:56px;height:56px;border-radius:50%;border:2px solid #8a6a2f;background:#2a2118ee;'
        + 'cursor:pointer;box-shadow:0 4px 14px #0008;padding:0;overflow:hidden;touch-action:none;user-select:none';
      document.body.appendChild(b);
      const posic = (x, y) => {
        x = Math.max(0, Math.min(x, innerWidth - 60)); y = Math.max(0, Math.min(y, innerHeight - 60));
        b.style.left = x + 'px'; b.style.top = y + 'px';
        stats[pos] = { x, y };
      };
      stats[pos] ? posic(stats[pos].x, stats[pos].y) : posic(padrao[0](), padrao[1]());
      let arrastou = false;
      b.addEventListener('pointerdown', (e) => {
        const x0 = e.clientX, y0 = e.clientY, dx = x0 - b.offsetLeft, dy = y0 - b.offsetTop;
        arrastou = false;
        const mover = (ev) => {
          if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 6) arrastou = true;
          if (arrastou) posic(ev.clientX - dx, ev.clientY - dy);
        };
        const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); if (arrastou) persistir(); };
        addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
      });
      b.addEventListener('click', () => { if (!arrastou) aoClicar(); });
      return b;
    }

    // ---------- janela das Masmorras ----------
    // Ícone redondo próprio (imagem da masmorra) + janela com as masmorras liberadas para o seu nível:
    // imagem, nível, salas, vitórias, selos de domínio, chaves, dificuldade de cada uma e "fazer".
    function lerCardMasmorra(c) {
      const linha = $('.dungeons__linha:not(.dungeons__selos)', c)?.innerText.trim() || '';
      return {
        id: c.getAttribute('data-guia'),
        nome: $('.card-area__nome', c)?.innerText.trim() || '',
        img: $('.card-area__miniatura', c)?.getAttribute('src') || '',
        nivel: numero(($('.card-area__tipo', c)?.innerText.match(/nível (\d+)/) || [])[1]),
        linha,
        vitorias: numero((linha.match(/(\d+) vitórias?/) || [])[1]),
        selos: $$('.dungeons__selo', c).map((s) => ({ nome: s.innerText.trim(), ouro: s.classList.contains('texto-ouro') })),
        fechada: c.classList.contains('card-area--fechada'),
        chega: (c.innerText.match(/Chega em ([\d/]+)/) || [])[1] || '',
      };
    }
    function lerTelaMasmorras() {
      const cards = $$('[data-guia^="masmorra-"].card-area').filter(visivel);
      if (!cards.length) return;
      const lista = cards.map(lerCardMasmorra);
      if (JSON.stringify(lista) !== JSON.stringify(dungeonsConhecidas)) { dungeonsConhecidas = lista; persistir(); }
    }
    async function abrirListaDeMasmorras() {
      g('aba-mapa')?.click();
      await sleep(400);
      await sairDeSubtelas();
      if (!(await esperar(() => visivel(g('aba-mapa-dungeons'))))) throw new Error('mapa não abriu');
      g('aba-mapa-dungeons').click();
      if (!(await esperar(() => $$('[data-guia^="masmorra-"]').some(visivel)))) throw new Error('lista de masmorras não abriu');
      await sleep(300);
    }
    async function lerMasmorras() {
      status('masmorras: lendo…');
      await abrirListaDeMasmorras();
      lerTelaMasmorras();
      status('masmorras: atualizadas');
    }
    async function abrirMasmorraNoJogo(id) {
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try { await abrirListaDeMasmorras(); gv(id)?.click(); } catch (e) { status('masmorras: ' + e.message); }
    }
    const modoDe = (id) => masmorraModos[id] || (id === CONFIG.masmorraId ? masmorraModo : 'normal');
    const chavesDe = (id) => {
      const d = dungeonsConhecidas.find((x) => x.id === id);
      return d ? masmorrasConhecidas.find((m) => m.nome === d.nome)?.qtd : undefined;
    };

    // ícone flutuante
    const atalhoDung = fazAtalho('bot-calibia-masmorras', 'Masmorras (arraste para mudar de lugar)', 'posMasmorras', [() => innerWidth - 80, () => innerHeight - 390], () => abrirJanelaMasmorras());
    const IMG_DUNG_PADRAO = location.origin + '/assets/dungeon/deserto-tumba.webp';
    function atualizarAtalhoMasmorras() {
      const alvo = dungeonsConhecidas.find((d) => masmorrasEntrar.includes(d.id)) || dungeonsConhecidas[0];
      const naLuta = /masmorra/i.test(document.title);
      const html = `<img src="${urlJogo(alvo?.img) || IMG_DUNG_PADRAO}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;${naLuta ? 'filter:brightness(.6)' : ''}">`
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${naLuta ? '⚔ Lutando' : 'Masmorras'}</span>`;
      if (atalhoDung.dataset.html !== html) { atalhoDung.dataset.html = html; atalhoDung.innerHTML = html; }
    }

    let janelaDung = null;
    const HTML_JANELA_DUNG = `
      <style>
        .jd{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}
        .jd h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}
        .jd .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
        .jd .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}
        .jd .tg.on{background:#2f7a3a}
        .jd .lin{display:flex;justify-content:space-between;gap:8px;margin-top:4px;font-size:12px}
        .jd .lin b{color:#ffd36b;text-align:right}
        .jd .dg{display:flex;align-items:center;gap:8px;margin-top:6px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}
        .jd .dg:hover{background:#3a2c1a}
        .jd .dg.marcada{border-color:#c9a04a}
        .jd .im{flex:none;width:54px;height:44px;border-radius:6px;object-fit:cover}
        .jd .tx{flex:1;min-width:0;display:flex;flex-direction:column}
        .jd .tx small{opacity:.75;font-size:11px}
        .jd .selos{display:flex;gap:4px;flex-wrap:wrap;margin-top:2px}
        .jd .selos span{font-size:10px;padding:0 4px;border-radius:4px;background:#1a140e;color:#c9b48a}
        .jd .selos span.ouro{color:#ffd36b}
        .jd .lado{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10px}
        .jd .lado select{background:#3a2c1a;color:inherit;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:10px;padding:0}
        .jd .lado input{accent-color:#c9a04a;margin:0}
        .jd .lado label{display:flex;flex-direction:column;align-items:center;cursor:pointer}
        .jd .chv{color:#fff;font-weight:700}
        .jd .st{margin-top:6px;font-size:11px;opacity:.75}
      </style>
      <div class="jd">
        <h3><span style="display:flex;align-items:center;gap:6px"><img data-jd="icone" src="${IMG_DUNG_PADRAO}" alt="" style="width:30px;height:24px;object-fit:cover;border-radius:4px">Masmorras</span><span><button class="x" data-jd="atualizar" title="Atualizar">↻</button><button class="x" data-jd="fechar" title="Fechar">✕</button></span></h3>
        <button class="tg" data-jd="ligar">BOT DE MASMORRAS: DESLIGADO</button>
        <div class="lin"><span>Próxima entrada</span><b data-jd="prox">—</b></div>
        <div class="lin"><span>Vitórias / derrotas (bot)</span><b data-jd="placar">—</b></div>
        <div data-jd="lista"><div class="st">lendo as masmorras…</div></div>
        <div class="st" data-jd="status"></div>
      </div>`;

    async function abrirJanelaMasmorras() {
      if (janelaDung) { janelaDung.win?.focus(); return; }
      janelaDung = await criarJanela('bot-calibia-janela-masmorras', 350, 520, HTML_JANELA_DUNG, () => { janelaDung = null; });
      janelaDung.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jd]');
        if (b?.dataset.jd === 'fechar') return fecharJanelaMasmorras();
        if (b?.dataset.jd === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('masmorrasLer'); }
        if (b?.dataset.jd === 'ligar') return tarefas.masmorra.ligada ? api.pararMasmorra() : api.iniciarMasmorra();
        if (e.target.closest('.lado')) return; // caixinha e dificuldade cuidam de si
        const linha = e.target.closest('[data-dung]');
        if (linha) abrirMasmorraNoJogo(linha.dataset.dung);
      });
      janelaDung.raiz.addEventListener('change', (e) => {
        const cx = e.target.closest('input[data-fazer-dung]');
        if (cx) {
          const id = cx.dataset.fazerDung;
          masmorrasEntrar = cx.checked ? [...new Set([...masmorrasEntrar, id])] : masmorrasEntrar.filter((x) => x !== id);
          persistir();
          status(masmorrasEntrar.length ? `masmorras: entra em ${masmorrasEntrar.length} masmorra(s)` : 'masmorras: nenhuma marcada');
          return;
        }
        const sel = e.target.closest('select[data-modo-dung]');
        if (sel) {
          const id = sel.dataset.modoDung;
          masmorraModos[id] = sel.value;
          if (id === CONFIG.masmorraId) { masmorraModo = sel.value; }
          persistir();
          status(`masmorras: ${dungeonsConhecidas.find((d) => d.id === id)?.nome || id} no ${sel.selectedOptions[0].text}`);
        }
      });
      desenhouDung = '';
      renderJanelaMasmorras();
      if (!dungeonsConhecidas.length) executar('masmorrasLer');
      else sincronizarChavesAgora().then((p) => { if (p) { desenhouDung = ''; renderJanelaMasmorras(); } }).catch(() => {}); // 📡 chaves frescas
    }
    function fecharJanelaMasmorras() {
      if (!janelaDung) return;
      if (janelaDung.win) janelaDung.win.close(); else janelaDung.raiz.remove();
      janelaDung = null;
    }
    let desenhouDung = '';
    function renderJanelaMasmorras() {
      if (!janelaDung) return;
      const q = (k) => janelaDung.raiz.querySelector(`[data-jd="${k}"]`);
      if (!q('lista')) return;
      const on = tarefas.masmorra.ligada;
      q('ligar').textContent = `BOT DE MASMORRAS: ${on ? 'LIGADO' : 'DESLIGADO'}`;
      q('ligar').classList.toggle('on', on);
      q('prox').textContent = relogio(tarefas.masmorra, 'masmorra', 'na masmorra…');
      q('placar').textContent = `${fmt(stats.vitorias)} / ${fmt(stats.derrotas)}`;
      q('status').textContent = el('.bc-status').textContent;
      const nv = meuNivel();
      const lista = dungeonsConhecidas.filter((d) => !d.fechada && d.nivel <= nv);
      const bloqueadas = dungeonsConhecidas.filter((d) => d.fechada || d.nivel > nv);
      const chave = JSON.stringify([lista, masmorrasEntrar, masmorraModos, masmorraModo, masmorrasConhecidas.map((m) => m.qtd), bloqueadas.length]);
      if (chave === desenhouDung) return;
      desenhouDung = chave;
      let html = '';
      for (const d of lista) {
        const marcada = masmorrasEntrar.includes(d.id);
        const k = chavesDe(d.id);
        const modo = modoDe(d.id);
        html += `<div class="dg${marcada ? ' marcada' : ''}" data-dung="${esc(d.id)}" title="Clique para abrir no jogo">`
          + `<img class="im" src="${esc(urlJogo(d.img))}" alt="">`
          + `<span class="tx"><b>${esc(d.nome)}</b><small>nível ${d.nivel} · ${esc(d.linha)}</small>`
          + `<small>chaves: <span class="chv">${k ?? '?'}</span></small>`
          + (d.selos.length ? `<span class="selos">${d.selos.map((s) => `<span class="${s.ouro ? 'ouro' : ''}">✓ ${esc(s.nome)}</span>`).join('')}</span>` : '')
          + `</span><span class="lado"><select data-modo-dung="${esc(d.id)}" title="Dificuldade (sobe sozinho se o modo já deu todo o Domínio)">`
          + ['normal', 'dificil', 'pesadelo'].map((m) => `<option value="${m}"${m === modo ? ' selected' : ''}>${{ normal: 'Normal', dificil: 'Difícil', pesadelo: 'Pesadelo' }[m]}</option>`).join('')
          + `</select><label title="O bot entra nesta masmorra (em rodízio com as outras marcadas)"><input type="checkbox" data-fazer-dung="${esc(d.id)}"${marcada ? ' checked' : ''}>fazer</label></span></div>`;
      }
      if (!lista.length) html = '<div class="st">nenhuma masmorra lida ainda — toque em ↻</div>';
      if (bloqueadas.length) {
        const prox = bloqueadas.slice().sort((a, b) => a.nivel - b.nivel)[0];
        html += `<div class="st">+${bloqueadas.length} fechadas · próxima: ${esc(prox.nome)} (nível ${prox.nivel}${prox.chega ? `, chega em ${esc(prox.chega)}` : ''})</div>`;
      }
      q('lista').innerHTML = html;
      const primeira = dungeonsConhecidas.find((d) => masmorrasEntrar.includes(d.id));
      if (primeira?.img) q('icone').src = urlJogo(primeira.img);
    }

    // ---------- Conquistas: ícone dedicado + janela ----------
    // Ícone redondo com o troféu; a janela mostra os Pontos de Encanto, os próximos troféus
    // do Bestiário (os monstros da área onde você caça aparecem primeiro) e todos os grupos
    // de Conquistas (Títulos, Medalhas, Troféus, Selos) com ícone e barra de progresso.
    const IMG_CONQ = location.origin + '/assets/itens/trofeu-de-demonio.webp';
    const TIERS = ['bloqueado', 'bronze', 'prata', 'ouro'];
    const PROX_TIER = { bloqueado: 'Bronze', bronze: 'Prata', prata: 'Ouro' };
    function lerCardConquista(c) {
      const chip = $('.servico__chip', c)?.innerText.trim() || '';
      const m = chip.match(/([\d.]+)\s*de\s*([\d.]+)/);
      return { guia: c.getAttribute('data-guia'), nome: $('.servico__nome', c)?.innerText.trim() || '', img: $('.servico__icone img', c)?.getAttribute('src') || '', tem: m ? numero(m[1]) : numero(chip), total: m ? numero(m[2]) : null, dica: $('.servico__curto', c)?.innerText.trim() || '' };
    }
    // lê a tela principal de Conquistas quando ela está aberta (sua ou do bot)
    function lerTelaConquistas() {
      const titulos = g('servico-titulos');
      if (!visivel(titulos)) return false;
      const tela = titulos.closest('.tela__conteudo') || telaAtual();
      const enc = (tela?.innerText || '').match(/Pontos de Encanto:\s*([\d.]+)\s*·\s*próximo:\s*([\d.]+)\/([\d.]+)/);
      const grupos = $$('.servicos__grupo', tela).filter(visivel)
        .map((gr) => ({ titulo: $('.servicos__titulo', gr)?.innerText.trim() || '', itens: $$('.card.servico', gr).filter(visivel).map(lerCardConquista).filter((i) => i.guia && i.nome) }))
        .filter((gr) => gr.itens.length);
      if (!grupos.length) return false;
      const novo = { encanto: enc ? { pontos: numero(enc[1]), prox: numero(enc[2]), meta: numero(enc[3]) } : null, grupos };
      if (JSON.stringify(novo) !== JSON.stringify({ encanto: stats.conquistas?.encanto, grupos: stats.conquistas?.grupos })) { stats.conquistas = { ...novo, quando: Date.now() }; persistir(); }
      else stats.conquistas.quando = Date.now();
      return true;
    }
    // lê a tela do Bestiário (troféus de bronze/prata/ouro de cada monstro)
    function lerTelaBestiario() {
      if (!$$('.titulo-tela__texto').some((t) => visivel(t) && t.innerText.trim() === 'Bestiário')) return false;
      const cards = $$('.conquista').filter((c) => visivel(c) && $('.bestiario-barra', c));
      if (!cards.length) return false;
      const monstros = cards.map((c) => {
        const cls = $('.trofeu', c)?.className || '';
        const txt = $('.bestiario-barra__texto', c)?.innerText.trim() || '';
        const m = txt.match(/([\d.]+)\s*\/\s*([\d.]+)/);
        return { nome: $('.conquista__nome', c)?.innerText.trim() || '', area: c.closest('.conquistas__grupo')?.querySelector('.conquistas__area')?.innerText.trim() || '', img: $('.trofeu__monstro', c)?.getAttribute('src') || '', tier: TIERS.find((t) => cls.includes('trofeu--' + t)) || 'bloqueado', tem: m ? numero(m[1]) : 0, meta: m ? numero(m[2]) : 0 };
      });
      if (JSON.stringify(monstros) !== JSON.stringify(stats.bestiario?.monstros)) { stats.bestiario = { monstros, quando: Date.now(), tela: Date.now() }; persistir(); }
      else stats.bestiario.quando = stats.bestiario.tela = Date.now();
      return true;
    }
    // lê a tela da Coleção de espólios (troféus de bronze/prata/ouro de cada espólio doado)
    function lerTelaColecaoTrofeus() {
      if (!$$('.titulo-tela__texto').some((t) => visivel(t) && t.innerText.trim() === 'Coleção de espólios')) return false;
      const cards = $$('.conquista').filter((c) => visivel(c) && $('.trofeu__espolio', c));
      if (!cards.length) return false;
      const itens = cards.map((c) => {
        const cls = $('.trofeu', c)?.className || '';
        const txt = $('.bestiario-barra__texto', c)?.innerText.trim() || '';
        const m = txt.match(/([\d.]+)\s*\/\s*([\d.]+)/);
        const img = $('.trofeu__espolio', c)?.getAttribute('src') || '';
        return { nome: $('.conquista__nome', c)?.innerText.trim() || '', area: c.closest('.conquistas__grupo')?.querySelector('.conquistas__area')?.innerText.trim() || '', img, id: (img.match(/\/itens\/([^/.]+)\./) || [])[1] || '', tier: TIERS.find((t) => cls.includes('trofeu--' + t)) || 'bloqueado', tem: m ? numero(m[1]) : 0, meta: m ? numero(m[2]) : 0 };
      });
      const naMochila = Object.fromEntries((stats.colecaoTrofeus?.itens || []).map((i) => [i.id, i.naMochila || 0]));
      stats.colecaoTrofeus = { itens: itens.map((i) => ({ ...i, naMochila: naMochila[i.id] || 0 })), quando: Date.now(), tela: Date.now() };
      persistir();
      return true;
    }
    // 📡 Conquistas pelo servidor: o "quanto tem" de cada monstro/espólio e os Pontos de Encanto vêm do servidor.
    // As metas o servidor não manda, mas o jogo as calcula de um número fixo por monstro/espólio (a meta do bronze)
    // vezes o peso da etapa (bronze 1, prata 1,5, ouro 2,5; lido do próprio jogo). Com a meta que a tela mostrou uma
    // vez, o bot acha esse número e calcula sozinho as próximas, sem voltar à tela quando um troféu sobe.
    // A tela só é lida na primeira vez, quando aparece monstro/espólio novo (no máx. 1× por dia) e no ↻ da janela.
    let conquistasForcarTela = false;
    const ETAPAS_TROFEU = ['bronze', 'prata', 'ouro'];
    function avancarTrofeu(x, tem, peso) { // null = não deu para calcular (volta à tela)
      if (!x.meta || x.tier === 'ouro') return { ...x, tem };
      let i = ETAPAS_TROFEU.indexOf(x.tier) + 1; // 'bloqueado' → bronze
      if (i >= ETAPAS_TROFEU.length) return null;
      const base = x.base || Math.floor(x.meta / peso[ETAPAS_TROFEU[i]]);
      if (!(base > 0) || Math.ceil(base * peso[ETAPAS_TROFEU[i]]) !== x.meta) return null; // a conta não bate com a tela
      let tier = x.tier, meta = x.meta;
      while (meta && tem >= meta) { tier = ETAPAS_TROFEU[i++]; meta = i < ETAPAS_TROFEU.length ? Math.ceil(base * peso[ETAPAS_TROFEU[i]]) : 0; }
      return { ...x, tem, tier, meta, base };
    }
    async function conquistasPelaApi() {
      const ms = stats.bestiario?.monstros, ct = stats.colecaoTrofeus;
      if (!ms?.length || !stats.conquistas) return false;
      if (CONFIG.cacarColecao && !ct?.itens?.length) return false; // Coleção ainda não lida na tela
      const peso = (await carregarFichaDoJogo().catch(() => null))?.etapasTrofeu;
      if (!peso) return false;
      const p = (await lerEstadoDoJogo().catch(() => null))?.personagem;
      if (!p?.bestiario || !p.encantos || (CONFIG.cacarColecao && !p.colecao)) return false;
      const umDia = (q) => Date.now() - (q || 0) > 24 * 3600000;
      // Coleção: o doado vem do servidor (colecao) e o que está na mochila também (bolsa)
      let itensColecao = null;
      if (CONFIG.cacarColecao) {
        const ids = new Set(ct.itens.map((i) => i.id));
        if (umDia(ct.tela) && Object.keys(p.colecao).some((k) => !k.includes(':') && !ids.has(k))) return false; // espólio novo na Coleção
        itensColecao = [];
        for (const i of ct.itens) {
          if (!i.id) { itensColecao.push(i); continue; }
          const n = avancarTrofeu(i, p.colecao[i.id] ?? i.tem, peso);
          if (!n) return false;
          itensColecao.push({ ...n, naMochila: p.bolsa?.[i.id] || 0 });
        }
      }
      const chaves = new Set(ms.map((m) => (m.img.match(/\/monstros\/([^/.]+)\./) || [])[1]));
      if (umDia(stats.bestiario.tela) && Object.keys(p.bestiario).some((k) => !k.includes(':') && !chaves.has(k))) return false; // monstro novo no Bestiário
      const monstros = [];
      for (const m of ms) {
        const k = (m.img.match(/\/monstros\/([^/.]+)\./) || [])[1];
        if (!k) { monstros.push(m); continue; }
        const n = avancarTrofeu(m, p.bestiario[k] ?? m.tem, peso);
        if (!n) return false;
        monstros.push(n);
      }
      stats.bestiario = { ...stats.bestiario, monstros, quando: Date.now() };
      if (itensColecao) stats.colecaoTrofeus = { ...ct, itens: itensColecao, quando: Date.now() };
      const pr = p.encantos.proximo;
      if (pr && p.encantos.ganhos != null) stats.conquistas.encanto = { pontos: p.encantos.ganhos, prox: pr.tem, meta: pr.precisa };
      stats.conquistas.quando = Date.now();
      persistir();
      return true;
    }
    async function abrirConquistasNoJogo(guia) {
      g('aba-personagem')?.click(); await sleep(500); await sairDeSubtelas();
      const cat = await esperar(() => visivel(g('categoria-conquistas')) && g('categoria-conquistas'));
      if (!cat) throw new Error('Herói não abriu');
      cat.click();
      if (!(await esperar(() => visivel(g('servico-titulos')), 4000))) throw new Error('conquistas não abriram');
      await sleep(300);
      if (guia) g(guia)?.click();
    }
    async function lerConquistas() {
      const forcar = conquistasForcarTela; conquistasForcarTela = false;
      if (!forcar && (await conquistasPelaApi().catch(() => false))) { status('conquistas: atualizadas pelo servidor'); return; }
      status('conquistas: lendo…');
      await abrirConquistasNoJogo(); lerTelaConquistas();
      g('aba-conquistas-bestiario')?.click();
      if (await esperar(() => $$('.conquista .bestiario-barra').some(visivel), 4000)) { await sleep(300); lerTelaBestiario(); }
      if (CONFIG.cacarColecao) {
        await abrirConquistasNoJogo('servico-colecao');
        if (await esperar(() => $$('.conquista .trofeu__espolio').some(visivel), 4000)) { await sleep(300); lerTelaColecaoTrofeus(); }
        const p = (await lerEstadoDoJogo(0).catch(() => null))?.personagem; // o que já está na mochila conta para a meta
        if (p?.bolsa && stats.colecaoTrofeus) { for (const i of stats.colecaoTrofeus.itens) i.naMochila = p.bolsa[i.id] || 0; persistir(); }
      }
      status('conquistas: atualizadas');
    }
    const atalhoConq = fazAtalho('bot-calibia-conquistas', 'Conquistas (arraste para mudar de lugar)', 'posConq', [() => innerWidth - 80, () => innerHeight - 460], () => abrirJanelaConquistas());
    function atualizarAtalhoConq() {
      const pts = stats.conquistas?.encanto?.pontos;
      const html = `<img src="${IMG_CONQ}" alt="" style="position:absolute;inset:5px 8px 13px;width:calc(100% - 16px);height:calc(100% - 18px);object-fit:contain;image-rendering:pixelated">`
        + (pts != null ? `<span style="position:absolute;top:3px;right:5px;font:700 10px system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000">✨${pts}</span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 9px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Conquistas</span>`;
      if (atalhoConq.dataset.html !== html) { atalhoConq.dataset.html = html; atalhoConq.innerHTML = html; }
    }
    let janelaConq = null;
    const HTML_JANELA_CONQ = `<style>.jc{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.jc h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.jc h4{margin:10px 0 2px;font-size:11px;color:#c9b48a;text-transform:uppercase;letter-spacing:.04em;display:flex;justify-content:space-between}.jc h4 span{text-transform:none;letter-spacing:0;color:#f3e9d2;opacity:.75}h4 em{font-style:normal;display:flex;align-items:center;gap:5px;min-width:0}h4 span .ta{color:#ffd36b;font-weight:700}.lv{font:inherit;font-size:10px;text-transform:none;letter-spacing:0;color:#ffd36b;background:#2a2118;border:1px solid #8a6a2f;border-radius:5px;padding:1px 6px;cursor:pointer;white-space:nowrap}.lv:hover{border-color:#ffd36b}.ar{display:flex;align-items:center;gap:10px;margin:4px 0 2px;padding:6px 8px;border:1px solid #8a6a2f88;border-radius:8px;background:#0003}.ar .tf{width:46px;height:52px;flex:none;object-fit:contain;filter:drop-shadow(0 0 6px #ffd25a66) drop-shadow(0 3px 3px #000c)}.ar .tf.pd,h4 .tf.pd{filter:grayscale(1) brightness(.48) contrast(1.2) drop-shadow(0 2px 2px #000c)}.ar .nm{flex:1;min-width:0}.ar .nm b{display:block;color:#ffd36b;font-size:16px;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ar .nm small{display:block;color:#c9a46a;font-size:12px;margin-top:2px}.ar .nm small u{text-decoration:none;color:#f3e9d2;font-weight:700}h4 .tf{width:15px;height:17px;object-fit:contain;vertical-align:-3px;margin-right:2px;filter:drop-shadow(0 1px 1px #000c)}.jc .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.jc .tg{width:100%;padding:6px;border:0;border-radius:6px;font-weight:700;cursor:pointer;color:#fff;background:#7a2b2b}.jc .tg.on{background:#2f7a3a}.jc .enc{margin-top:6px;padding:6px;border:1px solid #c9a04a88;border-radius:7px;background:#3a2c1a66}.jc .top{display:flex;justify-content:space-between;gap:8px}.jc .top b{color:#ffd36b;white-space:nowrap}.jc .bar{height:5px;background:#1a140e;border-radius:3px;margin-top:3px;overflow:hidden}.jc .bar i{display:block;height:100%;background:#c9a04a}.jc .it{display:flex;align-items:center;gap:8px;margin-top:5px;padding:4px;border:1px solid #8a6a2f55;border-radius:7px;cursor:pointer;background:#3a2c1a66}.jc .it:hover{background:#3a2c1a}.jc .it.aqui{border-color:#7fe08a99}.jc .ic{flex:none;width:36px;height:36px;border-radius:6px;background:#1a140e;display:flex;align-items:center;justify-content:center}.jc .ic img{width:32px;height:32px;object-fit:contain;image-rendering:pixelated}.jc .tx{flex:1;min-width:0;display:flex;flex-direction:column}.jc .tx small{opacity:.75;font-size:11px}.jc .tier{font-size:10px;padding:0 4px;border-radius:4px;background:#1a140e}.jc .t-bronze{color:#d39a62}.jc .t-prata{color:#d8dde3}.jc .t-ouro{color:#ffd36b}.jc .t-bloqueado{color:#a99}.jc .aquiTx{font-size:10px;color:#7fe08a;font-weight:700}.jc .st{margin-top:6px;font-size:11px;opacity:.75}.jc .abas{display:flex;gap:4px;margin-top:6px}.jc .abas button{flex:1;border:1px solid #8a6a2f;border-radius:6px;background:#1a140e;color:#c9b48a;font:inherit;font-size:12px;padding:5px 2px;cursor:pointer}.jc .abas button.on{background:#3a2c1a;color:#ffd36b;font-weight:700}.jc .fl{display:flex;gap:3px;flex-wrap:wrap;margin:6px 0 2px}.jc .fl button{flex:1 0 auto;border:1px solid #8a6a2f66;border-radius:5px;background:#1a140e;color:#c9b48a;font:inherit;font-size:11px;padding:3px 5px;cursor:pointer}.jc .fl button.on{border-color:#ffb347;color:#ffd36b;background:#3a2c1a}.jc input.bu{width:100%;box-sizing:border-box;margin-top:6px;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;padding:4px 8px}.jc .cs{margin-top:6px;font-size:12px;text-align:center}.jc .bar{display:flex}.jc .bar i.mo{background:#7fe08a88}.jc .moTx{color:#7fe08a}.jc .ir{cursor:pointer;color:#ffb347;opacity:1}.jc .ir:hover{text-decoration:underline}.jc .ic.r-comum{box-shadow:inset 0 0 0 1px #8a8a8a88}.jc .ic.r-incomum{box-shadow:inset 0 0 0 1px #5fbf5f}.jc .ic.r-raro{box-shadow:inset 0 0 0 1px #5f8fff}.jc .rr-comum{color:#cfcfcf}.jc .rr-incomum{color:#7fe08a}.jc .rr-raro{color:#8fb0ff}</style>
      <div class="jc"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_CONQ}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">Conquistas</span><span><button class="x" data-jc="atualizar" title="Atualizar">↻</button><button class="x" data-jc="fechar" title="Fechar">✕</button></span></h3><button class="tg" data-jc="ligar" title="Lê as Conquistas e o Bestiário a cada ${CONFIG.conquistasACadaMin} min">ATUALIZAR SOZINHO: DESLIGADO</button><div class="abas"><button data-jc-aba="resumo" class="on">✨ Resumo</button><button data-jc-aba="bestiario">🐾 Bestiário</button><button data-jc-aba="colecao">🧺 Coleção</button><button data-jc-aba="chefes">👹 Chefes</button></div><input class="bu" data-jc="busca" placeholder="🔎 buscar pelo nome ou pela área…" autocomplete="off" style="display:none"><div data-jc="enc"></div><div data-jc="best"></div><div data-jc="lista"><div class="st">lendo as conquistas…</div></div><div data-jc="bestiario" style="display:none"></div><div data-jc="colecao" style="display:none"></div><div data-jc="chefes" style="display:none"></div><div class="st" data-jc="quando"></div></div>`;
    async function abrirJanelaConquistas() {
      if (janelaConq) { janelaConq.win?.focus(); return; }
      janelaConq = await criarJanela('bot-calibia-janela-conq', 400, 640, HTML_JANELA_CONQ, () => { janelaConq = null; });
      const bu = janelaConq.raiz.querySelector('[data-jc="busca"]'); bu.value = buscaConq;
      bu.addEventListener('input', () => { buscaConq = bu.value; renderJanelaConquistas(); });
      janelaConq.raiz.addEventListener('click', (e) => {
        const ab = e.target.closest('[data-jc-aba],[data-jc-ir]'); if (ab) { abaConq = ab.dataset.jcAba || ab.dataset.jcIr; filtroConq = 'andamento'; if (abaConq === 'colecao' || abaConq === 'chefes') atualizarColecaoConq(0); return renderJanelaConquistas(); }
        const f = e.target.closest('[data-jc-f]'); if (f) { filtroConq = f.dataset.jcF; return renderJanelaConquistas(); }
        if (e.target.closest('[data-jc="doar"]')) return (async () => { if (!janelaTom) await abrirJanelaTom(); abrirEscolhaTom('doar'); })();
        if (e.target.closest('[data-jc-livro]')) return abrirJanelaDaArea();
        const b = e.target.closest('[data-jc]'), linha = e.target.closest('[data-guia-conq]');
        if (b?.dataset.jc === 'fechar') return fecharJanelaConquistas();
        if (b?.dataset.jc === 'atualizar') return acaoConquistas(null, true);
        if (b?.dataset.jc === 'ligar') return tarefas.conquistas.ligada ? api.pararConquistas() : api.iniciarConquistas();
        if (linha?.matches('[data-jc-trof]')) return abrirJanelaTrofeus(ABAS_TROF.find((a) => a.guia === linha.dataset.guiaConq)?.id);
        if (linha) return acaoConquistas(linha.dataset.guiaConq);
      });
      desenhouConq = ''; renderJanelaConquistas();
      if (!stats.conquistas?.grupos || !stats.bestiario) acaoConquistas(null, true);
    }
    function fecharJanelaConquistas() { if (!janelaConq) return; if (janelaConq.win) janelaConq.win.close(); else janelaConq.raiz.remove(); janelaConq = null; }
    async function acaoConquistas(guia, soLer) {
      if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; }
      if (soLer) { conquistasForcarTela = true; return executar('conquistas'); } // ↻: lê a tela de verdade
      if (!(await esperarBotLivre())) return;
      if (emLuta()) { status('não dá para abrir durante a luta'); return; }
      try { await abrirConquistasNoJogo(guia); } catch (e) { status('conquistas: ' + e.message); }
    }
    let desenhouConq = '';
    // 📖 a janela da área do próprio jogo (o livro na barra da área, só durante a caça), já na aba que está aberta aqui
    const livroDaArea = () => document.querySelector('button.barra-lugar__livro');
    function abrirJanelaDaArea() {
      const bt = livroDaArea();
      if (!bt) { status('a janela da área do jogo só abre durante a caça'); return; }
      const aba = { colecao: 'espolios', chefes: 'chefe', bestiario: 'bestiario' }[abaConq];
      if (aba) try { localStorage.setItem('calibia.janelaDaArea.aba', aba); } catch {}
      try { if (janelaConq?.win) window.focus(); } catch {}
      bt.click();
    }
    // 🧺 Coleção de espólios calculada com os dados do próprio jogo, sem abrir telas: a lista de espólios de cada área
    // (e o prêmio de cada chefe), a meta do bronze de cada um (× 1 / 1,5 / 2,5 para bronze, prata e ouro), o que você
    // já doou (personagem.colecao) e o que tem na mochila.
    let abaConq = 'resumo', filtroConq = 'andamento', buscaConq = '', colecaoJogo = null, lendoColecaoJogo = false;
    function colecaoDoJogo(p) {
      const F = fichaJogo; if (!F?.bronzeColecao || !F.areasEspolios?.length || !p) return null;
      const peso = F.etapasTrofeu || { bronze: 1, prata: 1.5, ouro: 2.5 }, col = p.colecao || {}, bolsa = p.bolsa || {}, lista = [], visto = new Set();
      const add = (id, area, chefe) => {
        const b = F.bronzeColecao[id]; if (!b || visto.has(id)) return; visto.add(id);
        const d = F.R?.[id] || {}, doado = +col[id] || 0, metas = ETAPAS_TROFEU.map((e) => Math.ceil(b * peso[e]));
        const n = metas.filter((m) => doado >= m).length;
        lista.push({ id, nome: d.nome || nomeDoEspolio(id), areaId: area, area: nomeDaArea(area) || area, raridade: chefe ? 'raro' : d.raridade === 'raro' || d.raridade === 'incomum' ? d.raridade : 'comum', chefe: chefe || null, doado, naMochila: +bolsa[id] || 0, tier: n ? ETAPAS_TROFEU[n - 1] : 'bloqueado', meta: metas[Math.min(n, 2)], metaOuro: metas[2] });
      };
      for (const a of F.areasEspolios) { for (const id of a.itens) add(id, a.area); for (const c of F.chefes || []) if (c.area === a.area && c.premio?.espolio) add(c.premio.espolio, a.area, c.nome); }
      return lista;
    }
    // 👹 Chefes do Tom: troféu de cada chefe pelas vitórias (bronze 1, prata 5, ouro 15 no jogo) e os pontos de Encanto
    // que cada etapa dá (pontos do chefe × parte da etapa), com o que você já tem (personagem.chefes)
    let chefesJogo = null;
    const imgMonstro = (arte) => `/assets/monstros/${fichaJogo?.arteMonstro?.[arte] ?? arte}.webp`; // o jogo troca o arquivo de alguns
    function chefesDoJogo(p) {
      const F = fichaJogo; if (!F?.chefes?.length || !p?.chefes) return null;
      const et = F.etapasChefes || [{ vitorias: 1, parte: 0.1 }, { vitorias: 5, parte: 0.3 }, { vitorias: 15, parte: 0.6 }];
      return F.chefes.map((c) => {
        const s = p.chefes[c.id] || {}, vit = +(s.contadas ?? s.vitorias) || 0, n = et.filter((e) => vit >= e.vitorias).length;
        const pts = (k) => et.slice(0, k).reduce((t, e) => t + Math.round((+c.pontos || 0) * e.parte), 0);
        return {
          id: c.id, nome: c.nome, areaId: c.area, area: nomeDaArea(c.area) || c.area, img: imgMonstro(c.arte), nivel: c.nivelMinimo,
          trancado: (+p.nivel || 0) < c.nivelMinimo, contrato: !!s.contrato, vit, tier: n ? ETAPAS_TROFEU[n - 1] : 'bloqueado',
          meta: et[Math.min(n, et.length - 1)].vitorias, pontos: pts(n), pontosMax: pts(et.length),
        };
      });
    }
    async function atualizarColecaoConq(idade = 30000) {
      if (lendoColecaoJogo) return;
      lendoColecaoJogo = true;
      try {
        await Promise.all([carregarFichaDoJogo(), lerCatalogo().catch(() => null), nomesDoJogo().catch(() => null)]);
        const p = (await lerEstadoDoJogo(idade))?.personagem, lista = colecaoDoJogo(p); heroiTrof = p || heroiTrof;
        colecaoJogo = lista ? { lista, em: Date.now() } : { lista: null, em: Date.now(), erro: fichaJogo?.erro || 'não consegui ler a coleção do jogo' };
        const ch = chefesDoJogo(p);
        chefesJogo = ch ? { lista: ch, em: Date.now() } : { lista: null, em: Date.now(), erro: fichaJogo?.erro || 'não consegui ler os chefes do jogo' };
      } catch (e) { colecaoJogo = { lista: null, em: Date.now(), erro: e.message }; }
      lendoColecaoJogo = false;
      renderJanelaConquistas(); renderJanelaTrofeus();
    }
    function renderJanelaConquistas() {
      if (!janelaConq) return;
      const q = (k) => janelaConq.raiz.querySelector(`[data-jc="${k}"]`); if (!q('lista')) return;
      const on = tarefas.conquistas.ligada; q('ligar').textContent = `ATUALIZAR SOZINHO: ${on ? 'LIGADO' : 'DESLIGADO'}`; q('ligar').classList.toggle('on', on);
      const c = stats.conquistas, b0 = stats.bestiario, aqui = lugarAtual();
      const quando = Math.max(c?.quando || 0, b0?.quando || 0);
      q('quando').textContent = (quando ? `lido às ${new Date(quando).toLocaleTimeString().slice(0, 5)}` : '') + (on ? ` · próxima leitura ${relogio(tarefas.conquistas, 'conquistas', 'lendo…')}` : '') + ` · ${el('.bc-status').textContent}`;
      const b = b0 && { ...b0, monstros: (b0.monstros || []).map((m) => ({ ...m, area: String(m.area || '').replace(/\s*\d+\s*de\s*\d+\s*no ouro\s*$/i, '') })) }; // a tela junta "0 de 12 no ouro" ao nome da área
      if (!lendoColecaoJogo && (!colecaoJogo || Date.now() - colecaoJogo.em > 30000)) atualizarColecaoConq(); // a cada 30 s com a janela aberta
      const CL = colecaoJogo?.lista || null;
      for (const bt of janelaConq.raiz.querySelectorAll('[data-jc-aba]')) bt.classList.toggle('on', bt.dataset.jcAba === abaConq);
      for (const [k, sel] of [['resumo', ['enc', 'best', 'lista']], ['bestiario', ['bestiario']], ['colecao', ['colecao']], ['chefes', ['chefes']]]) for (const s of sel) q(s).style.display = abaConq === k ? '' : 'none';
      const CH = chefesJogo?.lista || null;
      q('busca').style.display = abaConq === 'resumo' ? 'none' : '';
      const livro = !!livroDaArea();
      const chave = JSON.stringify([c?.encanto, c?.grupos || c?.itens, b?.monstros, colecaoJogo?.em, CL?.length, chefesJogo?.em, aqui, abaConq, filtroConq, buscaConq, livro]); if (chave === desenhouConq) return; desenhouConq = chave;
      // 🏆 troféu da área, como o jogo conta: os monstros do bestiário, os espólios da coleção do Tom e o chefe da área no ouro
      const trofeuArea = new Map();
      if (b?.monstros?.length && CL && CH) { const comMonstros = new Set(b.monstros.map((m) => m.area)); for (const l of [b.monstros, CL, CH]) for (const x of l) { if (!comMonstros.has(x.area)) continue; const t = trofeuArea.get(x.area) || { o: 0, t: 0 }; t.t++; if (x.tier === 'ouro') t.o++; trofeuArea.set(x.area, t); } } // só nas áreas que o Bestiário lido já mostra
      const btLivro = (area) => (area === aqui && livro ? ` <button type="button" class="lv" data-jc-livro title="Abre a janela desta área no jogo: Bestiário, Espólios (para doar ao Tom sem sair da caça) e Chefe">📖 abrir no jogo</button>` : '');
      const idArea = new Map(); for (const x of [...(CL || []), ...(CH || [])]) if (x.areaId && x.area) idArea.set(x.area, x.areaId);
      const imgTrofeu = (area, t, sempreOuro) => { const id = idArea.get(area); return id ? `<img class="tf${sempreOuro || t.o === t.t ? '' : ' pd'}" src="${esc(urlJogo(`/assets/trofeus-das-areas/${id}.webp`))}" alt="" onerror="this.remove()">` : '🏆 '; }; // como o jogo: nos títulos, em pedra até ficar completo; no alto, dourado como na janela da área
      const chipTrofeu = (area) => { const t = trofeuArea.get(area); return t ? `<b class="ta" title="Troféu da área: monstros, espólios e chefe no ouro">${imgTrofeu(area, t)}${t.o}/${t.t}</b> · ` : ''; };
      const pct = (tem, total) => (total ? Math.min(100, Math.round((tem / total) * 100)) : 0);
      const barra = (tem, total, extra = 0) => (total ? `<div class="bar"><i style="width:${pct(tem, total)}%"></i>${extra ? `<i class="mo" style="width:${Math.max(0, pct(tem + extra, total) - pct(tem, total))}%"></i>` : ''}</div>` : '');
      const tierTx = (t) => `<span class="tier t-${t}">${t === 'bloqueado' ? 'sem troféu' : t}</span>`;
      const proxTx = (t) => (PROX_TIER[t] ? ` → <span class="tier t-${PROX_TIER[t].toLowerCase()}">${PROX_TIER[t]}</span>` : ' ✓');
      const linhaMonstro = (m) => `<div class="it${m.area === aqui ? ' aqui' : ''}" data-guia-conq="aba-conquistas-bestiario" title="Clique para abrir o Bestiário no jogo"><span class="ic"><img src="${esc(urlJogo(m.img))}" alt=""></span><span class="tx"><span class="top"><b style="color:inherit">${esc(m.nome)}</b><b>${m.tier === 'ouro' ? `${fmt(m.tem)} ✓` : `${fmt(m.tem)}/${fmt(m.meta)}`}</b></span><small>${esc(m.area)} · ${tierTx(m.tier)}${m.tier === 'ouro' ? '' : proxTx(m.tier)}${m.area === aqui ? ' · <span class="aquiTx">🎯 caçando aqui</span>' : ''}</small>${m.tier === 'ouro' ? '' : barra(m.tem, m.meta)}</span></div>`;
      const linhaEspolio = (i) => { const da = Math.min(i.naMochila, Math.max(0, i.metaOuro - i.doado)); return `<div class="it${i.areaId === aqui || i.area === aqui ? ' aqui' : ''}" data-guia-conq="servico-colecao" title="Clique para abrir a Coleção no jogo"><span class="ic r-${i.raridade}"><img src="${esc(imgItemJogo(i.id))}" alt=""></span><span class="tx"><span class="top"><b style="color:inherit">${esc(i.nome)}</b><b>${i.tier === 'ouro' ? `${fmt(i.doado)} ✓` : `${fmt(i.doado)}${da ? `<span class="moTx"> +${fmt(da)}</span>` : ''}/${fmt(i.meta)}`}</b></span><small>${i.chefe ? `👹 ${esc(i.chefe)} · ` : ''}<span class="rr-${i.raridade}">${{ comum: 'Comum', incomum: 'Incomum', raro: 'Raro' }[i.raridade]}</span> · ${tierTx(i.tier)}${i.tier === 'ouro' ? '' : proxTx(i.tier)}${da ? ` · <span class="moTx">${fmt(i.naMochila)} na mochila</span>` : ''}</small>${i.tier === 'ouro' ? '' : barra(i.doado, i.meta, da)}</span></div>`; };
      const linhaChefe = (x) => `<div class="it${x.areaId === aqui || x.area === aqui ? ' aqui' : ''}" data-guia-conq="aba-conquistas-chefes" title="Clique para abrir os troféus dos chefes no jogo"><span class="ic"><img src="${esc(urlJogo(x.img))}" alt=""></span><span class="tx"><span class="top"><b style="color:inherit">${esc(x.nome)}</b><b>${x.tier === 'ouro' ? `${fmt(x.vit)} ✓` : `${fmt(x.vit)}/${fmt(x.meta)}`}</b></span><small>${esc(x.area)} · ${tierTx(x.tier)}${x.tier === 'ouro' ? '' : proxTx(x.tier)} · ✨ ${fmt(x.pontos)}/${fmt(x.pontosMax)}${x.contrato ? ' · <span class="aquiTx">📜 contrato aceito</span>' : ''}${x.trancado ? ` · 🔒 nível ${x.nivel}` : ''}</small>${x.tier === 'ouro' ? '' : barra(x.vit, x.meta)}</span></div>`;
      const contaTiers = (l, campo = 'tier') => ['ouro', 'prata', 'bronze', 'bloqueado'].map((t) => l.filter((x) => x[campo] === t).length);
      const resumoTiers = (l) => { const [o, p, br, s] = contaTiers(l); return `<span class="t-ouro">🥇 ${o}</span> · <span class="t-prata">🥈 ${p}</span> · <span class="t-bronze">🥉 ${br}</span> · ${s} sem troféu · ${l.length} no total`; };
      const filtros = (temMochila) => `<div class="fl">${[['andamento', 'Em andamento'], ...(temMochila ? [['mochila', 'Na mochila']] : []), ['sem', 'Sem troféu'], ['ouro', 'Completos'], ['todos', 'Todos']].map(([k, n]) => `<button data-jc-f="${k}" class="${filtroConq === k ? 'on' : ''}">${n}</button>`).join('')}</div>`;
      const busca = buscaConq.trim().toLowerCase(), casa = (x) => !busca || x.nome.toLowerCase().includes(busca) || String(x.area || '').toLowerCase().includes(busca);
      const porArea = (l, linha, aberto) => { const g = new Map(); for (const x of l) { const a = g.get(x.area) || []; a.push(x); g.set(x.area, a); } let h = ''; for (const [area, xs] of g) h += `<h4><em>${esc(area)}${area === aqui ? ' · 🎯' : ''}${btLivro(area)}</em> <span>${chipTrofeu(area)}${xs.filter((x) => x.tier === 'ouro').length}/${xs.length} ouro</span></h4>` + xs.map(linha).join(''); return h || '<div class="st">nada com esse filtro</div>'; };

      // ✨ resumo: Encanto, próximos troféus (Bestiário e Coleção) e os grupos de conquistas
      q('enc').innerHTML = c?.encanto ? `<div class="enc" title="Os troféus do bestiário, da coleção e dos chefes enchem a barra dos Encantos, no Ancião"><div class="top"><span>✨ Pontos de Encanto</span><b>${fmt(c.encanto.pontos)}</b></div><div class="top" style="font-size:11px;opacity:.8"><span>próximo ponto</span><span>${fmt(c.encanto.prox)}/${fmt(c.encanto.meta)}</span></div>${barra(c.encanto.prox, c.encanto.meta)}</div>` : '';
      let hb = '';
      if (aqui && (trofeuArea.has(aqui) || livro)) { const t = trofeuArea.get(aqui); hb += `<div class="ar" title="Troféu da área: os monstros do bestiário, os espólios da coleção do Tom e o chefe da área no ouro">${t ? imgTrofeu(aqui, t, true) : ''}<span class="nm"><b>${esc(aqui)}</b><small>${t ? `Troféu da área: <u>${t.o} de ${t.t}</u> no ouro` : '🎯 área da caçada'}</small></span>${btLivro(aqui)}</div>`; }
      if (b?.monstros?.length) {
        const andando = b.monstros.filter((m) => m.tier !== 'ouro' && m.meta && (m.tem > 0 || m.area === aqui)).sort((x, y) => (y.area === aqui) - (x.area === aqui) || y.tem / y.meta - x.tem / x.meta).slice(0, 5);
        hb += `<h4>🐾 Bestiário · próximos troféus <span data-jc-ir="bestiario" class="ir">ver todos ›</span></h4>` + (andando.length ? andando.map(linhaMonstro).join('') : '<div class="st">nenhum troféu em andamento</div>');
      }
      if (CL) {
        const andando = CL.filter((i) => i.tier !== 'ouro' && (i.doado > 0 || i.naMochila > 0)).sort((x, y) => (y.naMochila > 0) - (x.naMochila > 0) || (y.doado + y.naMochila) / y.meta - (x.doado + x.naMochila) / x.meta).slice(0, 5);
        hb += `<h4>🧺 Coleção · próximos troféus <span data-jc-ir="colecao" class="ir">ver todos ›</span></h4>` + (andando.length ? andando.map(linhaEspolio).join('') : '<div class="st">nenhum troféu em andamento</div>');
      }
      if (CH) {
        const andando = CH.filter((x) => x.tier !== 'ouro' && (x.vit > 0 || x.contrato)).sort((x, y) => y.contrato - x.contrato || y.vit / y.meta - x.vit / x.meta).slice(0, 5);
        hb += `<h4>👹 Chefes · próximos troféus <span data-jc-ir="chefes" class="ir">ver todos ›</span></h4>` + (andando.length ? andando.map(linhaChefe).join('') : '<div class="st">nenhum troféu de chefe em andamento</div>');
      }
      q('best').innerHTML = hb;
      const grupos = c?.grupos || (c?.itens ? [{ titulo: '', itens: c.itens }] : []);
      let html = '';
      for (const gr of grupos) {
        html += `<h4>${esc(gr.titulo)}</h4>`;
        for (const i of gr.itens) html += `<div class="it" data-guia-conq="${esc(i.guia)}"${ABAS_TROF.some((a) => a.guia === i.guia) ? ` data-jc-trof title="${esc(i.dica)} — clique para ver os troféus"` : ` title="${esc(i.dica)} — clique para abrir no jogo"`}><span class="ic">${i.img ? `<img src="${esc(urlJogo(i.img))}" alt="">` : '🏅'}</span><span class="tx"><span class="top"><b style="color:inherit">${esc(i.nome)}</b><b>${i.total ? `${fmt(i.tem)}/${fmt(i.total)}` : fmt(i.tem)}</b></span><small>${esc(i.dica)}</small>${barra(i.tem, i.total)}</span></div>`;
      }
      q('lista').innerHTML = html || '<div class="st">nada lido ainda — toque em ↻</div>';

      // 🐾 Bestiário completo (lido da tela do jogo e atualizado pelo servidor)
      if (abaConq === 'bestiario') {
        const ms = b?.monstros || [];
        const fl = ms.filter(casa).filter((m) => filtroConq === 'todos' || (filtroConq === 'ouro' ? m.tier === 'ouro' : filtroConq === 'sem' ? m.tier === 'bloqueado' : m.tier !== 'ouro' && (m.tem > 0 || m.area === aqui)));
        q('bestiario').innerHTML = ms.length ? `<div class="cs">${resumoTiers(ms)}</div>${filtros(false)}${porArea(fl, linhaMonstro)}` : '<div class="st">o Bestiário ainda não foi lido — toque em ↻ (o bot abre a tela do jogo uma vez)</div>';
      }
      // 🧺 Coleção completa, calculada com os dados do jogo
      if (abaConq === 'colecao') {
        if (!CL) { q('colecao').innerHTML = `<div class="st">${colecaoJogo?.erro ? '❌ ' + esc(colecaoJogo.erro) : 'lendo a coleção do jogo…'}</div>`; return; }
        const doaveis = CL.filter((i) => i.naMochila > 0 && i.doado < i.metaOuro), qtdDoar = doaveis.reduce((t, i) => t + Math.min(i.naMochila, i.metaOuro - i.doado), 0);
        const fl = CL.filter(casa).filter((i) => filtroConq === 'todos' || (filtroConq === 'ouro' ? i.tier === 'ouro' : filtroConq === 'sem' ? i.tier === 'bloqueado' : filtroConq === 'mochila' ? i.naMochila > 0 && i.tier !== 'ouro' : i.tier !== 'ouro' && (i.doado > 0 || i.naMochila > 0)));
        q('colecao').innerHTML = `<div class="cs">${resumoTiers(CL)}</div>`
          + `<div class="enc"><div class="top"><span>🎒 Dá para doar agora</span><b>${qtdDoar ? `${fmt(qtdDoar)} espólios · ${doaveis.length} tipos` : 'nada'}</b></div>${qtdDoar ? '<button class="tg on" data-jc="doar" style="margin-top:5px">🏆 Escolher o que doar (janela do Tom)</button>' : '<div class="st" style="margin-top:2px">os espólios vêm dos baús de madeira e das vitórias contra chefes</div>'}</div>`
          + filtros(true) + porArea(fl, linhaEspolio);
      }
      // 👹 Chefes do Tom, calculados com os dados do jogo
      if (abaConq === 'chefes') {
        if (!CH) { q('chefes').innerHTML = `<div class="st">${chefesJogo?.erro ? '❌ ' + esc(chefesJogo.erro) : 'lendo os chefes do jogo…'}</div>`; return; }
        const ganhos = CH.reduce((t, x) => t + x.pontos, 0), max = CH.reduce((t, x) => t + x.pontosMax, 0);
        const fl = CH.filter(casa).filter((x) => filtroConq === 'todos' || (filtroConq === 'ouro' ? x.tier === 'ouro' : filtroConq === 'sem' ? x.tier === 'bloqueado' : x.tier !== 'ouro' && (x.vit > 0 || x.contrato)));
        q('chefes').innerHTML = `<div class="cs">${resumoTiers(CH)}</div>`
          + `<div class="enc" title="Cada troféu de chefe dá uma parte dos pontos dele para a barra dos Encantos (bronze 10%, prata 30%, ouro 60%)"><div class="top"><span>✨ Pontos de troféu dos chefes</span><b>${fmt(ganhos)}/${fmt(max)}</b></div>${barra(ganhos, max)}<div class="st" style="margin-top:2px">bronze com 1 vitória, prata com 5 e ouro com 15 — as vitórias vêm dos contratos do Tom</div></div>`
          + filtros(false) + porArea(fl, linhaChefe);
      }
    }

    // ---------- 🏆 janela dos Troféus (abre ao clicar numa linha de Troféus das Conquistas) ----------
    // Mostra as plaquinhas como o jogo desenha: moldura de bronze, prata ou ouro com o monstro, o espólio ou o chefe,
    // o escudo das masmorras e as estatuetas das áreas; o que falta fica apagado. Tudo vem dos dados do jogo, sem trocar de tela.
    const ABAS_TROF = [
      { id: 'areas', nome: '🏛️ Áreas', guia: 'servico-trofeus-das-areas', dica: 'Coloque no ouro tudo de uma área: os monstros, os espólios e o chefe dela' },
      { id: 'bestiario', nome: '🐾 Bestiário', guia: 'aba-conquistas-bestiario', dica: 'Bronze, prata e ouro em cada monstro, pelos abates' },
      { id: 'colecao', nome: '🧺 Coleção', guia: 'servico-colecao', dica: 'Bronze, prata e ouro em cada espólio doado ao Tom' },
      { id: 'masmorras', nome: '🗝️ Masmorras', guia: 'aba-conquistas-dungeons', dica: 'O troféu de cada masmorra vem na primeira vitória; a cor é a do modo mais difícil vencido' },
      { id: 'chefes', nome: '👹 Chefes', guia: 'aba-conquistas-chefes', dica: 'O troféu de cada chefe, pelas vitórias nos contratos do Tom' },
      { id: 'eventos', nome: '🎄 Eventos', guia: 'servico-trofeus-de-eventos', dica: 'Os troféus dos eventos e os monstros de cada um' },
    ];
    let janelaTrof = null, abrindoTrof = false, abaTrof = 'areas', filtroTrof = 'todos', trofAberto = null, desenhouTrof = '', heroiTrof = null;
    const HTML_JANELA_TROF = `<style>.jt{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.jt h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.jt h4{margin:12px 0 4px;font-size:12px;color:#c9b48a;display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid #8a6a2f55;padding-bottom:2px}.jt h4 b{color:#ffd36b;white-space:nowrap}.jt button{font:inherit;cursor:pointer}.jt .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px}.jt .abas,.jt .fl{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px}.jt .abas button,.jt .fl button,.jt .ab{flex:1 0 auto;border:1px solid #8a6a2f;border-radius:6px;background:#1a140e;color:#c9b48a;font-size:12px;padding:5px 6px}.jt .abas{display:grid;grid-template-columns:repeat(3,1fr)}.jt .fl button{font-size:11px;padding:3px 5px;border-color:#8a6a2f66}.jt .abas button.on,.jt .fl button.on{background:#3a2c1a;color:#ffd36b;border-color:#ffb347}.jt .st{margin-top:6px;font-size:11px;opacity:.75;text-align:center}.jt .gd{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:10px 6px}.jt .cd{background:none;border:1px solid transparent;border-radius:8px;color:inherit;padding:5px 2px;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;text-align:center}.jt .cd:hover,.jt .cd:focus-visible{background:#3a2c1a;border-color:#8a6a2f}.jt .cd .n{font-size:11px;line-height:1.15;overflow-wrap:anywhere}.jt .cd .p{font-size:10px;opacity:.75}.jt .falta .n{opacity:.7}.jt .bar{display:block;width:62px;height:4px;background:#1a140e;border-radius:3px;overflow:hidden}.jt .bar i{display:block;height:100%;background:#c9a04a}
  .jt .pl{position:relative;display:block;width:62px;aspect-ratio:6/7;flex:none}.jt .pl .m{position:absolute;inset:0;padding:8%;display:grid;border-radius:46% 46% 12% 12%/30% 30% 8% 8%;box-shadow:0 0 0 1px #2a1606,0 3px 5px #0008;background:linear-gradient(160deg,#7a7064 0%,#4a433b 50%,#2f2a25 100%)}.jt .pl .f{position:relative;overflow:hidden;border-radius:44% 44% 9% 9%/28% 28% 6% 6%;box-shadow:inset 0 0 6px #000b;background:#2b2019}.jt .pl img{position:absolute;object-fit:contain;width:84%;height:82%;top:10%;left:8%;filter:brightness(0) opacity(.5)}.jt .pl.esp img{width:64%;height:60%;top:24%;left:18%}
  .jt .bronze .m{background:linear-gradient(160deg,#ffd9b0 0%,#c47a3c 28%,#6e3a14 55%,#e09a5a 78%,#7a4418 100%)}.jt .prata .m{background:linear-gradient(160deg,#fff 0%,#c9ced8 28%,#5f646e 55%,#e4e8f0 78%,#7a7f8a 100%)}.jt .ouro .m{background:linear-gradient(160deg,#fff1a8 0%,#e2b24a 28%,#8a5a12 55%,#f3cf6b 78%,#9a6a1c 100%);box-shadow:0 0 0 1px #2a1606,0 0 8px #ffd65a99}.jt .pl:not(.bloqueado) .f{background:radial-gradient(at 50% 32%,#ffd68c4d,#0000 62%),repeating-linear-gradient(90deg,#6b3d1c 0 7%,#5a3216 7% 10%,#74431f 10% 17%,#603519 17% 22%)}.jt .pl:not(.bloqueado) img{filter:drop-shadow(0 2px 1px #000a)}
  .jt .es{width:62px;height:72px;object-fit:contain;filter:drop-shadow(0 0 6px #ffd25a66) drop-shadow(0 3px 3px #000c)}.jt .es.bloqueado{filter:grayscale(1) brightness(.48) contrast(1.2) drop-shadow(0 2px 2px #000c)}
  .jt .dg{position:relative;display:block;width:62px;aspect-ratio:6/7;flex:none}.jt .dg i{position:absolute;clip-path:polygon(0 0,100% 0,100% 58%,93% 75%,76% 89%,50% 100%,24% 89%,7% 75%,0 58%)}.jt .dg .b1{inset:0 0 6%;background:linear-gradient(160deg,#7a7064 0%,#4a433b 50%,#2f2a25 100%)}.jt .dg .b2{inset:6% 6% 12%;overflow:hidden;background:radial-gradient(at 50% 40%,#2e2724 0%,#171311 100%)}.jt .dg.normal .b1{background:linear-gradient(160deg,#fff1a8 0%,#e2b24a 28%,#8a5a12 55%,#f3cf6b 78%,#9a6a1c 100%)}.jt .dg.dificil .b1{background:linear-gradient(160deg,#fff 0%,#c9ced6 28%,#6b7280 55%,#eef0f3 78%,#7c828c 100%)}.jt .dg.pesadelo .b1{background:linear-gradient(160deg,#ffc2b0 0%,#d4382a 28%,#5a0a06 55%,#ee6a4a 78%,#6a0f08 100%)}.jt .dg:not(.bloqueado) .b2{background:radial-gradient(at 50% 40%,#a3221a 0%,#5c0f0b 60%,#2a0705 100%)}.jt .dg img{position:absolute;width:82%;height:72%;left:9%;top:5%;object-fit:contain}.jt .dg u{position:absolute;inset:0 0 14%;display:grid;place-items:center;text-decoration:none;font-size:28px;font-weight:700;color:#8d8174}
  .jt .dt{position:relative;margin-top:8px;padding:10px;border:1px solid #c9a04a88;border-radius:8px;background:#3a2c1a66;display:flex;gap:12px;align-items:center}.jt .dt .pl,.jt .dt .dg{width:104px}.jt .dt .es{width:104px;height:120px}.jt .dt .dg u{font-size:46px}.jt .dt .i{flex:1;min-width:0;font-size:12px}.jt .dt .i b{display:block;font-size:15px;color:#ffd36b;padding-right:18px}.jt .dt .bar{width:100%;height:6px;margin:4px 0}.jt .dt .x{position:absolute;top:4px;right:4px}</style>
      <div class="jt"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_CONQ}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">Troféus</span><span><button class="x" data-jt="atualizar" title="Atualizar">↻</button><button class="x" data-jt="fechar" title="Fechar">✕</button></span></h3><div class="abas">${ABAS_TROF.map((a) => `<button data-jt-aba="${a.id}">${a.nome}</button>`).join('')}</div><div data-jt="corpo"></div></div>`;
    async function abrirJanelaTrofeus(aba) {
      if (aba && aba !== abaTrof) { abaTrof = aba; trofAberto = null; }
      if (abrindoTrof) return;
      if (!janelaTrof) {
        abrindoTrof = true;
        // sempre dentro da página: a janela separada do navegador é uma só, e as Conquistas podem estar nela
        try { janelaTrof = await criarJanela('bot-calibia-janela-trofeus', 460, 620, HTML_JANELA_TROF, () => { janelaTrof = null; }, { naPagina: true }); } finally { abrindoTrof = false; }
        janelaTrof.raiz.addEventListener('click', (e) => {
          const bt = e.target.closest('button'); if (!bt) return;
          const d = bt.dataset;
          if (d.jtAba) { abaTrof = d.jtAba; trofAberto = null; janelaTrof.raiz.scrollTop = 0; } else if (d.jtF) filtroTrof = d.jtF;
          else if (d.jtVer) { trofAberto = d.jtVer; janelaTrof.raiz.scrollTop = 0; } else if (d.jt === 'soltar') trofAberto = null;
          else if (d.jt === 'fechar') return fecharJanelaTrofeus();
          else if (d.jt === 'atualizar') return atualizarColecaoConq(0);
          else if (d.jt === 'ler') return acaoConquistas(null, true);
          else if (d.jt === 'jogo') return acaoConquistas(ABAS_TROF.find((a) => a.id === abaTrof).guia);
          renderJanelaTrofeus();
        });
      }
      try { if (janelaConq?.win) window.focus(); } catch {}
      desenhouTrof = ''; renderJanelaTrofeus();
    }
    function fecharJanelaTrofeus() { if (!janelaTrof) return; janelaTrof.raiz.remove(); janelaTrof = null; }
    // os troféus de cada aba: [{ titulo, itens: [{ id, nome, tier, tem, meta, img, forma, linhas }] }], ou { falta } quando ainda não dá para saber
    function trofeusDaAba(aba) {
      const p = heroiTrof, F = fichaJogo, CL = colecaoJogo?.lista, CH0 = chefesJogo?.lista;
      if (!p) return { falta: colecaoJogo?.erro ? '❌ ' + esc(colecaoJogo.erro) : 'lendo os troféus do jogo…' };
      const data = (ms) => (ms ? new Date(ms).toLocaleDateString('pt-BR') : ''), semLeitura = { falta: 'o Bestiário ainda não foi lido <button class="ab" data-jt="ler">ler agora (o bot abre a tela do jogo uma vez)</button>' };
      const ouroEm = new Map((p.trofeus || []).map((x) => [x.monstro, x.em])), peso = F?.etapasTrofeu;
      const monstros = (stats.bestiario?.monstros || []).map((m) => {
        const id = (m.img.match(/\/monstros\/([^/.]+)\./) || [])[1] || m.nome, tem = p.bestiario?.[id] ?? m.tem, n = (peso && avancarTrofeu(m, tem, peso)) || m;
        return { ...n, id, area: String(m.area || '').replace(/\s*\d+\s*de\s*\d+\s*no ouro\s*$/i, ''), unidade: 'abates', linhas: [ouroEm.get(id) ? `no ouro desde ${data(ouroEm.get(id))}` : ''] };
      });
      const areasLidas = new Set(monstros.map((m) => m.area)); // as áreas que já abriram no jogo (os dados já trazem as próximas)
      const liberado = (x) => !areasLidas.size || areasLidas.has(x.area);
      const espolios = CL?.filter(liberado).map((i) => ({ ...i, tem: i.doado, img: imgItemJogo(i.id), forma: 'esp', unidade: 'doados', linhas: [i.chefe ? `prêmio do chefe ${i.chefe}` : '', i.naMochila ? `${fmt(i.naMochila)} na mochila` : ''] }));
      const chefes = CH0?.filter(liberado).map((x) => ({ ...x, tem: x.vit, unidade: 'vitórias', linhas: [x.area, p.chefes?.[x.id]?.primeiraVitoria ? `primeira vitória em ${data(p.chefes[x.id].primeiraVitoria)}` : '', x.contrato ? '📜 contrato aceito' : '', x.trancado ? `🔒 a partir do nível ${x.nivel}` : ''] }));
      const porArea = (l) => { const g = new Map(); for (const x of l) g.set(x.area, [...(g.get(x.area) || []), x]); return [...g].map(([titulo, itens]) => ({ titulo, itens })); };
      if (aba === 'bestiario') return monstros.length ? porArea(monstros) : semLeitura;
      if (aba === 'colecao') return espolios ? porArea(espolios) : { falta: '❌ ' + esc(colecaoJogo?.erro || 'não consegui ler a coleção do jogo') };
      if (aba === 'chefes') return chefes ? [{ titulo: '', itens: chefes }] : { falta: '❌ ' + esc(chefesJogo?.erro || 'não consegui ler os chefes do jogo') };
      if (aba === 'areas') {
        if (!monstros.length) return semLeitura;
        if (!espolios || !chefes) return { falta: '❌ não consegui ler a coleção e os chefes do jogo' };
        const idArea = new Map([...espolios, ...chefes].map((x) => [x.area, x.areaId]));
        const itens = [...areasLidas].map((area) => {
          const partes = [...monstros, ...espolios, ...chefes].filter((x) => x.area === area), tem = partes.filter((x) => x.tier === 'ouro').length, id = idArea.get(area);
          return { id: id || area, nome: area, forma: 'area', img: id ? `/assets/trofeus-das-areas/${id}.webp` : IMG_CONQ, tier: tem === partes.length ? 'ouro' : 'bloqueado', tem, meta: partes.length, unidade: 'no ouro', partes, cacou: partes.some((x) => x.unidade === 'abates' && x.tem > 0), linhas: [] };
        });
        return [{ titulo: 'Onde você já caçou', itens: itens.filter((x) => x.cacou) }, { titulo: 'Outras áreas', itens: itens.filter((x) => !x.cacou) }].filter((g) => g.itens.length);
      }
      if (aba === 'masmorras') {
        const NOMES = { normal: 'Normal', dificil: 'Difícil', pesadelo: 'Pesadelo' }, abertas = new Map(dungeonsConhecidas.map((d) => [d.id.replace(/^masmorra-/, ''), d]));
        const ds = (F?.dungeons || []).filter((d) => p.dungeons?.[d.id]?.vitorias > 0 || !abertas.size || (abertas.has(d.id) && !abertas.get(d.id).chega)); // "chega em 12/01": ainda não abriu
        if (!ds.length) return { falta: '❌ não consegui ler as masmorras do jogo' };
        return [{ titulo: '', itens: ds.map((d) => {
          const s = p.dungeons?.[d.id] || {}, ganho = s.primeiraVitoria != null, modo = !ganho ? 'bloqueado' : s.porModo?.pesadelo > 0 ? 'pesadelo' : s.porModo?.dificil > 0 ? 'dificil' : 'normal';
          return { id: d.id, nome: d.nome, forma: 'dungeon', modo, tier: ganho ? 'ouro' : 'bloqueado', img: ganho && d.chefe?.arte ? imgMonstro(d.chefe.arte) : '', tem: +s.vitorias || 0, meta: 0, unidade: 'vitórias', etapa: ganho ? NOMES[modo] : '',
            linhas: ganho ? [d.chefe?.nome ? `chefe: ${d.chefe.nome}` : '', `primeira vitória em ${data(s.primeiraVitoria)}`, s.porModo ? Object.keys(NOMES).map((k) => `${NOMES[k]}: ${fmt(+s.porModo[k] || 0)}`).join(' · ') : ''] : ['vença a masmorra uma vez para ganhar o troféu', `a partir do nível ${d.nivelMinimo}`] };
        }) }];
      }
      // eventos: só os que já abriram ou em que você já caçou
      const metas = F?.etapasEvento; if (!F?.eventos?.length || !metas) return { falta: '❌ não consegui ler os eventos do jogo' };
      const evs = F.eventos.map((ev) => ({ titulo: ev.nome, abre: ev.abre, itens: [
        ...ev.trofeus.filter((x) => p.medalhas?.[x.id]?.tem >= 1).map((x) => ({ id: x.id, nome: x.nome, forma: 'esp', img: `/assets/ui/medalha-${x.id}.webp`, tier: 'ouro', tem: 0, meta: 0, unidade: '', linhas: ['troféu da loja do evento'] })),
        ...ev.monstros.map((x) => { const tem = +p.bestiario?.[`fantasia:${x.id}`] || 0, n = metas.filter((m) => tem >= m).length; return { id: x.id, nome: x.nome, img: imgMonstro(x.id), tier: n ? ETAPAS_TROFEU[n - 1] : 'bloqueado', tem, meta: n < 3 ? metas[n] : 0, unidade: 'abates', linhas: ['os abates continuam no evento do ano seguinte'] }; }),
      ] })).filter((g) => Date.now() >= g.abre || g.itens.some((x) => x.tem > 0));
      return evs.length ? evs : { falta: 'nenhum evento com troféus por enquanto' };
    }
    function renderJanelaTrofeus() {
      if (!janelaTrof) return;
      const corpo = janelaTrof.raiz.querySelector('[data-jt="corpo"]'); if (!corpo) return;
      if (!lendoColecaoJogo && (!colecaoJogo || Date.now() - colecaoJogo.em > 30000)) atualizarColecaoConq(); // a cada 30 s com a janela aberta
      const aba = ABAS_TROF.find((a) => a.id === abaTrof), grupos = trofeusDaAba(abaTrof);
      const imagem = (x) => (x.img ? `<img src="${esc(urlJogo(x.img))}" alt="" loading="lazy">` : '');
      const desenho = (x) => (x.forma === 'area' ? `<img class="es ${x.tier}" src="${esc(urlJogo(x.img))}" alt="" loading="lazy">`
        : x.forma === 'dungeon' ? `<span class="dg ${x.modo}"><i class="b1"></i><i class="b2">${imagem(x)}</i>${x.tier === 'bloqueado' ? '<u>?</u>' : ''}</span>`
          : `<span class="pl ${x.tier}${x.forma === 'esp' ? ' esp' : ''}"><span class="m"><span class="f">${imagem(x)}</span></span></span>`);
      const barra = (x) => (x.meta && x.tier !== 'ouro' ? `<span class="bar"><i style="width:${Math.min(100, (x.tem / x.meta) * 100)}%"></i></span>` : '');
      const conta = (x) => (x.meta && x.tier !== 'ouro' ? `${fmt(x.tem)}/${fmt(x.meta)}` : x.forma === 'dungeon' ? (x.etapa || 'sem vitória') : '✓ completo');
      const cartao = (x) => `<button type="button" class="cd${x.tier === 'bloqueado' ? ' falta' : ''}" data-jt-ver="${esc(x.id)}" title="${esc(x.nome)}">${desenho(x)}<span class="n">${esc(x.nome)}</span>${barra(x)}<span class="p">${conta(x)}</span></button>`;
      let html = '';
      if (grupos.falta) html = `<div class="st">${grupos.falta}</div>`;
      else {
        const base = abaTrof === 'areas' ? grupos.filter((g) => g.itens[0].cacou) : grupos; // o jogo conta as áreas em que você já caçou
        const todos = grupos.flatMap((g) => g.itens), contados = base.flatMap((g) => g.itens), ganhos = contados.filter((x) => x.tier !== 'bloqueado');
        const porCor = ['bestiario', 'colecao', 'chefes', 'eventos'].includes(abaTrof) ? ` · 🥇 ${ganhos.filter((x) => x.tier === 'ouro').length} · 🥈 ${ganhos.filter((x) => x.tier === 'prata').length} · 🥉 ${ganhos.filter((x) => x.tier === 'bronze').length}` : '';
        html += `<div class="st" style="font-size:12px;opacity:1"><b style="color:#ffd36b">${ganhos.length} de ${contados.length}</b> troféus${porCor}</div><div class="st">${esc(aba.dica)}</div>`;
        const ab = trofAberto && todos.find((x) => x.id === trofAberto);
        if (ab) {
          const etapa = ab.etapa || (ab.forma === 'area' ? (ab.tier === 'ouro' ? 'Troféu ganho' : 'Falta completar') : { bronze: 'Bronze', prata: 'Prata', ouro: 'Ouro', bloqueado: 'Sem troféu' }[ab.tier]);
          html += `<div class="dt">${desenho(ab)}<div class="i"><b>${esc(ab.nome)}</b>${esc(etapa)}${ab.unidade ? `<br>${ab.meta && ab.tier !== 'ouro' ? `${fmt(ab.tem)} de ${fmt(ab.meta)} ${ab.unidade}${ab.forma === 'area' ? '' : ` para o próximo (${PROX_TIER[ab.tier].toLowerCase()})`}` : `${fmt(ab.tem)} ${ab.unidade}`}` : ''}${barra(ab)}${ab.linhas.filter(Boolean).map((l) => `<br><span style="opacity:.8">${esc(l)}</span>`).join('')}</div><button class="x" data-jt="soltar" title="Fechar o detalhe">✕</button></div>`;
          const faltam = ab.partes?.filter((x) => x.tier !== 'ouro');
          if (faltam?.length) html += `<h4><span>Falta para o troféu de ${esc(ab.nome)}</span><b>${faltam.length}</b></h4><div class="gd">${faltam.map((x) => cartao(x).replace(/ data-jt-ver="[^"]*"/, '').replace('<button type="button"', '<span').replace(/<\/button>$/, '</span>')).join('')}</div>`;
        }
        html += `<div class="fl">${[['todos', 'Todos'], ['ganhos', 'Conquistados'], ['faltam', 'Faltam']].map(([k, n]) => `<button data-jt-f="${k}" class="${filtroTrof === k ? 'on' : ''}">${n}</button>`).join('')}<button data-jt="jogo" title="Abre esta tela no jogo">↗ abrir no jogo</button></div>`;
        let lista = '';
        for (const g of grupos) {
          const itens = g.itens.filter((x) => filtroTrof === 'todos' || (filtroTrof === 'ganhos') === (x.tier !== 'bloqueado')); if (!itens.length) continue;
          lista += (g.titulo ? `<h4><span>${esc(g.titulo)}</span><b>${g.itens.filter((x) => x.tier !== 'bloqueado').length}/${g.itens.length}</b></h4>` : '<div style="height:8px"></div>') + `<div class="gd">${itens.map(cartao).join('')}</div>`;
        }
        html += lista || '<div class="st">nada com esse filtro</div>';
      }
      if (html + abaTrof === desenhouTrof) return; desenhouTrof = html + abaTrof;
      for (const b of janelaTrof.raiz.querySelectorAll('[data-jt-aba]')) b.classList.toggle('on', b.dataset.jtAba === abaTrof);
      corpo.innerHTML = html;
    }

    // ---------- pausar, horário, derrotas, avisos, estatísticas e backup ----------
    function foraDoHorario() {
      if (!CONFIG.horarioAtivo) return false;
      const agora = new Date(); const m = agora.getHours() * 60 + agora.getMinutes();
      const [hi, mi] = String(CONFIG.horarioInicio).split(':').map(Number);
      const [hf, mf] = String(CONFIG.horarioFim).split(':').map(Number);
      const ini = hi * 60 + mi, fim = hf * 60 + mf;
      if (ini === fim || Number.isNaN(ini) || Number.isNaN(fim)) return false;
      return ini < fim ? !(m >= ini && m < fim) : !(m >= ini || m < fim); // aceita horário que vira a noite (ex.: 22h às 6h)
    }
    function avisar(titulo, texto) {
      console.log('[bot-calibia]', titulo, '·', texto);
      try { if (CONFIG.notificar && window.Notification && Notification.permission === 'granted') new Notification(titulo, { body: texto, icon: IMG_CALIBIA }); } catch {}
    }
    function masmorraEmPausa(id) { const d = derrotasDung[id]; return !!(d?.ate && Date.now() < d.ate); }
    function aposDerrota(id, modo) {
      const nome = dungeonsConhecidas.find((d) => d.id === id)?.nome || id;
      const MODOS = ['normal', 'dificil', 'pesadelo'], NOMES = ['Normal', 'Difícil', 'Pesadelo'];
      const i = MODOS.indexOf(modo), partes = [];
      if (CONFIG.descerAposDerrota && i > 0) {
        masmorraModos[id] = MODOS[i - 1];
        if (id === CONFIG.masmorraId) masmorraModo = MODOS[i - 1];
        partes.push(`desci para o ${NOMES[i - 1]}`);
      }
      if (CONFIG.pausaAposDerrotaMin > 0) {
        derrotasDung[id] = { ate: Date.now() + CONFIG.pausaAposDerrotaMin * 60000, modo };
        partes.push(`pulo ela por ${CONFIG.pausaAposDerrotaMin} min`);
      }
      const txt = partes.join(' e ') || 'continuo tentando';
      persistir();
      status(`masmorra: derrota na ${nome} · ${txt}`);
      avisar('⚔️ Derrota na masmorra', `${nome} (${NOMES[i] || modo}): ${txt}`);
    }
    // o jogo sumiu da tela por 1 min (sessão encerrada, desconectado…)
    let semJogoDesde = 0, avisouSemJogo = false;
    function vigiarSessao() {
      if (g('aba-mochila')) { semJogoDesde = 0; avisouSemJogo = false; return; }
      if (!semJogoDesde) semJogoDesde = Date.now();
      if (!avisouSemJogo && Date.now() - semJogoDesde > 60000) { avisouSemJogo = true; avisar('Calibia', 'O jogo saiu da tela: a sessão pode ter sido encerrada ou a conexão caiu.'); }
    }
    // estatísticas por dia (o que o bot fez) + taxas da caça lidas do jogo
    const CAMPOS_HIST = ['baus', 'vendidos', 'ouro', 'anunciados', 'oficina', 'equipados', 'guardados', 'espolios', 'marcas', 'doados', 'masmorras', 'vitorias', 'derrotas', 'chefes', 'chaves'];
    const fotoHist = Object.fromEntries(CAMPOS_HIST.map((k) => [k, stats[k]]));
    const hoje = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    let taxasCaca = null;
    function lerTaxasDoJogo() {
      const t = $$('.tela__conteudo').filter(visivel).map((e) => e.innerText).join('\n');
      const xph = t.match(/EXP\/h:\s*([\d.]+)/); if (!xph) return null;
      const tempo = (t.match(/Tempo:\s*([\d:]+)/) || [])[1] || '';
      const ouro = t.match(/Ouro:\s*\+([\d.]+)/);
      const seg = tempo.split(':').map(Number).reduce((s, x) => s * 60 + x, 0);
      return { xph: numero(xph[1]), ouroh: ouro && seg >= 60 ? Math.round(numero(ouro[1]) / (seg / 3600)) : null };
    }
    function registrarHistorico() {
      const dia = (historico[hoje()] ||= {}); let mudou = false;
      for (const k of CAMPOS_HIST) { const d = stats[k] - fotoHist[k]; if (d > 0) { dia[k] = (dia[k] || 0) + d; mudou = true; } fotoHist[k] = stats[k]; }
      taxasCaca = lerTaxasDoJogo();
      if (taxasCaca && taxasCaca.xph > (dia.xph || 0)) { dia.xph = taxasCaca.xph; mudou = true; }
      const dias = Object.keys(historico).sort(); while (dias.length > 30) delete historico[dias.shift()];
      if (mudou) persistir();
    }
    // ⏱️ Esta sessão: desde que o bot carregou (ou desde o ↺). Ouro, XP, nível e marcas do herói pelo servidor + o que o bot fez.
    let sessao = { desde: Date.now(), bot: Object.fromEntries(CAMPOS_HIST.map((k) => [k, stats[k] || 0])), heroi: null, agora: null };
    async function lerHeroiDaSessao() {
      const p = (await lerEstadoDoJogo(60000).catch(() => null))?.personagem; if (!p) return;
      const h = { ouro: +p.ouro || 0, xp: +p.xp || 0, nivel: +p.nivel || 0, marcas: +p.marcas || 0, quando: Date.now() };
      if (!sessao.heroi) sessao.heroi = h;
      sessao.agora = h;
    }
    function zerarSessao() { sessao = { desde: Date.now(), bot: Object.fromEntries(CAMPOS_HIST.map((k) => [k, stats[k] || 0])), heroi: null, agora: null }; lerHeroiDaSessao().then(() => { desenhouEst = ''; renderJanelaEst(); }); status('⏱️ sessão recomeçada'); }
    const duracao = (ms) => { const m = Math.max(0, Math.floor(ms / 60000)), h = Math.floor(m / 60); return h ? `${h} h ${m % 60} min` : `${m} min`; };
    function htmlSessao() {
      const ms = Date.now() - sessao.desde, horas = ms / 3600000, h0 = sessao.heroi, h1 = sessao.agora;
      const porHora = (v) => (horas >= 0.1 ? ` <small>(${v >= 0 ? '+' : ''}${fmt(Math.round(v / horas))}/h)</small>` : '');
      const sinal = (v) => (v > 0 ? '+' : '') + fmt(v);
      const lin = [];
      if (h0 && h1) {
        const dx = h1.xp - h0.xp, dOuro = h1.ouro - h0.ouro, dNv = h1.nivel - h0.nivel, dMarcas = h1.marcas - h0.marcas;
        lin.push(['💰 Ouro do herói', sinal(dOuro) + porHora(dOuro), 'Diferença no ouro do herói: o que entrou (caça, vendas) menos o que saiu (poções, encantos…).']);
        if (dx >= 0) lin.push(['✨ XP', sinal(dx) + porHora(dx), '']);
        lin.push(['⭐ Nível', dNv ? `${h0.nivel} → ${h1.nivel} (+${dNv})` : `${h1.nivel} (igual)`, '']);
        if (dMarcas) lin.push(['🏅 Marcas', sinal(dMarcas), '']);
      }
      const d = (k) => (stats[k] || 0) - (sessao.bot[k] || 0);
      const BOT = [['baus', '🎁 Baús abertos'], ['vendidos', '🛒 Itens vendidos'], ['ouro', '🪙 Ouro das vendas'], ['espolios', '🐾 Espólios vendidos'], ['anunciados', '📢 Anunciados no Mercado'], ['equipados', '🛡️ Equipou'], ['guardados', '👘 Entregues no guarda-roupa'], ['oficina', '🔨 Ferreiro'], ['chefes', '👹 Chefes vencidos'], ['chaves', '🔑 Chaves'], ['doados', '🎗️ Doados']];
      for (const [k, n] of BOT) if (d(k)) lin.push([n, fmt(d(k)) + (k === 'ouro' ? porHora(d(k)) : ''), '']);
      if (d('vitorias') || d('derrotas')) lin.push(['🏰 Masmorras', `${fmt(d('vitorias'))} vitória${d('vitorias') === 1 ? '' : 's'} · ${fmt(d('derrotas'))} derrota${d('derrotas') === 1 ? '' : 's'}`, '']);
      const quando = new Date(sessao.desde).toLocaleTimeString('pt-BR').slice(0, 5);
      return `<div class="ses"><div class="lin" style="margin:0 0 4px"><span>⏱️ <b style="color:#f3e9d2">Esta sessão</b> · desde ${quando} (${duracao(ms)})</span><button class="x" data-je="zerar" title="Recomeçar a contagem agora">↺</button></div>`
        + (lin.length ? lin.map(([n, v, t]) => `<div class="sl"${t ? ` title="${esc(t)}"` : ''}><span>${n}</span><b>${v}</b></div>`).join('') : '<div class="st" style="margin:0">lendo o herói…</div>')
        + `${h0 ? '' : '<div class="st" style="margin:2px 0 0">O ouro e a XP aparecem assim que o servidor responder.</div>'}</div>`;
    }
    let janelaEst = null, desenhouEst = '', estMetrica = 'xph', estDias = 7;
    const HTML_JANELA_EST = `<style>.je{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.je h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.je .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.je .lin{display:flex;justify-content:space-between;gap:8px;margin:4px 0 8px;font-size:12px}.je .lin b{color:#ffd36b}.je table{width:100%;border-collapse:collapse;font-size:11px}.je th,.je td{padding:3px 4px;text-align:right;border-bottom:1px solid #8a6a2f44;white-space:nowrap}.je th:first-child,.je td:first-child{text-align:left}.je th{color:#c9b48a;font-weight:600}.je tr.tot td{color:#ffd36b;font-weight:700;border-top:1px solid #8a6a2f}.je .st{margin-top:6px;font-size:11px;opacity:.7}.je .ctl{display:flex;gap:6px;margin:2px 0 6px}.je select{background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;font-size:12px;padding:3px 6px}.je .gr{display:flex;align-items:flex-end;gap:3px;height:130px;margin:4px 0 4px;padding:6px 6px 2px;background:#1a140e;border-radius:8px}.je .gr .b{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:0}.je .gr .b i{display:block;width:100%;max-width:34px;background:linear-gradient(#ffd36b,#c9a04a);border-radius:3px 3px 0 0;min-height:1px}.je .gr .b.hj i{background:linear-gradient(#9fe3a5,#4fa35a)}.je .gr .b em{font-size:9px;font-style:normal;color:#ffd36b;white-space:nowrap}.je .gr .b span{font-size:9px;opacity:.65;margin-top:2px;white-space:nowrap}.je .med{font-size:11px;color:#c9b48a;margin-bottom:8px}.je .ses{background:#1a140e;border:1px solid #8a6a2f66;border-radius:8px;padding:6px 8px;margin:2px 0 10px}.je .sl{display:flex;justify-content:space-between;gap:8px;font-size:12px;padding:1px 0}.je .sl b{color:#ffd36b;font-weight:600}.je .sl small{color:#c9b48a;font-weight:400}</style>
      <div class="je"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_CALIBIA}" alt="" style="width:22px;height:22px;image-rendering:pixelated">📊 Estatísticas</span><button class="x" data-je="fechar" title="Fechar">✕</button></h3><div data-je="sessao"></div><div class="lin"><span>Caça agora (do jogo)</span><b data-je="agora">—</b></div><div class="ctl"><select data-je="metrica"><option value="xph">XP/h (máx. do dia)</option><option value="ouro">Ouro das vendas</option><option value="vendidos">Itens vendidos</option><option value="baus">Baús abertos</option><option value="espolios">Espólios vendidos</option><option value="marcas">Marcas</option><option value="chefes">Chefes vencidos</option><option value="vitorias">Masmorras vencidas</option></select><select data-je="periodo"><option value="7">7 dias</option><option value="14">14 dias</option><option value="30">30 dias</option></select></div><div class="gr" data-je="grafico"></div><div class="med" data-je="media"></div><div data-je="tabela"></div><div class="st">O que o bot fez em cada dia. Guarda até 30 dias.</div></div>`;
    async function abrirJanelaEst() {
      if (janelaEst) { janelaEst.win?.focus(); return; }
      registrarHistorico();
      janelaEst = await criarJanela('bot-calibia-janela-est', 520, 520, HTML_JANELA_EST, () => { janelaEst = null; });
      janelaEst.raiz.addEventListener('click', (e) => { if (e.target.closest('[data-je="fechar"]')) fecharJanelaEst(); else if (e.target.closest('[data-je="zerar"]')) zerarSessao(); });
      janelaEst.raiz.addEventListener('change', (e) => { const sel = e.target.closest('select[data-je]'); if (!sel) return; if (sel.dataset.je === 'metrica') estMetrica = sel.value; else estDias = +sel.value; desenhouEst = ''; renderJanelaEst(); });
      janelaEst.raiz.querySelector('[data-je="metrica"]').value = estMetrica; janelaEst.raiz.querySelector('[data-je="periodo"]').value = String(estDias);
      desenhouEst = ''; renderJanelaEst();
    }
    // ---------- ℹ️ Janela de informações: área, motivo da caça, evento, Chefe do Mundo, online, ouro e coroas ----------
    // ---------- 📜 janela do histórico ----------
    let janelaLog = null, logDesenhado = '';
    const escLog = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const HTML_JANELA_LOG = `<style>
    .jl{font:12px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:0 12px 12px;box-sizing:border-box;min-height:100%}
    .jl h3{margin:0 -12px 6px;padding:10px 12px 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move;border-bottom:1px solid #8a6a2f55}
    .jl .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
    .jl .lista{max-height:360px;overflow:auto}
    .jl .ln{display:flex;gap:8px;padding:3px 0;border-bottom:1px solid #8a6a2f22;user-select:text}
    .jl .ln b{color:#ffd36b;font-weight:400;white-space:nowrap;font-variant-numeric:tabular-nums}
    .jl .ln small{opacity:.6;white-space:nowrap}
    .jl .dica{font-size:11px;opacity:.7;margin-top:6px}
    </style><div class="jl"><h3><span>📜 Histórico · ${escLog(NOME_HEROI || 'Bot Calibia')}</span><span><button class="x" data-jl="copiar" title="Copiar o histórico">📋</button><button class="x" data-jl="fechar" title="Fechar">✕</button></span></h3><div class="lista" data-jl="lista"></div><div class="dica">As últimas 50 mensagens do bot, a mais nova em cima. Ficam guardadas neste navegador, mesmo depois de recarregar a página.</div></div>`;
    const horaLog = (q) => { const d = new Date(q), hoje = d.toDateString() === new Date().toDateString(); return (hoje ? '' : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' ') + d.toLocaleTimeString('pt-BR'); };
    const textoLog = () => logStatus.slice().reverse().map((x) => `${horaLog(x.q)} · ${x.t}${x.n > 1 ? ` (×${x.n})` : ''}`).join('\n');
    function renderJanelaLog() {
      if (!janelaLog) return;
      const chave = logStatus.length + '|' + (logStatus[logStatus.length - 1]?.q || 0);
      if (chave === logDesenhado) return;
      logDesenhado = chave;
      const lista = janelaLog.raiz.querySelector('[data-jl="lista"]');
      lista.innerHTML = logStatus.length ? logStatus.slice().reverse().map((x) => `<div class="ln"><b>${horaLog(x.q)}</b><span>${escLog(x.t)}${x.n > 1 ? ` <small>×${x.n}</small>` : ''}</span></div>`).join('') : '<div class="dica">Nenhuma mensagem ainda.</div>';
    }
    async function abrirJanelaLog() {
      if (janelaLog) { fecharJanelaLog(); return; } // 📜 abre e fecha
      janelaLog = await criarJanela('bot-calibia-janela-log', 420, 440, HTML_JANELA_LOG, () => { janelaLog = null; }, { naPagina: true });
      logDesenhado = '';
      janelaLog.raiz.addEventListener('click', async (e) => {
        if (e.target.closest('[data-jl="fechar"]')) fecharJanelaLog();
        else if (e.target.closest('[data-jl="copiar"]')) { try { await navigator.clipboard.writeText(textoLog()); status('histórico copiado'); } catch { status('não deu para copiar o histórico'); } }
      });
      renderJanelaLog();
    }
    function fecharJanelaLog() { if (!janelaLog) return; janelaLog.raiz.remove(); janelaLog = null; }
    el('.bc-log').addEventListener('click', () => abrirJanelaLog());
    el('.bc-status').style.cursor = 'pointer'; el('.bc-status').title = 'Ver o histórico (📜)';
    el('.bc-status').addEventListener('click', () => { if (!janelaLog) abrirJanelaLog(); });

    let janelaInfo = null, infoLidaEm = 0, lendoInfo = false;
    const HTML_JANELA_INFO = `<style>
    .ji{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:0 12px 12px;box-sizing:border-box;min-height:100%}
    .ji h3{margin:0 -12px 6px;padding:10px 12px 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move;border-bottom:1px solid #8a6a2f55}
    .ji .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
    .ji .bc-linha{display:flex;justify-content:space-between;gap:10px;margin-top:6px}
    .ji .bc-linha b{color:#ffd36b;text-align:right}
    .ji .bc-dica{font-size:11px;opacity:.7}
    </style><div class="ji"><h3><span>ℹ️ Informações · ${esc(NOME_HEROI || 'Bot Calibia')}</span><span><button class="x" data-ji="ler" title="Ler ouro e coroas agora">↻</button><button class="x" data-ji="fechar" title="Fechar">✕</button></span></h3><div data-ji="slot"></div></div>`;
    // ⭐ VIP (premium do jogo): { ativo, desde, ate } em milissegundos
    function textoVip(pr) {
      if (!pr || typeof pr !== 'object' || !(+pr.ate > 0)) return null;
      const ate = new Date(+pr.ate), dia = ate.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }), hora = ate.toLocaleTimeString('pt-BR').slice(0, 5);
      const falta = +pr.ate - Date.now();
      if (!pr.ativo || falta <= 0) return { texto: `sem VIP (acabou em ${dia})`, dica: `O VIP acabou em ${dia} às ${hora}.` };
      const dias = Math.floor(falta / 86400000), horas = Math.floor((falta % 86400000) / 3600000);
      const quanto = dias > 0 ? `${dias} dia${dias > 1 ? 's' : ''}${horas ? ` e ${horas} h` : ''}` : horas > 0 ? `${horas} h` : `${Math.max(1, Math.round(falta / 60000))} min`;
      return { texto: `${quanto} (até ${dia})`, dica: `O VIP vai até ${dia} às ${hora}.` };
    }
    // 💎 encantos: valem numa área e num chefe escolhidos no Ancião. O bot pode acompanhar a área de caça e o contrato.
    const nomeChefeId = (id) => nomesJogo?.[id] || String(id || '').replace(/-/g, ' ').replace(/\b\w/g, (x) => x.toUpperCase());
    const chefeDoContrato = (p) => Object.entries(p?.chefes || {}).find(([, c]) => c?.contrato)?.[0] || null;
    const areaIdPorNome = (nome) => catalogoJogo?.areas?.find((a) => a.nome === nome)?.id || null;
    function textoEncanto(p) {
      const en = p?.encantos;
      if (!en) return null;
      const usados = Object.values(en.pontos || {}).reduce((a, v) => a + (+v || 0), 0);
      const aNome = en.area ? (nomeDaArea(en.area) || en.area) : 'nenhuma';
      const aqui = estaCacando() ? lugarAtual() : '';
      const okArea = !aqui || !en.area || nomeDaArea(en.area) === aqui;
      const ctr = chefeDoContrato(p), okChefe = !ctr || en.chefe === ctr;
      let texto = aNome + (aqui ? (okArea ? ' ✓' : ` ⚠️ (caçando em ${aqui})`) : '');
      if (en.chefe || ctr) texto += ` · chefe: ${en.chefe ? nomeChefeId(en.chefe) : 'nenhum'}${ctr ? (okChefe ? ' ✓' : ` ⚠️ (contrato: ${nomeChefeId(ctr)})`) : ''}`;
      if (!usados) texto += ' · sem pontos usados';
      const dica = `Encantos (${usados} pontos) valem na área «${aNome}»${en.chefe ? ` e no chefe ${nomeChefeId(en.chefe)}` : ''}. ✓ = certo para onde você está caçando / o contrato ativo. ${CONFIG.encantoArea || CONFIG.encantoChefe ? 'O bot troca sozinho (⚙️ → Caça → Encantos).' : 'Ligue em ⚙️ → Caça → Encantos para o bot trocar sozinho.'}`;
      return { texto, dica, ok: okArea && okChefe };
    }
    let encantoVistoEm = 0, trocandoEncanto = false, encantoFalhou = { alvo: '', ate: 0 }, encantoLugar = { nome: '', desde: 0 };
    function vigiarEncanto() {
      if (!CONFIG.encantoArea && !CONFIG.encantoChefe) return;
      const aqui = estaCacando() ? lugarAtual() : '';
      if (aqui !== encantoLugar.nome) encantoLugar = { nome: aqui, desde: Date.now() };
      if (trocandoEncanto || Date.now() - encantoVistoEm < 20000) return;
      encantoVistoEm = Date.now();
      acertarEncanto().catch((e) => status('💎 encanto: ' + e.message));
    }
    async function acertarEncanto() {
      trocandoEncanto = true;
      try {
        await Promise.all([lerCatalogo().catch(() => null), nomesDoJogo()]);
        const j = await lerEstadoDoJogo(30000), p = j?.personagem, en = p?.encantos, id = idPersonagem();
        if (!en || !id || !Object.values(en.pontos || {}).some((v) => +v > 0)) return; // sem pontos usados: trocar não muda nada
        let area = en.area ?? null, chefe = en.chefe ?? null;
        if (CONFIG.encantoArea && encantoLugar.nome && Date.now() - encantoLugar.desde > 60000) area = areaIdPorNome(encantoLugar.nome) || area; // 1 min na área (evita pagar por passagem)
        if (CONFIG.encantoChefe) chefe = chefeDoContrato(p) || chefe;
        if (area === (en.area ?? null) && chefe === (en.chefe ?? null)) return;
        const alvo = `${area}|${chefe}`;
        if (encantoFalhou.alvo === alvo && Date.now() < encantoFalhou.ate) return; // o jogo recusou há pouco: espera
        const antes = { ouro: +p.ouro || 0, marcas: +p.marcas || 0 };
        const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/encantos`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify({ pontos: en.pontos, area, chefe }) });
        const resp = await r.json().catch(() => null);
        const oque = [area !== (en.area ?? null) ? `área → ${nomeDaArea(area) || area}` : '', chefe !== (en.chefe ?? null) ? `chefe → ${nomeChefeId(chefe)}` : ''].filter(Boolean).join(' · ');
        if (!r.ok) {
          encantoFalhou = { alvo, ate: Date.now() + 30 * 60000 };
          status(`💎 encanto: o jogo recusou trocar (${oque})${resp?.error?.message ? `: ${resp.error.message}` : ''} — tenta de novo em 30 min`);
          return;
        }
        estadoJogo = null;
        const depois = (await lerEstadoDoJogo(0))?.personagem;
        const gOuro = depois ? antes.ouro - (+depois.ouro || 0) : 0, gMarcas = depois ? antes.marcas - (+depois.marcas || 0) : 0;
        const custo = [gOuro > 0 ? `${fmt(gOuro)} ouro` : '', gMarcas > 0 ? `${fmt(gMarcas)} marcas` : ''].filter(Boolean).join(' e ');
        status(`💎 encanto: ${oque}${custo ? ` (custou ${custo})` : ' (grátis)'}`);
        infoLidaEm = 0; // o ℹ️ mostra na hora
      } finally { trocandoEncanto = false; }
    }
    async function lerOuroECoroas(forcar) { // pelas consultas do jogo (só leitura); se não der, fica o último valor
      if (lendoInfo || (!forcar && Date.now() - infoLidaEm < 30000)) return;
      lendoInfo = true; infoLidaEm = Date.now();
      try {
        const [est, loja] = await Promise.all([lerEstadoDoJogo(forcar ? 0 : 15000).catch(() => null), lerJson('/api/v1/loja').catch(() => null), lerCatalogo().catch(() => null)]);
        const ouro = est?.personagem?.ouro, coroas = loja?.coroas;
        if (typeof ouro === 'number') el('[data-v2="ouroHeroi"]').textContent = fmt(ouro);
        if (typeof coroas === 'number') el('[data-v2="coroas"]').textContent = fmt(coroas);
        const vip = textoVip(est?.personagem?.premium); if (vip) { const b = el('[data-v2="vip"]'); b.textContent = vip.texto; b.title = vip.dica; }
        const ec = textoEncanto(est?.personagem); if (ec) { const b = el('[data-v2="encanto"]'); b.textContent = ec.texto; b.title = ec.dica; b.style.color = ec.ok ? '' : '#ff9d6b'; }
        el('[data-v2="infoQuando"]').textContent = `Ouro, coroas e VIP lidos às ${new Date().toLocaleTimeString().slice(0, 5)}${typeof ouro === 'number' && typeof coroas === 'number' ? '' : ' (alguma consulta não respondeu)'} · atualiza a cada 30 s com a janela aberta.`;
      } finally { lendoInfo = false; }
    }
    async function abrirJanelaInfo() {
      if (janelaInfo) { fecharJanelaInfo(); return; } // ℹ️ abre e fecha
      janelaInfo = await criarJanela('bot-calibia-janela-info', 340, 300, HTML_JANELA_INFO, () => { janelaInfo = null; }, { naPagina: true, alturaLivre: true, preencher: (r) => r.querySelector('[data-ji="slot"]').appendChild(infoBloco) });
      janelaInfo.raiz.addEventListener('click', (e) => {
        if (e.target.closest('[data-ji="fechar"]')) fecharJanelaInfo();
        else if (e.target.closest('[data-ji="ler"]')) lerOuroECoroas(true);
      });
      render(); lerOuroECoroas(true);
    }
    function fecharJanelaInfo() { if (!janelaInfo) return; infoBloco.remove(); janelaInfo.raiz.remove(); janelaInfo = null; }
    function renderJanelaInfo() { if (janelaInfo) lerOuroECoroas(false); }
    el('.bc-info').addEventListener('click', () => abrirJanelaInfo());
    function fecharJanelaEst() { if (!janelaEst) return; if (janelaEst.win) janelaEst.win.close(); else janelaEst.raiz.remove(); janelaEst = null; }
    function renderJanelaEst() {
      if (!janelaEst) return;
      const q = (k) => janelaEst.raiz.querySelector(`[data-je="${k}"]`); if (!q('tabela')) return;
      { const hs = htmlSessao(), sz = q('sessao'); if (sz && sz.dataset.h !== hs) { sz.dataset.h = hs; sz.innerHTML = hs; } }
      if (Date.now() - (sessao.agora?.quando || 0) > 60000 && !sessao.lendo) { sessao.lendo = true; lerHeroiDaSessao().finally(() => { sessao.lendo = false; }); }
      q('agora').textContent = taxasCaca ? `${fmt(taxasCaca.xph)} XP/h${taxasCaca.ouroh != null ? ` · ${fmt(taxasCaca.ouroh)} ouro/h` : ''}` : 'não está caçando';
      const dias = Object.keys(historico).sort().reverse().slice(0, estDias);
      const chave = estMetrica + estDias + JSON.stringify(dias.map((d) => [d, historico[d]])); if (chave === desenhouEst) return; desenhouEst = chave;
      { // gráfico do dia mais antigo para o mais novo
        const ds = [...dias].reverse(), val = (d) => historico[d][estMetrica] || 0, max = Math.max(1, ...ds.map(val));
        q('grafico').innerHTML = ds.length ? ds.map((d) => `<div class="b${d === hoje() ? ' hj' : ''}" title="${d.slice(8, 10)}/${d.slice(5, 7)}: ${fmt(val(d))}"><em>${val(d) ? (val(d) >= 10000 ? Math.round(val(d) / 1000) + 'k' : fmt(val(d))) : ''}</em><i style="height:${Math.round(val(d) / max * 100)}%"></i><span>${d.slice(8, 10)}/${d.slice(5, 7)}</span></div>`).join('') : '';
        const comDado = ds.filter((d) => val(d) > 0); q('media').textContent = comDado.length ? `média nos dias com dado: ${fmt(Math.round(comDado.reduce((t, d) => t + val(d), 0) / comDado.length))} · melhor dia: ${fmt(max)}` : '';
      }
      const COLS = [['baus', 'Baús'], ['vendidos', 'Itens'], ['ouro', 'Ouro'], ['anunciados', 'Mercado'], ['oficina', 'Ferreiro'], ['equipados', 'Equipou'], ['espolios', 'Espólios'], ['marcas', 'Marcas'], ['masm', 'Masm. V/D'], ['chefes', 'Chefes'], ['chaves', 'Chaves'], ['xph', 'XP/h máx']];
      const cel = (d, k) => (k === 'masm' ? `${fmt(d.vitorias || 0)}/${fmt(d.derrotas || 0)}` : fmt(d[k] || 0));
      const tot = {}; for (const d of dias) for (const k of CAMPOS_HIST) tot[k] = (tot[k] || 0) + (historico[d][k] || 0);
      tot.xph = Math.max(0, ...dias.map((d) => historico[d].xph || 0));
      let html = `<table><tr><th>Dia</th>${COLS.map(([, n]) => `<th>${n}</th>`).join('')}</tr>`;
      for (const d of dias) html += `<tr><td>${d.slice(8, 10)}/${d.slice(5, 7)}${d === hoje() ? ' (hoje)' : ''}</td>${COLS.map(([k]) => `<td>${cel(historico[d], k)}</td>`).join('')}</tr>`;
      if (dias.length > 1) html += `<tr class="tot"><td>Total</td>${COLS.map(([k]) => `<td>${cel(tot, k)}</td>`).join('')}</tr>`;
      q('tabela').innerHTML = dias.length ? html + '</table>' : '<div class="st">ainda sem dados — aparecem conforme o bot trabalha</div>';
    }
    // tudo que roda a cada segundo
    let tickExtras = 0;
    let trocouHeroi = false;
    function extrasTick() {
      const nomeAgora = ((document.querySelector('.cabecalho__info')?.innerText || '').trim().split(/\s+/)[0] || '').replace(/[^\wÀ-ÿ-]/g, '');
      if (NOME_HEROI && nomeAgora && nomeAgora !== NOME_HEROI && !trocouHeroi) { trocouHeroi = true; api.parar(); status(`personagem trocado (${nomeAgora}): recarregue a página (F5) para o bot usar as configurações dele`); avisar('Bot Calibia', `Personagem trocado para ${nomeAgora}: recarregue a página.`); }
      if (trocouHeroi) return;
      naCidadeDesde = estaNaCidade() ? (naCidadeDesde || Date.now()) : 0;
      vigiarSessao();
      if (++tickExtras % 10 === 0) { registrarHistorico(); aplicarCantosCaca(); }
      const fora = foraDoHorario();
      painel.classList.toggle('bc-pausado', pausado || fora);
      const bp = el('.bc-pausa'), ic = pausado ? '▶️' : '⏸️';
      if (bp.textContent !== ic) { bp.textContent = ic; bp.title = pausado ? 'Retomar as tarefas' : 'Pausar todas as tarefas'; }
      const aviso = pausado ? '⏸️ PAUSADO — nada roda até você retomar' : fora ? `🌙 Fora do horário (${CONFIG.horarioInicio} às ${CONFIG.horarioFim})` : '';
      const av = el('.bc-aviso'); if (av.textContent !== aviso) { av.textContent = aviso; av.style.display = aviso ? '' : 'none'; }
      renderJanelaEst();
    }
    el('.bc-pausa').addEventListener('click', () => {
      pausado = !pausado; persistir();
      status(pausado ? 'tudo pausado (a tarefa em andamento termina)' : 'tarefas retomadas');
      if (!pausado) for (const t of Object.values(tarefas)) if (t.ligada && t.proxima && t.proxima < Date.now()) t.proxima = Date.now() + 3000;
    });
    el('.bc-est').addEventListener('click', () => abrirJanelaEst());
    painel.querySelector('[data-cfg="notificar"]').addEventListener('change', async (e) => {
      if (!e.target.checked) return;
      if (!window.Notification) { status('este navegador não mostra notificações'); return; }
      const p = await Notification.requestPermission();
      if (p !== 'granted') { e.target.checked = false; CONFIG.notificar = false; delete configSalva.notificar; persistir(); status('as notificações foram bloqueadas no navegador'); }
      else avisar('🔔 Bot Calibia', 'As notificações estão ligadas.');
    });
    el('[data-a="cfg-exportar"]').addEventListener('click', async () => {
      persistir();
      let txt = localStorage.getItem(CHAVE) || '{}';
      try { const o = JSON.parse(txt); o._heroi = NOME_HEROI; o._quando = new Date().toISOString(); txt = JSON.stringify(o); } catch {}
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = `bot-calibia-backup-${hoje()}.json`; document.body.appendChild(a); a.click(); a.remove(); } catch {}
      try { await navigator.clipboard.writeText(txt); status('backup baixado e copiado'); } catch { status('backup baixado'); }
    });
    const CHAVES_DE_CONFIG = ['config', 'ligados', 'raridades', 'venderChave', 'venderQualidade', 'masmorraModo', 'chefesMarcados', 'masmorrasChave', 'masmorrasEntrar', 'masmorraModos', 'areaCaca', 'pos', 'posTom', 'posChefes', 'posChaves', 'posMasmorras', 'posConq', 'posAcomp', 'posChat', 'posSkins', 'posJanelas', 'chatFixo'];
    function colarBackup(tudo) {
      const txt = prompt(tudo ? 'Cole aqui o texto copiado (troca TUDO, inclusive contadores):' : 'Cole aqui o texto copiado no outro navegador (botão 📋 copiar):');
      if (!txt) return;
      let obj; try { obj = JSON.parse(txt); } catch { alert('Texto inválido: copie de novo no outro navegador (⚙️ → 📋 copiar).'); return; }
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) { alert('Texto inválido.'); return; }
      if (obj._heroi && NOME_HEROI && obj._heroi !== NOME_HEROI && !confirm(`Isso foi copiado do personagem ${obj._heroi}, e este é ${NOME_HEROI}. Usar mesmo assim?`)) return;
      if (!confirm(tudo ? 'Trocar TUDO deste navegador (configurações, contadores e histórico) pelo que foi colado? A página será recarregada.' : 'Usar as configurações coladas neste navegador? Os contadores e o histórico daqui ficam. A página será recarregada.')) return;
      delete obj._heroi; delete obj._quando;
      let final = obj;
      if (!tudo) { persistir(); let atual = {}; try { atual = JSON.parse(localStorage.getItem(CHAVE) || '{}'); } catch {} final = { ...atual }; for (const k of CHAVES_DE_CONFIG) if (k in obj) final[k] = obj[k]; }
      api.parar(); clearInterval(timerRelogio);
      localStorage.setItem(CHAVE, JSON.stringify(final));
      location.reload();
    }
    el('[data-a="cfg-importar"]').addEventListener('click', () => colarBackup(false));
    // 📤 compartilhar com outro jogador: só as escolhas que servem para qualquer um, num código de uma linha
    const CFG_PESSOAIS = new Set(['recompensasSeguir', 'calcObjetivo', 'calcPesos', 'calcUsarCaca', 'areaFixa', 'skinHeroi', 'joiasVisuais', 'conjuntosVisuais', 'masmorra', 'masmorraId', 'masmorraDificuldade', 'notificar', 'pedirDoacao', 'pedirAmizade', 'horarioAtivo', 'horarioInicio', 'horarioFim', 'larguraJogo', 'separarQuadros', 'chatJogoFixo', 'janelasNaPagina', 'mostrarBarra', 'iconesOcultos', 'barraAtalhos', 'semBotaoChatCaca', 'semAmigosCaca', 'deixarBaus', 'semTelaBaus', 'semTelaPasse', 'semTelaOfertas', 'avisosOcultos', 'vigiarOutroBot', 'retomarOutraSessaoMin', 'intervaloMs', 'checarMochilaACadaMs', 'tentativasSemBotao', 'vereditosParaVender']);
    const PREFIXO_COMP = 'BOTCALIBIA1:';
    function codigoCompartilhar() {
      const config = {};
      for (const k of Object.keys(CONFIG_PADRAO)) if (!CFG_PESSOAIS.has(k)) config[k] = CONFIG[k];
      const o = { config, raridades: { ...raridades }, venderChave, venderQualidade: { ...venderQualidade } };
      return PREFIXO_COMP + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    }
    function lerCodigoCompartilhado(txt) {
      txt = String(txt || '').trim().replace(/\s+/g, '');
      const i = txt.indexOf(PREFIXO_COMP); if (i < 0) return null;
      try { const o = JSON.parse(decodeURIComponent(escape(atob(txt.slice(i + PREFIXO_COMP.length))))); return o && typeof o.config === 'object' ? o : null; } catch { return null; }
    }
    function nomeDaCfg(k) {
      const sel = `[data-cfg="${k}"]`; let inp = painel.querySelector(sel);
      try { inp ||= cfgRaiz?.querySelector(sel); } catch {}
      const linha = inp?.closest('.bc-cf');
      return ((linha?.querySelector(':scope > span')?.innerText || '').replace(/\s+/g, ' ').trim()) || k;
    }
    const valorCfg = (v) => (Array.isArray(v) ? (v.join(', ') || 'nenhum') : typeof v === 'boolean' ? (v ? 'sim' : 'não') : v && typeof v === 'object' ? JSON.stringify(v) : String(v));
    el('[data-a="cfg-compartilhar"]').addEventListener('click', async () => {
      const cod = codigoCompartilhar();
      try { await navigator.clipboard.writeText(cod); status('📤 código das configurações copiado: mande para o outro jogador (ele cola em ⚙️ → 💾 Backup → 📥 usar de outro jogador)'); }
      catch { prompt('Copie este código e mande para o outro jogador:', cod); }
    });
    el('[data-a="cfg-usar-outro"]').addEventListener('click', () => {
      const txt = prompt('Cole aqui o código que o outro jogador mandou (começa com BOTCALIBIA1:):');
      if (!txt) return;
      const o = lerCodigoCompartilhado(txt);
      if (!o) { alert('Código inválido. Peça para copiar de novo em ⚙️ → 💾 Backup → 📤 compartilhar.'); return; }
      const mud = [];
      for (const [k, v] of Object.entries(o.config)) {
        if (!(k in CONFIG_PADRAO) || CFG_PESSOAIS.has(k)) continue; // de outra versão do bot ou pessoal: ignora
        if (JSON.stringify(v) !== JSON.stringify(CONFIG[k])) mud.push(`• ${nomeDaCfg(k)}: ${valorCfg(CONFIG[k])} → ${valorCfg(v)}`);
      }
      const NOMES_RAR = { comum: 'comuns', incomum: 'incomuns', raro: 'raros' };
      for (const r of Object.keys(NOMES_RAR)) if (o.raridades && r in o.raridades && !!o.raridades[r] !== !!raridades[r]) mud.push(`• Vender espólios ${NOMES_RAR[r]}: ${raridades[r] ? 'sim' : 'não'} → ${o.raridades[r] ? 'sim' : 'não'}`);
      if ('venderChave' in o && !!o.venderChave !== !!venderChave) mud.push(`• Vender também os itens da Chave: ${venderChave ? 'sim' : 'não'} → ${o.venderChave ? 'sim' : 'não'}`);
      const NOMES_Q = { mais: 'com +', grau: 'com ★', classe: 'de outras classes com + ou ★' };
      for (const q of Object.keys(NOMES_Q)) if (o.venderQualidade && q in o.venderQualidade && !!o.venderQualidade[q] !== !!venderQualidade[q]) mud.push(`• Vender equipamentos ${NOMES_Q[q]}: ${venderQualidade[q] ? 'sim' : 'não'} → ${o.venderQualidade[q] ? 'sim' : 'não'}`);
      if (!mud.length) { alert('As configurações coladas já são iguais às suas. Nada muda.'); return; }
      const lista = mud.slice(0, 25).join('\n') + (mud.length > 25 ? `\n… e mais ${mud.length - 25}` : '');
      if (!confirm(`Usar as configurações do outro jogador? Muda ${mud.length} coisa${mud.length > 1 ? 's' : ''}:\n\n${lista}\n\nContadores, histórico, área de caça, horário, janelas, skins e módulos ligados continuam os seus. A página será recarregada.`)) return;
      persistir();
      let atual = {}; try { atual = JSON.parse(localStorage.getItem(CHAVE) || '{}'); } catch {}
      const cfg = { ...(atual.config || {}) };
      for (const [k, v] of Object.entries(o.config)) {
        if (!(k in CONFIG_PADRAO) || CFG_PESSOAIS.has(k)) continue;
        if (JSON.stringify(v) === JSON.stringify(CONFIG_PADRAO[k])) delete cfg[k]; else cfg[k] = v;
      }
      atual.config = cfg;
      if (o.raridades && typeof o.raridades === 'object') atual.raridades = { ...raridades, ...o.raridades };
      if ('venderChave' in o) atual.venderChave = !!o.venderChave;
      if (o.venderQualidade && typeof o.venderQualidade === 'object') atual.venderQualidade = { ...venderQualidade, ...o.venderQualidade };
      api.parar(); clearInterval(timerRelogio);
      localStorage.setItem(CHAVE, JSON.stringify(atual));
      location.reload();
    });
    el('[data-a="cfg-importar-tudo"]').addEventListener('click', () => colarBackup(true));

    // ---------- Equipar sozinho o que o jogo marca como "Melhor que o seu" ----------
    let equipandoAte = 0;
    function equiparDaAbertura() {
      // tela de abertura de baú: o jogo mostra "Equipar" quando sai algo melhor
      if (!CONFIG.equiparMelhor || Date.now() < equipandoAte) return false;
      const b = $$('.abertura__equipar').find(clicavel);
      if (!b) return false;
      b.click(); equipandoAte = Date.now() + 2000;
      stats.equipados = (stats.equipados || 0) + 1; persistir();
      status('equipou um item melhor que saiu do baú 🛡️'); avisar('🛡️ Equipamento novo', 'Equipei um item melhor que saiu do baú.');
      return true;
    }
    async function confirmarEquipar() {
      const conf = await esperar(() => $$('.aviso-novidades button, [role="dialog"] button').filter(clicavel).find((x) => /^(Equipar|Confirmar|Sim|Trocar|Usar)/i.test(x.innerText.trim())), 1500);
      if (conf) { conf.click(); await sleep(900); }
    }
    async function equiparMelhores(itens) {
      const nomes = [];
      for (const it of itens.filter((i) => i.melhor)) {
        g('categoria-mochila-equipamentos')?.click(); await sleep(400);
        const item = gv('item-' + it.nome); if (!clicavel(item)) continue;
        item.click(); await sleep(400);
        const v = gv('veredito');
        if (!v?.classList.contains('detalhe-item__veredito--melhor')) continue; // reconfere na hora
        const b = gv('equipar'); if (!clicavel(b)) continue;
        b.click(); await sleep(900);
        await confirmarEquipar();
        nomes.push(it.titulo || it.nome);
        stats.equipados = (stats.equipados || 0) + 1; persistir();
        await abrirMochila();
      }
      if (nomes.length) { status(`equipou ${nomes.join(', ')} 🛡️`); avisar('🛡️ Equipamento novo', `Equipei ${nomes.join(', ')}.`); }
      return nomes.length;
    }

    // 💍 anéis e amuletos: o jogo não os compara (mv() do jogo não dá nota a anel, e a do amuleto só conta vida e mana),
    // então nunca aparecem como "Melhor que o seu". Para cada lugar (anel, amuleto), pega da mochila o de nível mais alto
    // que o herói pode usar (nível e classe) e equipa se o lugar estiver vazio ou com um de nível menor. Mesma chamada
    // do botão Equipar do jogo (POST personagens/{id}/equipar {item}). Na masmorra o jogo não deixa: espera sair.
    async function equiparJoias() {
      const p = (await lerEstadoDoJogo(0))?.personagem;
      if (!p?.bolsa || p.naDungeon) return 0;
      await carregarFichaDoJogo().catch(() => null);
      const R = fichaJogo?.R; if (!R) return 0;
      const nomes = [];
      for (const lugar of ['anel', 'amuleto', 'brincos', 'talisma', 'bracelete', 'cinto']) {
        const podeUsar = (d) => d?.slot === lugar && (d.nivel ?? 1) <= (p.nivel || 0) && (!d.classes || d.classes.includes(p.classe));
        const melhor = Object.entries(p.bolsa).filter(([k, q]) => q > 0 && podeUsar(R[k])).map(([k]) => R[k]).sort((a, b) => (b.nivel ?? 1) - (a.nivel ?? 1))[0];
        if (!melhor) continue;
        const atual = R[p.equipamento?.[lugar]];
        if (atual && (atual.nivel ?? 1) >= (melhor.nivel ?? 1)) continue;
        const id = Object.keys(p.bolsa).find((k) => R[k] === melhor);
        await postJogo('equipar', { item: id });
        nomes.push(melhor.nome || id);
        stats.equipados = (stats.equipados || 0) + 1; persistir();
      }
      if (nomes.length) { status(`equipou ${nomes.join(' e ')} 💍`); avisar('💍 Equipamento novo', `Equipei ${nomes.join(' e ')}.`); }
      return nomes.length;
    }

    // ---------- Mercado: anuncia os equipamentos com + e ★ que você não usa ----------
    // Só o que o jogo marca como pior/de outra classe (como na venda), nunca selados, travados ou guardados p/ Chave,
    // pelo preço sugerido, se o Mercado pagar pelo menos CONFIG.mercadoFator × o Comerciante, deixando vagas livres p/ você.
    const ofertasDoMercado = () => { const m = textoTela().match(/Suas ofertas:\s*(\d+)\s*\/\s*(\d+)/); return m ? [+m[1], +m[2]] : null; };
    async function abrirTelaDeAnuncio() {
      await abrirMochila();
      gv('atalho-mercado')?.click();
      const serv = await esperar(() => clicavel(gv('servico-anunciar')) && gv('servico-anunciar'), 4000);
      if (!serv) throw new Error('o Mercado não abriu');
      serv.click();
      if (!(await esperar(() => ofertasDoMercado() && $$('[data-guia^="anunciar-"]').some(visivel), 5000))) throw new Error('a tela de anúncio não abriu');
      await sleep(400);
    }
    async function anunciarNoMercado(itens) {
      const { reservados } = decidirVenda(itens.map((i) => ({ ...i, vendivel: i.base })));
      const alvos = itens.filter((i) => i.base && (i.mais || i.grau) && !/selado|travado/i.test(i.nome) && !reservados.includes(i.nome) && i.precoMerc >= CONFIG.mercadoFator * Math.max(1, i.precoCom));
      if (!alvos.length) return 0;
      status(`mercado: anunciando ${alvos.length} tipo(s) de item…`);
      await abrirTelaDeAnuncio();
      let feitos = 0, total = 0;
      fora: for (const it of alvos) {
        for (let c = 0; c < it.copias; c++) {
          if (!ofertasDoMercado()) await abrirTelaDeAnuncio();
          const [usadas, max] = ofertasDoMercado();
          if (max - usadas <= CONFIG.mercadoVagasLivres) { status(`mercado: sem vagas livres (${usadas}/${max})`); break fora; }
          const linha = gv('anunciar-' + it.nome);
          if (!clicavel(linha)) break;
          linha.click(); await sleep(600);
          const preco = gv('preco'), botao = gv('anunciar');
          if (!visivel(preco) || !clicavel(botao)) throw new Error('o botão Anunciar não apareceu');
          const valor = numero(preco.value);
          if (!valor || valor < CONFIG.mercadoFator * Math.max(1, it.precoCom)) break; // preço sugerido caiu: vai pro Comerciante
          const qtdAntes = numero((linha.innerText.match(/(\d+)\s*na mochila/) || [])[1]) || 1;
          botao.click(); await sleep(1000);
          const conf = $$('.aviso-novidades button, [role="dialog"] button, button[data-guia^="confirmar"]').filter(clicavel).find((b) => /^(Confirmar|Anunciar|Sim|Continuar)/i.test(b.innerText.trim()));
          if (conf) { conf.click(); await sleep(1000); }
          const ok = await esperar(() => {
            const o = ofertasDoMercado(); if (o && o[0] > usadas) return true;
            const l = gv('anunciar-' + it.nome); return !visivel(l) || (numero((l.innerText.match(/(\d+)\s*na mochila/) || [])[1]) || 1) < qtdAntes;
          }, 5000);
          if (!ok) throw new Error(`não consegui confirmar o anúncio de ${it.nome}`);
          feitos++; total += valor; stats.anunciados = (stats.anunciados || 0) + 1; ofertasBot.push({ nome: it.nome, preco: valor, quando: Date.now() }); persistir();
        }
      }
      await sairDeSubtelas();
      if (feitos) { status(`mercado: anunciou ${feitos} ite${feitos > 1 ? 'ns' : 'm'} por ${fmt(total)} de ouro no total 🏷️`); avisar('🏷️ Mercado', `Anunciei ${feitos} item(ns) por ${fmt(total)} de ouro no total.`); }
      return feitos;
    }

    // ---------- Ferreiro: desmancha (nível 30+) e forja 8 sobras em 1 item do nível seguinte ----------
    // Sobra = item sem + e ★ que o jogo marca como pior/de outra classe. Nunca usa itens com +, ★, ▲ (melhor que o seu),
    // travados, selados ou guardados para a Chave. As sobras ficam guardadas (não vão ao Comerciante) até a oficina usar,
    // a não ser que a mochila esteja apertada ou o item seja de nível muito abaixo do seu.
    const mochilaApertada = () => !!stats.mochila && stats.mochila.total - stats.mochila.usados <= CONFIG.mochilaMinLivres;
    function guardarParaOficina(i) {
      if (!i.vendivel || i.mais || i.grau || mochilaApertada()) return false;
      if (i.nivel && i.nivel < meuNivel() - 40) return false; // sobra muito antiga: vende
      if (CONFIG.desmancharSobras && i.nivel >= 30) return true;
      return !!CONFIG.forjarSobras;
    }
    const RUIM_NA_OFICINA = '.slot--mais, .slot__mais, .slot__grau, .oficina__seta, .slot--selado, .slot__travado, .slot--travado';
    function sobraLimpa(b, protegidos) {
      const t = b.querySelector('.slot')?.getAttribute('title') || '';
      return b.tagName === 'BUTTON' && !b.querySelector(RUIM_NA_OFICINA) && !/[+★]|selad|travad/i.test(t) && !protegidos.has(t);
    }
    async function abrirOficina(servico) {
      await abrirMochila();
      gv('atalho-forja')?.click();
      const s = await esperar(() => clicavel(gv(servico)) && gv(servico), 4000);
      if (!s) throw new Error('o Ferreiro não abriu');
      s.click(); await sleep(900);
    }
    // usa a oficina enquanto houver um nível com pelo menos `minimo` sobras limpas; devolve quantas vezes usou
    async function usarOficina(servico, minimo, verbo, protegidos) {
      let vezes = 0;
      for (let rodada = 0; rodada < 10; rodada++) {
        await abrirOficina(servico);
        let usou = false;
        for (const nb of $$('.oficina__nivel').filter(visivel)) {
          if (nb.getAttribute('aria-selected') !== 'true') { nb.click(); await sleep(600); }
          const limpos = $$('.oficina__grade .mochila__item').filter((b) => visivel(b) && sobraLimpa(b, protegidos));
          if (limpos.length < minimo) continue;
          const alvo = limpos.slice(0, 8);
          for (const b of alvo) if (b.getAttribute('aria-selected') !== 'true') { b.click(); await sleep(150); }
          await sleep(400);
          const escolhidos = $$('.oficina__grade .mochila__item').filter((b) => visivel(b) && b.getAttribute('aria-selected') === 'true');
          if (escolhidos.length !== alvo.length || escolhidos.some((b) => !sobraLimpa(b, protegidos))) { status(`ferreiro: conferência falhou (${verbo}) — cancelado`); return vezes; }
          const acao = $('.bancada__acao', telaAtual() || document);
          if (!acaoLivre(acao) || !new RegExp(verbo, 'i').test(acao.innerText)) { status(`ferreiro: botão ${verbo} indisponível (${acao?.innerText.replace(/\s+/g, ' ').trim() || '—'})`); return vezes; }
          acao.click(); await sleep(1300);
          const conf = $$('.aviso-novidades button, [role="dialog"] button, button[data-guia^="confirmar"]').filter(clicavel).find((b) => new RegExp(`^(Confirmar|Sim|${verbo})`, 'i').test(b.innerText.trim()));
          if (conf) { conf.click(); await sleep(1300); }
          await fecharResultados();
          if (clicavel(g('fechar-abertura'))) { g('fechar-abertura').click(); await sleep(400); }
          vezes++; usou = true; stats.oficina = (stats.oficina || 0) + 1; persistir();
          break;
        }
        if (!usou) break;
      }
      await sairDeSubtelas();
      return vezes;
    }
    async function cuidarDaOficina(itens) {
      const { reservados } = decidirVenda(itens);
      const protegidos = new Set(itens.filter((i) => reservados.includes(i.nome)).map((i) => i.titulo).filter(Boolean));
      const sobras = itens.filter((i) => guardarParaOficina(i) && !reservados.includes(i.nome));
      const porNivel = {}; for (const i of sobras) porNivel[i.nivel] = (porNivel[i.nivel] || 0) + i.copias;
      const msgs = [];
      if (CONFIG.desmancharSobras && sobras.some((i) => i.nivel >= 30)) {
        const n = await usarOficina('servico-fragmentos', 1, 'Desmanchar', protegidos);
        if (n) msgs.push(`desmanchou ${n} lote(s) em fragmentos`);
      }
      if (CONFIG.forjarSobras && Object.entries(porNivel).some(([nv, q]) => q >= 8 && (!CONFIG.desmancharSobras || +nv < 30))) {
        const n = await usarOficina('servico-seguinte', 8, 'Forjar', protegidos);
        if (n) msgs.push(`forjou ${n} item(ns) novo(s) ⚒️`);
      }
      if (msgs.length) status('ferreiro: ' + msgs.join(' · '));
      return msgs.length > 0;
    }

    // ---------- Mercado: baixa aos poucos o preço das ofertas que o BOT criou e não vendem ----------
    // Só ofertas anunciadas pelo bot (as suas ficam como estão). Depois de CONFIG.mercadoBaixarHoras sem vender e sem ser
    // "a próxima a vender", baixa CONFIG.mercadoBaixarPct %, sem passar do mínimo do jogo nem de mercadoFator × o Comerciante.
    async function revisarPrecos() {
      if (!ofertasBot.length) return 0;
      await abrirMochila(); gv('atalho-mercado')?.click();
      const s = await esperar(() => clicavel(gv('servico-minhas')) && gv('servico-minhas'), 4000);
      if (!s) throw new Error('o Mercado não abriu');
      s.click();
      // as linhas aparecem antes dos dados da fila (~0,6 s): espera todas terem os dados
        if (!(await esperar(() => { const ls = $$('.mercado__linha').filter(visivel); return ls.length && ls.every((l) => l.querySelector('[data-guia^="fila-"]')); }, 8000))) { await sairDeSubtelas(); return 0; }
      await sleep(400);
      const linhas = () => $$('.mercado__linha').filter(visivel).map((l) => ({ l, nome: l.querySelector('[data-guia^="fila-"]')?.getAttribute('data-guia').slice(5) || '', preco: numero(l.querySelector('.comerciante__ouro')?.innerText || 0), fila: l.querySelector('[data-guia^="fila-"]')?.innerText || '', com: numero((l.innerText.match(/Comerciante paga ([\d.]+)/) || [])[1]) }));
      // ofertas do bot que sumiram da lista foram vendidas
      const presentes = linhas(); const usadas = new Set();
      if (!presentes.length || presentes.some((p) => !p.nome)) { await sairDeSubtelas(); return 0; } // leitura incompleta: não mexe em nada
      ofertasBot = ofertasBot.filter((o) => { const i = presentes.findIndex((p, k) => !usadas.has(k) && p.nome === o.nome); if (i < 0) return false; usadas.add(i); return true; });
      let baixadas = 0;
      for (const o of ofertasBot) {
        if (Date.now() - o.quando < CONFIG.mercadoBaixarHoras * 3600000) continue;
        const p = linhas().find((x) => x.nome === o.nome && x.preco === o.preco) || linhas().find((x) => x.nome === o.nome);
        if (!p || /próxima a vender/i.test(p.fila)) { o.quando = Date.now(); continue; }
        p.l.querySelector('[data-guia^="preco-"]')?.click();
        const dlg = await esperar(() => $$('.aviso-novidades').find((d) => visivel(d) && /Mudar o preço/i.test(d.innerText)), 4000);
        if (!dlg) break;
        const faixa = dlg.innerText.match(/De ([\d.]+) a ([\d.]+)/);
        const minimo = Math.max(faixa ? numero(faixa[1]) : 0, Math.ceil(CONFIG.mercadoFator * Math.max(1, p.com)));
        const novo = Math.max(minimo, Math.floor(p.preco * (1 - CONFIG.mercadoBaixarPct / 100)));
        const cancelar = () => $$('button', dlg).find((b) => /^Cancelar$/i.test(b.innerText.trim()))?.click();
        if (novo >= p.preco) { cancelar(); await sleep(400); o.quando = Date.now(); continue; } // já está no piso
        const inp = dlg.querySelector('input');
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, String(novo));
        inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
        await sleep(300);
        const mudar = $$('button', dlg).find((b) => /Mudar preço/i.test(b.innerText) && clicavel(b));
        if (!mudar || numero(inp.value) !== novo) { cancelar(); await sleep(400); continue; }
        mudar.click(); await sleep(1200);
        o.preco = novo; o.quando = Date.now(); baixadas++;
      }
      persistir(); await sairDeSubtelas();
      if (baixadas) status(`mercado: baixou o preço de ${baixadas} oferta(s) paradas`);
      return baixadas;
    }
    // ---------- eventos do Menu (ex.: "Natal · Abre em 13h") ----------
    function verEventos() {
      for (const guia of ['card-evento', 'card-passe']) {
        const c = gv(guia); if (!c) continue;
        const linhas = c.innerText.split('\n').map((x) => x.trim()).filter(Boolean);
        const nome = linhas[0] || guia, info = linhas.slice(1).join(' · ');
        const aberto = !/Abre em|acabou|encerrad/i.test(info);
        const antes = eventos[nome];
        eventos[nome] = { aberto, info, quando: Date.now() };
        if (aberto && antes && !antes.aberto) { status(`🎉 evento aberto: ${nome}`); avisar('🎉 Evento aberto', `${nome}: ${info}`); }
      }
      persistir();
    }

    // ---------- dia a dia: recompensa diária, tarefa de caça do dia, Bestiário e mochila ----------
    function missaoAtiva() { return !!(CONFIG.missaoDeCaca && missaoCaca?.area && missaoCaca.feito < missaoCaca.meta && Date.now() - missaoCaca.quando < 24 * 3600000); }
    // área onde falta menos para um troféu: Bestiário (monstros já começados) e/ou Coleção de espólios
    // (espólios já começados; o que está na mochila conta, e o que a mochila já completa fica de fora: a doação resolve)
    function areaTrofeu() {
      let melhor = null;
      const ver = (area, razao, fonte) => { if (area && (!melhor || razao > melhor.razao)) melhor = { area, razao, fonte }; };
      if (CONFIG.cacarBestiario) for (const m of stats.bestiario?.monstros || []) if (m.tier !== 'ouro' && m.meta && m.tem > 0) ver(m.area, m.tem / m.meta, 'Bestiário');
      if (CONFIG.cacarColecao) for (const i of stats.colecaoTrofeus?.itens || []) {
        const soma = (i.tem || 0) + (i.naMochila || 0);
        if (i.tier !== 'ouro' && i.meta && soma > 0 && soma < i.meta) ver(i.area, soma / i.meta, 'Coleção');
      }
      return melhor;
    }
    // área "extra" (antes da sua área de caça, depois do contrato), na ordem escolhida (padrão: 🗝️ chave > tarefa do dia > Grupo > Bestiário/Coleção)
    function motivoExtra() {
      for (const m of ordemAreas()) {
        if (m === 'chave' && tarefas.chave.ligada && faltaChave?.area) return { area: faltaChave.area, texto: `🗝️ chave: ${faltaChave.nome} (falta${faltaChave.falta > 1 ? 'm' : ''} ${faltaChave.falta})` };
        if (m === 'tarefa' && missaoAtiva()) return { area: missaoCaca.area, texto: `tarefa do dia (${Math.floor(missaoCaca.feito)}/${missaoCaca.meta} min)` };
        if (m === 'grupo' && grupoAtivo() && missaoGrupo.area) return { area: missaoGrupo.area, texto: `missão do grupo (${fmt(missaoGrupo.feito)}/${fmt(missaoGrupo.meta)})` };
        if (m === 'trofeu') { const tr = areaTrofeu(); if (tr?.area) return { area: tr.area, texto: `${tr.fonte} (${tr.area})` }; }
      }
      return null;
    }
    function areaExtra() { return motivoExtra()?.area || null; }
    function motivoDaCaca() {
      if (manualAtiva()) return `sua escolha (até ${new Date(escolhaManual.ate).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })})`;
      if (contratoDaCaca()) return `contrato ${contrato.chefe}`;
      if (areaFixaAtiva() && !(CONFIG.areaFixaMissoes && areaExtra())) return `📌 área escolhida (${CONFIG.areaFixa})`;
      if (!areaFixaAtiva() && !areaExtra() && areaDoNivel()) return `🔼 área do seu nível (${areaDoNivel()})`;
      const mx = motivoExtra(); if (mx) return mx.texto;
      return 'sua área de caça';
    }
    async function abrirCardDoMenu(guia) {
      gv('aba-opcoes')?.click(); await sleep(500); await sairDeSubtelas();
      const c = await esperar(() => clicavel(gv(guia)) && gv(guia), 4000);
      try { verEventos(); } catch {}
      if (!c) throw new Error('o Menu não abriu');
      return c;
    }
    // 📡 tarefa do dia "Cace N em <área>" pelo servidor (tipo area-anterior; tempo em segundos).
    // undefined = não deu para saber (lê a tela); null = não há tarefa de caça hoje.
    async function missaoCacaPelaApi(p) {
      const lista = p?.tarefas?.lista;
      if (!Array.isArray(lista) || !(await lerCatalogo().catch(() => null))) return undefined;
      const t = lista.find((x) => x.tipo === 'area-anterior');
      if (!t) return null;
      const area = nomeDaArea(t.areas?.[0]);
      if (!area || !(t.quantidade > 0)) return undefined;
      const meta = Math.round(t.quantidade / 60), feito = t.situacao === 'recebida' ? meta : Math.min(meta, Math.floor((t.feito || 0) / 60));
      return { area, feito, meta, quando: Date.now() };
    }
    // 📡 evento do Menu pelo servidor (/eventos): o Menu agora abre menos, então o aviso de evento vem daqui
    async function verEventosPelaApi() {
      const id = idPersonagem();
      const e = id ? await lerJson(`/api/v1/eventos?personagem=${encodeURIComponent(id)}`) : null;
      if (!e?.id || !e.situacao) return;
      const base = e.id.replace(/-\d{4}$/, ''), nome = base[0].toUpperCase() + base.slice(1).replace(/-/g, ' ');
      const aberto = e.situacao === 'aberto';
      const horas = e.abreEm ? Math.max(1, Math.ceil((e.abreEm - Date.now()) / 3600000)) : 0;
      const info = aberto ? 'aberto' : e.situacao === 'em-breve' || (e.abreEm && e.abreEm > Date.now()) ? `Abre em ${horas}h` : 'acabou';
      const antes = eventos[nome];
      eventos[nome] = { aberto, info, quando: Date.now() };
      if (aberto && antes && !antes.aberto) { status(`🎉 evento aberto: ${nome}`); avisar('🎉 Evento aberto', `${nome}: ${info}`); }
      persistir();
    }
    // 🎁 prêmio com escolha: marco de 30 dias (e dia 28 do calendário novo). Devolve as opções que o jogo oferece hoje, ou [] se não há escolha
    function opcoesDaDiaria(d) {
      const ops = !d?.disponivel ? [] : d.calendario ? (d.calendario.dia === 28 ? d.calendario.opcoesDoFinal : []) : (d.marco?.proximo ? d.marco.opcoes : []);
      return ops?.length > 1 ? ops.map((o) => o.escolha) : [];
    }
    const NOMES_PREMIO_DIARIA = { safira: 'Safira', ametista: 'Ametista', diamante: 'Diamante', ouro: 'Ouro' };
    let avisouPremioDiaria = '';
    function pedirEscolhaDaDiaria(motivo) {
      const hoje = new Date().toDateString();
      if (avisouPremioDiaria !== hoje) { avisouPremioDiaria = hoje; avisar('🎁 Escolha o prêmio da recompensa diária', motivo); }
      return `🎁 diária: ${motivo}`;
    }
    // a janela "Recompensa diária" que o jogo abre sozinho: o bot pega o prêmio pelo Menu, e ela ficava aberta por cima
    function fecharJanelaDaDiaria() { $$('.diaria-janela').filter(visivel).forEach((j) => j.querySelector(':scope > button')?.click()); }
    // na tela da recompensa diária (Menu): escolhe o prêmio, se o jogo pedir, pega e confere se o jogo confirmou
    async function pegarDiaria() {
      const tela = () => telaAtual() || document, botao = () => $('[data-guia="diaria-resgatar"]', tela());
      if (!(await esperar(() => visivel(botao()), 4000))) return 'diária: botão de pegar não apareceu';
      let escolhido = '';
      if ($('[data-guia^="marco-"]', tela())) {
        const op = $(`[data-guia="marco-${CONFIG.premioDiaria}"]`, tela());
        if (!clicavel(op)) return pedirEscolhaDaDiaria(CONFIG.premioDiaria === 'perguntar' ? 'escolha o prêmio no Menu do jogo' : `${NOMES_PREMIO_DIARIA[CONFIG.premioDiaria] || CONFIG.premioDiaria} não está entre as opções de hoje; escolha no Menu do jogo`);
        op.click(); escolhido = NOMES_PREMIO_DIARIA[CONFIG.premioDiaria] || '';
        if (!(await esperar(() => $(`[data-guia="marco-${CONFIG.premioDiaria}"][aria-pressed="true"]`, tela()) && clicavel(botao()), 3000))) return 'diária: o jogo não aceitou a escolha do prêmio';
      }
      if (!clicavel(botao())) return 'diária: botão de pegar indisponível';
      botao().click();
      const erro = () => $$('.diaria .mensagem-erro', tela()).find(visivel);
      await esperar(() => $('.diaria__recebido', tela()) || erro(), 10000);
      estadoJogoEm = 0; // o próximo pedido lê do servidor
      if (!$('.diaria__recebido', tela())) return `diária: o prêmio não veio${erro() ? ` (${erro().innerText.trim()})` : ''}`;
      fecharJanelaDaDiaria();
      return `recompensa diária resgatada 🎁${escolhido ? ` (${escolhido})` : ''}`;
    }
    async function cuidarDoDia() {
      const msgs = [];
      await verEventosPelaApi().catch(() => {});
      const p = (await lerEstadoDoJogo().catch(() => null))?.personagem;
      if (CONFIG.resgatarDiaria && p?.diaria && !p.diaria.disponivel) msgs.push('diária já resgatada'); // 📡 nada a pegar: nem abre o Menu
      else if (CONFIG.resgatarDiaria && CONFIG.premioDiaria === 'perguntar' && opcoesDaDiaria(p?.diaria).length) msgs.push(pedirEscolhaDaDiaria('hoje o prêmio tem escolha; pegue no Menu do jogo ou marque um em ⚙️')); // nem abre o Menu
      else if (CONFIG.resgatarDiaria) {
        const card = await abrirCardDoMenu('card-diaria');
        if (/Volte amanhã|já pegou/i.test(card.innerText)) msgs.push('diária já resgatada');
        else {
          card.click(); await sleep(1000);
          msgs.push(await pegarDiaria());
          await sairDeSubtelas();
        }
      }
      const daApi = CONFIG.missaoDeCaca ? await missaoCacaPelaApi(p).catch(() => undefined) : undefined;
      if (CONFIG.missaoDeCaca && daApi !== undefined) {
        missaoCaca = daApi; persistir();
        msgs.push(missaoCaca ? (missaoCaca.feito < missaoCaca.meta ? `tarefa do dia: caçar em ${missaoCaca.area} (${missaoCaca.feito}/${missaoCaca.meta} min)` : 'tarefa de caça do dia feita ✓') : 'nenhuma tarefa de caça hoje');
      } else if (CONFIG.missaoDeCaca) {
        const card = await abrirCardDoMenu('card-missoes'); card.click(); await sleep(900);
        const cat = await esperar(() => clicavel(gv('categoria-dia')) && gv('categoria-dia'), 4000);
        if (cat) { cat.click(); await sleep(900); }
        const t = textoTela();
        const m = t.match(/Cace (\d+) min (?:em|na|no|nos|nas) ([^\n]+?)\.\s*\n(?:[^\n]*\n){0,3}?\s*Feito: (\d+) min de (\d+) min/);
        missaoCaca = m ? { area: m[2].trim(), feito: +m[3], meta: +m[4], quando: Date.now() } : null;
        persistir();
        msgs.push(missaoCaca ? (missaoCaca.feito < missaoCaca.meta ? `tarefa do dia: caçar em ${missaoCaca.area} (${missaoCaca.feito}/${missaoCaca.meta} min)` : 'tarefa de caça do dia feita ✓') : 'nenhuma tarefa de caça hoje');
        await sairDeSubtelas();
      }
      status(msgs.join(' · ') || 'dia: nada a fazer');
    }
    // mochila: "Espaços: 56 / 132" — avisa e antecipa a venda quando faltar espaço
    // 📡 também pelo servidor: o estado do herói traz os espaços (espacosUsados / espacos), então o bot sabe mesmo caçando,
    // sem a tela da Mochila aberta. Cada tipo de item ocupa 1 espaço; com a mochila cheia, o baú que cai fica para trás.
    let avisouMochila = false, avisouResgate = '', resgateJogo = null, ultimaMochilaApi = 0;
    function lerMochila() {
      const m = $$('.tela__conteudo').filter(visivel).map((e) => e.innerText).join('\n').match(/Espaços:\s*(\d+)\s*\/\s*(\d+)/);
      if (m) atualizarMochila(+m[1], +m[2]);
      else if (Date.now() - ultimaMochilaApi > 60000) { ultimaMochilaApi = Date.now(); lerEstadoDoJogo(60000).catch(() => {}); } // sem a tela: pergunta ao servidor (no máximo 1×/min)
    }
    function mochilaPeloServidor(p) {
      if (!p) return;
      if (+p.espacos > 0 && p.espacosUsados != null) { ultimaMochilaApi = Date.now(); atualizarMochila(+p.espacosUsados, +p.espacos); }
      verResgate(p.resgate);
    }
    const espoliosDesligados = () => !tarefas.espolios?.ligada; // a coleção do Tom só leva o que falta: quase nunca libera um espaço
    function atualizarMochila(usados, total) {
      stats.mochila = { usados, total };
      const livres = total - usados;
      if (livres <= CONFIG.mochilaMinLivres && !avisouMochila) {
        avisouMochila = true;
        for (const n of ['venda', 'espolios', 'colecao']) if (tarefas[n].ligada && tarefas[n].proxima > Date.now() + 5000) tarefas[n].proxima = Date.now() + 5000;
        const semEsp = espoliosDesligados();
        status(`mochila quase cheia (${livres} espaços livres): vendendo antes${semEsp ? ' · a venda de espólios está desligada: com a mochila cheia, os baús que caírem ficam para trás' : ''}`);
        avisar('🎒 Mochila quase cheia', `Só ${livres} de ${total} espaços livres. O bot vai vender o que puder.` + (semEsp ? ' A venda de espólios (Tom) está desligada, e são os espólios que mais ocupam espaço: ligue-a no painel, senão os baús que caírem com a mochila cheia ficam para trás.' : ''));
      } else if (livres > CONFIG.mochilaMinLivres + 5) avisouMochila = false;
    }
    // 🎁 baús que ficaram para trás (mochila cheia): o jogo guarda por um tempo e devolve só comprando linhas com Coroas.
    // O bot não compra: só avisa o que tem dentro e o prazo.
    function verResgate(r) {
      const baus = r?.baus && typeof r.baus === 'object' ? r.baus : {};
      const n = Object.values(baus).reduce((t, q) => t + (+q || 0), 0);
      resgateJogo = n > 0 ? { n, r } : null;
      if (n) delete document.documentElement.dataset.bcBausDeixados;
      const dentro = (r?.dentro || []).flatMap((g) => g.itens || []).map((i) => `${+i.quantidade > 1 ? `${fmt(+i.quantidade)} ` : ''}${infoItemMercado(i.item).nome}`).join(', ');
      if (n && CONFIG.deixarBaus) { if (+r.ate > Date.now()) deixarBausParaTras(n, dentro); return; } // sem prazo ainda: a caçada não terminou
      const assinatura = n > 0 ? JSON.stringify(baus) : '';
      if (assinatura === avisouResgate) return;
      avisouResgate = assinatura;
      if (!n) return;
      const prazo = +r.ate > Date.now() ? `até ${new Date(+r.ate).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}` : 'até 24 h depois desta caçada';
      const txt = `A mochila estava cheia e ${n === 1 ? '1 baú ficou' : `${n} baús ficaram`} para trás${dentro ? ` (dentro: ${dentro})` : ''}. O jogo devolve se você comprar mais linhas na mochila${r.preco ? ` (${fmt(+r.preco)} Coroas)` : ''}, na tela do jogo; o bot não compra. Esperam ${prazo}.${espoliosDesligados() ? ' Para não acontecer de novo, ligue a venda de espólios (Tom).' : ''}`;
      status('🎁 ' + txt);
      avisar(`🎁 ${n === 1 ? '1 baú ficou' : `${n} baús ficaram`} para trás`, txt);
    }
    // 🗑️ "Deixar para trás" sozinho (só com a opção ligada): o mesmo pedido do botão do jogo. Os baús se perdem de vez.
    let deixandoBaus = false, esperaDeixarBaus = 0;
    async function deixarBausParaTras(n, dentro) {
      const raiz = document.documentElement;
      if (deixandoBaus || Date.now() < esperaDeixarBaus || pausado || trocouHeroi || outraSessaoDesde || raiz.dataset.bcBaus) return; // bcBaus: você abriu a tela dos baús
      deixandoBaus = true;
      try {
        await postJogo('resgate/deixar');
        resgateJogo = null; avisouResgate = ''; raiz.dataset.bcBausDeixados = '1'; // o jogo só tira a faixa dele na próxima leitura
        status(`🗑️ ${n === 1 ? '1 baú deixado' : `${n} baús deixados`} para trás${dentro ? ` (dentro: ${dentro})` : ''}`);
      } catch (e) { esperaDeixarBaus = Date.now() + 600000; status(`🗑️ não consegui deixar os baús para trás: ${e.message} · tento de novo em 10 min`); }
      deixandoBaus = false;
    }
    let tickDia = 0;
    function diaTick() {
      // estimativa da tarefa do dia enquanto caça na área dela (o jogo atualiza na próxima leitura)
      if (missaoAtiva() && estaCacando() && lugarAtual() === missaoCaca.area) missaoCaca.feito += 1 / 60;
      if (++tickDia % 3 === 0) lerMochila();
      const mo = el('[data-v2="mochila"]'); if (mo) {
        const m = stats.mochila, t = m ? `${m.usados} / ${m.total}` : '—'; if (mo.textContent !== t) mo.textContent = t;
        const bm = el('[data-v2="mochilaBarra"]'), cheio = m?.total ? Math.min(1, m.usados / m.total) : 0; bm.style.width = `${Math.round(cheio * 100)}%`; bm.className = cheio >= 0.9 ? 'cheia' : cheio >= 0.75 ? 'meio' : '';
        const tr = el('[data-v2="mochilaTras"]'), tt = resgateJogo ? `🎁 ${resgateJogo.n} ${resgateJogo.n === 1 ? 'baú ficou' : 'baús ficaram'} para trás` : ''; if (tr.textContent !== tt) { tr.textContent = tt; tr.style.display = tt ? '' : 'none'; }
      }
      const mv = el('[data-v2="motivo"]'); if (mv) { const t = motivoDaCaca(); if (mv.textContent !== t) mv.textContent = t; }
      const ev = Object.entries(eventos).sort((a, b) => b[1].aberto - a[1].aberto).find(([nome, e]) => e.aberto || /Abre em/i.test(e.info));
      const evl = el('[data-v2="evento-linha"]'); if (evl) { evl.style.display = ev ? '' : 'none'; if (ev) el('[data-v2="evento"]').textContent = `${ev[0]} · ${ev[1].aberto ? 'aberto!' : ev[1].info.replace(/^.*?(Abre em [^·]+).*$/i, '$1').trim()}`; }
      const onl = el('[data-v2="online-linha"]'); if (onl) onl.style.display = CONFIG.mostrarOnline ? '' : 'none'; const mdl = el('[data-v2="mundo-linha"]'); if (mdl) { const tm = CONFIG.chefeMundo ? textoChefeMundo() : ''; mdl.style.display = tm ? '' : 'none'; if (tm) el('[data-v2="mundo"]').textContent = tm; }
      if ((CONFIG.cacarBestiario || CONFIG.cacarColecao) && !tarefas.conquistas.ligada) api.iniciarConquistas(); // mantém o Bestiário e a Coleção atualizados
    }
    // 🧺 Caçar para a Coleção: liga a doação junto, lê os troféus logo e avisa se a venda de espólios está ligada
    painel.querySelector('[data-cfg="cacarColecao"]').addEventListener('change', () => {
      if (!CONFIG.cacarColecao) return;
      if (!tarefas.colecao.ligada) api.iniciarColecao();
      if (tarefas.conquistas.ligada) tarefas.conquistas.proxima = Math.min(tarefas.conquistas.proxima || Infinity, Date.now() + 5000);
      if (tarefas.espolios.ligada) {
        const txt = 'A venda de espólios está ligada. A doação para a Coleção roda antes de cada venda, mas os espólios que sobram são vendidos.';
        avisar('Bot Calibia: venda de espólios ligada', txt);
        status('⚠️ venda de espólios ligada junto com a caçada para a Coleção');
        setTimeout(() => { if (tarefas.espolios.ligada && confirm(`⚠️ ${txt}\n\nDesligar a venda de espólios?`)) api.pararEspolios(); }, 50);
      }
    });
    const ligarDia = () => { if (CONFIG.resgatarDiaria || CONFIG.missaoDeCaca) ligar('diaria', 30000); else desligar('diaria', true); };
    for (const k of ['resgatarDiaria', 'missaoDeCaca']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => { tarefas.diaria.ligada = false; ligarDia(); });
    ligarDia();

    // ---------- 📍 Área de caça escolhida (⚙️ → Geral → Onde caçar) ----------
    function guardarAreasDoMapa() {
      const cards = $$('.card-area').filter((c) => visivel(c) && !c.closest('[data-guia^="masmorra"], .dungeons'));
      const lista = cards.map((c) => ({ nome: $('.card-area__nome', c)?.innerText.trim() || '', img: $('.card-area__miniatura', c)?.getAttribute('src') || '', rec: ($('.card-area__tipo, .card-area__recomendado', c)?.innerText || c.innerText.match(/Recomendado[^\n]*/)?.[0] || '').trim(), fechada: c.classList.contains('card-area--fechada') })).filter((a) => a.nome && !a.fechada);
      if (lista.length < 2 || JSON.stringify(lista.map((a) => a.nome)) === JSON.stringify(areasMapa.map((a) => a.nome))) return;
      areasMapa = lista; persistir(); montarOpcoesArea(); desenhouArea = '';
    }
    function montarOpcoesArea() {
      const sel = cfgRaiz.querySelector('[data-cfg="areaFixa"]'); if (!sel) return;
      const nomes = areasMapa.map((a) => a.nome);
      if (CONFIG.areaFixa && !nomes.includes(CONFIG.areaFixa)) nomes.push(CONFIG.areaFixa);
      if (!nomes.length && areaCaca) nomes.push(areaCaca);
      sel.innerHTML = '<option value="">Automática (onde você caçou por último)</option>' + nomes.map((nm) => { const a = areasMapa.find((x) => x.nome === nm); return `<option value="${esc(nm)}">${esc(nm)}${a?.rec ? ` · ${esc(a.rec.replace(/^Recomendado:?\s*/i, ''))}` : ''}</option>`; }).join('');
      sel.value = CONFIG.areaFixa || '';
    }
    async function lerAreasDoMapa() {
      g('aba-mapa')?.click(); await sleep(400); await sairDeSubtelas();
      if (!(await esperar(() => visivel(g('aba-mapa-caca'))))) throw new Error('mapa não abriu');
      g('aba-mapa-caca').click();
      await esperar(() => $$('.card-area').some(visivel), 4000); await sleep(300);
      areasMapa = []; guardarAreasDoMapa();
      status(`áreas de caça: ${areasMapa.length} lidas do mapa`);
    }
    montarOpcoesArea();
    cfgRaiz.querySelector('.bc-ler-areas')?.addEventListener('click', () => { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } executar('areas'); });
    cfgRaiz.querySelector('[data-cfg="areaFixa"]')?.addEventListener('change', () => { escolhaManual = null; persistir(); desenhouArea = ''; status(CONFIG.areaFixa ? `📌 área de caça: ${CONFIG.areaFixa}` : 'área de caça: automática'); });
    if (!areasMapa.length) setTimeout(() => { if (!ocupado && !areasMapa.length) executar('areas'); }, 20000);

    // 🔼 área recomendada para o nível do herói (só com a área em Automática e a opção ligada)
    function faixaArea(a) { const m = String(a?.rec || '').match(/Nv\.?\s*(\d+)\s*(?:a|-|–)\s*(\d+)/i); return m ? [+m[1], +m[2]] : null; } // função: o painel pode usar antes desta linha
    var areaNivelAnterior = ''; // eslint-disable-line no-var -- idem
    function areaDoNivel() {
      if (!CONFIG.areaPorNivel || CONFIG.areaFixa || !areasMapa.length) return '';
      const nv = meuNivel(); if (!nv) return '';
      const boas = areasMapa.map((a) => [a, faixaArea(a)]).filter(([, f]) => f && nv >= f[0] + (CONFIG.areaNivelFolga || 0));
      if (!boas.length) return '';
      const melhor = boas.sort((x, y) => y[1][0] - x[1][0] || y[1][1] - x[1][1])[0][0].nome;
      if (melhor !== areaNivelAnterior) {
        if (areaNivelAnterior) { status(`🔼 nível ${nv}: a área do seu nível agora é ${melhor}`); avisar('🔼 Nova área de caça', `Nível ${nv}: indo caçar em ${melhor}.`); }
        areaNivelAnterior = melhor;
      }
      return melhor;
    }

    // ---------- 📍 Ícone e janela da área de caça ----------
    const atalhoArea = fazAtalho('bot-calibia-area', 'Área de caça (arraste para mudar de lugar)', 'posArea', [() => innerWidth - 80, () => innerHeight - 740], () => abrirJanelaArea());
    function atualizarAtalhoArea() {
      const nome = CONFIG.areaFixa || areaDoNivel() || '';
      const html = `<img src="${location.origin}/assets/ui/aba-mapa-dobrado.webp" alt="" style="position:absolute;inset:5px 6px 14px;width:calc(100% - 12px);height:calc(100% - 19px);object-fit:contain;image-rendering:pixelated">` // o ícone do Mapa do jogo
        + (nome ? '<span style="position:absolute;top:1px;right:3px;font-size:13px">📌</span>' : '')
        + '<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Área</span>';
      if (atalhoArea.dataset.html !== html) { atalhoArea.dataset.html = html; atalhoArea.innerHTML = html; }
    }
    let janelaArea = null, desenhouArea = '';
    const HTML_JANELA_AREA = `<style>.ja2{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.ja2 h3{margin:0 0 4px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.ja2 .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.ja2 .st{font-size:11px;opacity:.75;margin:2px 0 6px}.ja2 .ar{display:flex;align-items:center;gap:8px;margin-top:6px;padding:5px;border:2px solid #8a6a2f44;border-radius:8px;cursor:pointer;background:#3a2c1a66}.ja2 .ar:hover{border-color:#c9a04a}.ja2 .ar.on{border-color:#ffd36b;background:#3a2c1a}.ja2 .ar img{flex:none;width:64px;height:40px;object-fit:cover;border-radius:5px;background:#1a140e}.ja2 .ar .ic{flex:none;width:64px;height:40px;display:flex;align-items:center;justify-content:center;font-size:22px;background:#1a140e;border-radius:5px}.ja2 .ar b{display:block}.ja2 .ar small{opacity:.7}.ja2 .ar .ok{margin-left:auto;color:#7fe08a;font-weight:700}.ja2 .ar.aqui small.agora{color:#7fe08a;opacity:1}.ja2 label{display:flex;gap:6px;align-items:center;font-size:12px;margin-top:8px}</style>
    <div class="ja2"><h3><span>📍 Área de caça</span><span><button class="x" data-ja2="ler" title="Ler as áreas do Mapa de novo">↻</button><button class="x" data-ja2="fechar" title="Fechar">✕</button></span></h3><div class="st">Onde o bot caça quando não está fazendo contrato de chefe, masmorra ou outra tarefa.</div><div data-ja2="lista"></div><label><input type="checkbox" data-ja2="missoes"> Missões (tarefa do dia, Grupo, Bestiário) podem tirar da área escolhida</label><div class="st" data-ja2="rodape"></div></div>`;
    async function abrirJanelaArea() {
      if (janelaArea) { janelaArea.win?.focus(); return; }
      janelaArea = await criarJanela('bot-calibia-janela-area', 360, 520, HTML_JANELA_AREA, () => { janelaArea = null; });
      janelaArea.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ja2]');
        if (b?.dataset.ja2 === 'fechar') return fecharJanelaArea();
        if (b?.dataset.ja2 === 'ler') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } executar('areas'); return; }
        const a = e.target.closest('[data-area]'); if (a) { if (a.dataset.area === '@nivel') { CONFIG.areaPorNivel = true; configSalva.areaPorNivel = true; escolherArea(''); } else { if (a.dataset.area === '') { CONFIG.areaPorNivel = false; delete configSalva.areaPorNivel; } escolherArea(a.dataset.area); } }
      });
      janelaArea.raiz.querySelector('[data-ja2="missoes"]').addEventListener('change', (e) => { CONFIG.areaFixaMissoes = e.target.checked; if (e.target.checked === CONFIG_PADRAO.areaFixaMissoes) delete configSalva.areaFixaMissoes; else configSalva.areaFixaMissoes = e.target.checked; persistir(); preencherConfig(); });
      desenhouArea = ''; renderJanelaArea();
    }
    function fecharJanelaArea() { if (!janelaArea) return; if (janelaArea.win) janelaArea.win.close(); else janelaArea.raiz.remove(); janelaArea = null; }
    function escolherArea(nome) {
      CONFIG.areaFixa = nome;
      if (nome === CONFIG_PADRAO.areaFixa) delete configSalva.areaFixa; else configSalva.areaFixa = nome;
      escolhaManual = null; persistir(); preencherConfig(); montarOpcoesArea(); render();
      status(nome ? `📌 área de caça: ${nome}` : 'área de caça: automática');
    }
    function renderJanelaArea() {
      if (!janelaArea) return;
      const l = janelaArea.raiz.querySelector('[data-ja2="lista"]'); if (!l) return;
      const aqui = estaCacando() ? lugarAtual() : '';
      const chave = JSON.stringify([CONFIG.areaFixa, CONFIG.areaFixaMissoes, CONFIG.areaPorNivel, meuNivel(), areasMapa.map((a) => a.nome), aqui, areaCaca]); if (chave === desenhouArea) return; desenhouArea = chave;
      const item = (nome, titulo, sub, img) => `<div class="ar${(CONFIG.areaFixa || '') === nome ? ' on' : ''}${aqui && aqui === nome ? ' aqui' : ''}" data-area="${esc(nome)}">${img ? `<img src="${esc(urlJogo(img))}" alt="">` : `<span class="ic">${nome ? '📍' : '🔄'}</span>`}<span><b>${esc(titulo)}</b><small>${esc(sub)}</small>${aqui && aqui === nome ? ' <small class="agora">· caçando aqui</small>' : ''}</span>${(CONFIG.areaFixa || '') === nome ? '<span class="ok">✓</span>' : ''}</div>`;
      const pn = !CONFIG.areaFixa && CONFIG.areaPorNivel, dn = areaDoNivel();
      l.innerHTML = item('', 'Automática', `a última onde você caçou${areaCaca ? ` (${areaCaca})` : ''}`, '').replace(pn ? /class="ar on/ : /^$/, 'class="ar').replace(pn ? /<span class="ok">✓<\/span>/ : /^$/, '')
        + `<div class="ar${pn ? ' on' : ''}" data-area="@nivel"><span class="ic">🔼</span><span><b>Pelo nível do herói</b><small>troca sozinho quando sobe de nível${dn ? ` · agora: ${esc(dn)}` : ''}</small></span>${pn ? '<span class="ok">✓</span>' : ''}</div>`
        + (areasMapa.length ? areasMapa.map((a) => item(a.nome, a.nome, (a.rec || '').replace(/^Recomendado:?\s*/i, 'recomendado: '), a.img)).join('') : '<div class="st">Ainda não li as áreas do Mapa — clique em ↻.</div>');
      janelaArea.raiz.querySelector('[data-ja2="missoes"]').checked = !!CONFIG.areaFixaMissoes;
      janelaArea.raiz.querySelector('[data-ja2="rodape"]').textContent = `${areasMapa.length} área(s) liberada(s) · contrato de chefe sempre tem prioridade.`;
    }

    // ---------- 👥 Jogadores online (a mesma consulta da página "online" da Wiki do jogo) ----------
    let online = null;
    async function lerOnline() {
      if (!CONFIG.mostrarOnline || typeof fetch !== 'function') return;
      try {
        const d = await fetch('/api/v1/wiki/online', { credentials: 'include' }).then((r) => (r.ok ? r.json() : null));
        if (!d || typeof d.total !== 'number') return;
        const lista = Array.isArray(d.jogadores) ? d.jogadores : [];
        const nv = meuNivel(), menor = lista.length ? Math.min(...lista.map((j) => j.nivel || 0)) : 0;
        const pos = lista.findIndex((j) => NOME_HEROI && j.nome === NOME_HEROI);
        online = { total: d.total, pos: pos >= 0 ? pos + 1 : null, perto: nv && menor <= nv - 5 ? lista.filter((j) => Math.abs((j.nivel || 0) - nv) <= 5).length : null, quando: Date.now() };
        const el2 = el('[data-v2="online"]'); if (el2) el2.textContent = textoOnline();
      } catch {}
    }
    function textoOnline() {
      if (!online) return '—';
      return `${fmt(online.total)}${online.perto != null ? ` · ${fmt(online.perto)} perto do seu nível` : ''}${online.pos ? ` · você é o #${online.pos} em nível` : ''}`;
    }
    if (window.__botCalibiaOnline) clearInterval(window.__botCalibiaOnline);
    window.__botCalibiaOnline = setInterval(lerOnline, 5 * 60000);
    setTimeout(lerOnline, 4000);

    // ---------- 🧪 Comprar poções de vida e de mana (Comerciante → Poções) ----------
    // Mantém na mochila a quantidade escolhida (padrão 100 de cada). Compra o que falta a cada hora, ou na hora
    // se a barra da caça mostrar menos de 1/4 do alvo. Confere o custo (quantidade × preço) antes de comprar.
    function estoquePocoes() {
      const r = {};
      for (const i of $$('.recargas__pocao img[src*="/pocao"]')) {
        const s = i.getAttribute('src') || ''; if (/seguro/.test(s)) continue;
        const n = (i.closest('button') || i.parentElement).innerText.replace(/\D/g, '');
        if (/de-vida/.test(s)) r.vida = n ? +n : 0; else if (/de-mana/.test(s)) r.mana = n ? +n : 0;
      }
      return r;
    }
    let pediuPocoesEm = 0;
    // ---------- 🎁 Passe de batalha da temporada: abre os baús e pega os prêmios grátis pela API ----------
    // O passe muda a cada temporada (Grande Feira, Natal…), e o jogo usa um caminho para cada tipo de passe.
    // O bot consulta todos os que conhece e cuida do que estiver aberto, seja qual for o nome da temporada.
    // As mesmas chamadas que a tela do passe faz (GET estado, POST baus/abrir e resgatar), sem sair da caça.
    // Nunca compra o passe nem fichas: isso gasta coroas.
    const CAMINHOS_PASSE = ['/passe', '/eventos/presentes'];
    var passes = salvo.passes || {}; // eslint-disable-line no-var -- gravado pelo persistir; { [id do evento]: { abertos, premios, fichasResgate } }
    let passeEm = Date.now() - 150000, passeOcupado = false; // a 1ª olhada vem ~30 s depois de ligar
    function vigiarPasse() {
      if (!CONFIG.passeBatalha || pausado || trocouHeroi || passeOcupado || Date.now() - passeEm < 180000) return;
      passeEm = Date.now(); passeOcupado = true;
      cuidarDosPasses().catch((e) => console.error('[bot-calibia]', e)).finally(() => { passeOcupado = false; });
    }
    async function postarPasse(base, caminho, id) {
      const r = await fetch(`/api/v1${base}/${caminho}?personagem=${encodeURIComponent(id)}`, { method: 'POST', credentials: 'include', headers: { 'Idempotency-Key': chaveUnica() } });
      const j = await r.json().catch(() => null);
      return { ok: r.ok, j, erro: j?.error?.message || (r.ok ? null : `HTTP ${r.status}`) };
    }
    const nomeDoPasse = (id) => { const n = String(id || 'passe').replace(/-\d{4}$/, '').replace(/-/g, ' '); return n.charAt(0).toUpperCase() + n.slice(1); };
    // nome de um prêmio do passe (os mesmos tipos que a tela do passe mostra)
    function textoPremioPasse(x) {
      const e = x?.premio || x || {}, nomeId = (id) => String(id || '').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
      switch (e.tipo) {
        case 'kit': return `Kit de caça (${e.minutos} min)`;
        case 'medalha': return `Medalha ${nomeId(e.medalha)}`;
        case 'aparencia': return `Aparência (visual ${e.versao})`;
        case 'mascote': return `Mascote ${nomeId(e.mascote)}`;
        case 'ouro': return 'Ouro';
        case 'premium': return `${e.dias} dia${e.dias > 1 ? 's' : ''} de VIP`;
        case 'gema': return `${e.quantidade > 1 ? `${e.quantidade} × ` : ''}${nomeId(e.gema)}`;
        case 'seguro': return 'Seguro de Vida';
        case 'cinzel': return 'Cinzel';
        case 'mochila': return 'Linha extra na mochila';
        case 'faro': return `Rastreador (${e.minutos} min)`;
        case 'segunda-chance': return 'Segunda Chance';
        default: return nomeId(e.tipo || 'prêmio');
      }
    }
    async function cuidarDosPasses() {
      const id = idPersonagem(); if (!id) return;
      for (const base of CAMINHOS_PASSE) {
        const s = await lerJson(`/api/v1${base}?personagem=${encodeURIComponent(id)}`).catch(() => null);
        if (s?.situacao === 'aberto' && s.evento?.id) await cuidarDoPasse(base, s.evento, id);
      }
    }
    async function cuidarDoPasse(base, ev, id) {
      const memo = passes[ev.id] || (passes[ev.id] = { abertos: 0, premios: 0, fichasResgate: null });
      const velhos = Object.keys(passes).filter((k) => k !== ev.id); if (velhos.length > 4) for (const k of velhos.slice(0, velhos.length - 4)) delete passes[k]; // não acumula temporadas velhas
      const msgs = [];
      // baús prontos (da caça e das tarefas)
      let prontos = (+ev.baus?.caca || 0) + (+ev.baus?.tarefas || 0), abertos = 0, fichas = 0;
      while (prontos > 0 && abertos < 10) {
        const r = await postarPasse(base, 'baus/abrir', id);
        if (!r.ok) { msgs.push(`não abriu o baú ("${r.erro}")`); break; }
        abertos++; fichas += +r.j?.fichas || 0;
        const ev2 = r.j?.estado?.evento;
        if (ev2) { ev = ev2; prontos = (+ev.baus?.caca || 0) + (+ev.baus?.tarefas || 0); } else prontos--;
      }
      if (abertos) { memo.abertos += abertos; msgs.push(`abriu ${abertos} baú${abertos > 1 ? 's' : ''}${fichas ? ` (+${fmt(fichas)} ficha${fichas > 1 ? 's' : ''})` : ''}`); }
      // prêmios grátis dos marcos: só pergunta quando as fichas mudaram (ou o jogo diz que há prêmio esperando)
      if (ev.fichas !== memo.fichasResgate || (+ev.esperando || 0) > 0) {
        const r = await postarPasse(base, 'resgatar', id);
        if (r.ok) {
          const n = Array.isArray(r.j?.premios) ? r.j.premios.length : 0;
          if (r.j?.estado?.evento) ev = r.j.estado.evento;
          memo.fichasResgate = ev.fichas;
          if (n) {
            memo.premios += n;
            const nomes = r.j.premios.map(textoPremioPasse);
            msgs.push(`pegou ${n} prêmio${n > 1 ? 's' : ''}: ${nomes.join(', ')}`);
            avisar(`🎁 ${nomeDoPasse(ev.id)}: prêmio do passe`, `O bot pegou ${n > 1 ? `${n} prêmios` : '1 prêmio'}: ${nomes.join(', ')}.`);
          }
        } else if (/nenhum/i.test(r.erro || '')) memo.fichasResgate = ev.fichas; // nada para pegar ainda
        else msgs.push(`prêmio: o jogo recusou ("${r.erro}")`);
      }
      persistir();
      if (msgs.length) { estadoJogo = null; status(`🎁 ${nomeDoPasse(ev.id)}: ${msgs.join(' · ')} — fichas: ${fmt(ev.fichas || 0)}`); }
    }

    // ---------- ❤️ Segurança: para a caça com a vida baixa e volta quando ela se recupera ----------
    var paradoPorVida = false; // eslint-disable-line no-var -- usado pelo agendador antes desta linha
    let tentouPararEm = 0;
    function vidaDoHeroi() { // cabeçalho: "84 / 275" (a primeira barra é a vida)
      const m = infoCabecalho().match(/([\d.]+)\s*\/\s*([\d.]+)/); if (!m) return null;
      const atual = numero(m[1]), max = numero(m[2]); return max > 0 ? { atual, max, pct: (atual / max) * 100 } : null;
    }
    function vigiarVida() {
      if (pausado || emLuta()) return;
      const v = vidaDoHeroi(); if (!v) return;
      if (paradoPorVida) {
        if (estaCacando()) { // você voltou a caçar na mão: a escolha é sua
          if (v.pct > CONFIG.pararHpPct) { paradoPorVida = false; status('❤️ você voltou a caçar — segurança da vida liberada'); }
          else if (Date.now() - tentouPararEm > 15000) pararPorVida(v);
          return;
        }
        if (v.pct >= Math.max(CONFIG.voltarHpPct, CONFIG.pararHpPct + 5)) {
          paradoPorVida = false; retomarCaca = true; persistir();
          status(`❤️ vida em ${Math.round(v.pct)}% — voltando a caçar`); avisar('❤️ Vida recuperada', `Vida em ${Math.round(v.pct)}%: o bot voltou a caçar.`);
        } else { const t = `❤️ esperando a vida subir: ${fmt(v.atual)} / ${fmt(v.max)} (${Math.round(v.pct)}%) · volta com ${CONFIG.voltarHpPct}%`; if (t !== vigiarVida.ultimo) { vigiarVida.ultimo = t; status(t); } }
        return;
      }
      if (!(CONFIG.pararHpPct > 0) || !estaCacando() || v.pct > CONFIG.pararHpPct) return;
      pararPorVida(v);
    }
    function pararPorVida(v) {
      tentouPararEm = Date.now(); paradoPorVida = true;
      const b = g('parar-caca');
      if (clicavel(b)) b.click();
      else { g('aba-caca')?.click(); setTimeout(() => { const b2 = g('parar-caca'); if (clicavel(b2)) b2.click(); }, 800); } // o botão Parar fica na aba Caça
      status(`❤️ vida em ${Math.round(v.pct)}% (${fmt(v.atual)} / ${fmt(v.max)}) — parei a caça para o herói não morrer`);
      avisar('❤️ Caça parada', `Vida em ${Math.round(v.pct)}%: o bot parou a caça e volta quando ela chegar a ${CONFIG.voltarHpPct}%.`);
    }

    function vigiarPocoes() {
      if (!CONFIG.comprarPocoes || ocupado || !tarefas.pocoes.ligada) return;
      const e = estoquePocoes(), poucas = (e.vida != null && CONFIG.pocoesVida > 0 && e.vida < CONFIG.pocoesVida / 4) || (e.mana != null && CONFIG.pocoesMana > 0 && e.mana < CONFIG.pocoesMana / 4);
      if ((poucas || /Sem poções/i.test(textoTela())) && Date.now() - pediuPocoesEm > 10 * 60000) {
        pediuPocoesEm = Date.now(); tarefas.pocoes.proxima = Date.now() + 3000; status('poções acabando: indo comprar');
      }
    }
    async function abrirLojaPocoes() {
      gv('aba-mapa')?.click(); await sleep(700); await sairDeSubtelas();
      const cid = await esperar(() => clicavel(gv('aba-mapa-cidade')) && gv('aba-mapa-cidade'), 5000); if (!cid) throw new Error('o Mapa não abriu');
      cid.click(); await sleep(800);
      const com = await esperar(() => clicavel(gv('lugar-comercio')) && gv('lugar-comercio'), 5000); if (!com) throw new Error('o Comerciante não apareceu');
      com.click();
      const p = await esperar(() => clicavel(gv('servico-pocoes')) && gv('servico-pocoes'), 6000); if (!p) throw new Error('a loja de poções não abriu');
      p.click();
      if (!(await esperar(() => gv('vitrine'), 5000))) throw new Error('a vitrine de poções não abriu');
    }
    const fecharCompraPocao = async () => { const f = $$('.bancada .detalhe-item__fechar').find(visivel); if (f) { f.click(); await sleep(400); } };
    async function comprarPocao(tipo, alvo) {
      const livre = (c) => clicavel(c) && !c.classList.contains('comerciante__trancada');
      const ordem = CONFIG.pocaoTipo === 'grande' ? ['-grande', '-forte', ''] : CONFIG.pocaoTipo === 'forte' ? ['-forte', ''] : [''];
      let card = null;
      for (const t of ordem) { card = gv(`comprar-pocao${t}-de-${tipo}`); if (livre(card)) break; } // a escolhida ainda trancada: a de baixo
      const nome = card?.getAttribute('aria-label') || `Poção de ${tipo}`;
      if (!clicavel(card) || card.classList.contains('comerciante__trancada')) return `${nome}: indisponível`;
      card.click();
      const caixa = await esperar(() => { const c = gv('detalhe-compra'); return c && c.querySelector('.mesa__nome')?.innerText.trim() === nome && c; }, 4000);
      if (!caixa) return `${nome}: a compra não abriu`;
      const tenho = numero((caixa.innerText.match(/na mochila:\s*([\d.]+)/i) || [])[1]);
      const falta = alvo - tenho;
      if (falta <= 0) { await fecharCompraPocao(); return null; }
      const preco = numero((caixa.querySelector('.mesa__custo')?.innerText.match(/Cada uma:\s*([\d.]+)/i) || [])[1]);
      const inp = caixa.querySelector('.quantidade__valor');
      if (!inp) { await fecharCompraPocao(); return `${nome}: campo de quantidade não encontrado`; }
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, String(falta));
      inp.dispatchEvent(new Event('input', { bubbles: true })); inp.dispatchEvent(new Event('change', { bubbles: true }));
      await sleep(500);
      const btn = gv('botao-comprar'), custo = numero((btn?.innerText.match(/([\d.]+)/) || [])[1]);
      if (!clicavel(btn) || +inp.value !== falta || (preco && custo !== falta * preco)) { await fecharCompraPocao(); return `${nome}: conferência falhou (ouro suficiente?) — não comprei`; }
        btn.click(); await sleep(1000);
      // o jogo confirma na própria caixa: "Comprar 100 × Poção de Mana por 5.600 de ouro? Não dá para desfazer." → Comprar
      {
        const cx = await esperar(() => { const c = gv('detalhe-compra'); return c && /Não dá para desfazer/i.test(c.innerText) && c; }, 4000);
        const txt = (cx?.innerText || '').replace(/\s+/g, ' ');
        const q = numero((txt.match(/Comprar\s+([\d.]+)\s*×/i) || [])[1]), v = numero((txt.match(/por\s+([\d.]+)\s*de ouro\?/i) || [])[1]);
        const sim = cx && $$('button', cx).filter(clicavel).find((b) => b.innerText.trim() === 'Comprar');
        if (!cx || !sim || q !== falta || (custo && v !== custo)) { const nao = cx && $$('button', cx).find((b) => /^Cancelar$/i.test(b.innerText.trim())); nao?.click(); await sleep(400); await fecharCompraPocao(); return `${nome}: confirmação diferente do esperado (${q || '?'} por ${v || '?'}) — não comprei`; }
        sim.click(); await sleep(1200);
      }
      // o jogo pode pedir confirmação: clica no botão de confirmar desse aviso
      let aviso = '';
      for (let i = 0; i < 3; i++) {
        const dlg = $$('.aviso-novidades, [role="dialog"], [role="alertdialog"]').find((d) => visivel(d) && !d.closest('[id^="bot-calibia"]'));
        if (!dlg) break;
        aviso = dlg.innerText.replace(/\s+/g, ' ').trim().slice(0, 120);
        const ok = $$('button', dlg).filter(clicavel).find((b) => /^(Comprar|Confirmar|Sim|Continuar|OK)/i.test(b.innerText.trim()));
        if (!ok) break;
        ok.click(); await sleep(1000);
      }
      // confere na própria loja se a mochila subiu
      let caixa2 = gv('detalhe-compra');
      if (!caixa2 || caixa2.querySelector('.mesa__nome')?.innerText.trim() !== nome) { const c = gv(card.getAttribute('data-guia')); if (clicavel(c)) { c.click(); caixa2 = await esperar(() => { const x = gv('detalhe-compra'); return x && x.querySelector('.mesa__nome')?.innerText.trim() === nome && x; }, 4000); } }
      const agora = numero(((caixa2?.innerText || '').match(/na mochila:\s*([\d.]+)/i) || [])[1]);
      await fecharCompraPocao();
      if (!(agora > tenho)) {                                 // o herói pode beber algumas enquanto compra
        avisar('🧪 Poções', `Não consegui comprar ${nome}: tinha ${tenho}, continua ${agora}.`);
        return `${nome}: a compra NÃO entrou (tinha ${fmt(tenho)}, agora ${fmt(agora)})${aviso ? ` · aviso do jogo: "${aviso}"` : ''}`;
      }
      stats.pocoesCompradas = (stats.pocoesCompradas || 0) + falta; stats.ouroPocoes = (stats.ouroPocoes || 0) + custo;
      return `${nome}: +${fmt(falta)} por ${fmt(custo)} de ouro (agora ${fmt(agora)})`;
    }
    // 📡 compra pelo servidor, a mesma chamada que a loja do Comerciante faz (POST /comercio/comprar), sem sair da caça.
    // Devolve as mensagens, ou null se não deu para usar a API (aí compra pela tela, como antes).
    const PRECO_POCAO = { 'pocao-de-vida': 50, 'pocao-de-mana': 56, 'pocao-forte-de-vida': 200, 'pocao-forte-de-mana': 170, 'pocao-grande-de-vida': 350, 'pocao-grande-de-mana': 230 };
    // a poção que o bot compra: a escolhida, ou a de baixo se o nível ainda não deixa (forte do 50, grande do 100)
    function itemPocao(tipo, nivel) {
      const n = nivel || 0, t = CONFIG.pocaoTipo;
      if (t === 'grande' && n >= 100) return `pocao-grande-de-${tipo}`;
      if ((t === 'grande' || t === 'forte') && n >= 50) return `pocao-forte-de-${tipo}`;
      return `pocao-de-${tipo}`;
    }
    const pocoesNaBolsa = (b, tipo) => (+b?.[`pocao-de-${tipo}`] || 0) + (+b?.[`pocao-forte-de-${tipo}`] || 0) + (+b?.[`pocao-grande-de-${tipo}`] || 0);
    const chaveUnica = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    async function comprarPocoesPelaApi(p, alvos = { vida: CONFIG.pocoesVida, mana: CONFIG.pocoesMana }) {
      const id = idPersonagem();
      if (!id || !p?.bolsa) return null;
      const msgs = [];
      for (const [tipo, alvo] of [['vida', alvos.vida], ['mana', alvos.mana]]) {
        if (!(alvo > 0)) continue;
        const item = itemPocao(tipo, p.nivel);
        const nome = `${item.includes('grande') ? 'Poção Grande' : item.includes('forte') ? 'Poção Forte' : 'Poção'} de ${tipo === 'vida' ? 'Vida' : 'Mana'}`;
        const tenho = +p.bolsa[item] || 0, falta = alvo - tenho;
        if (falta <= 0) continue;
        const custo = falta * PRECO_POCAO[item];
        if ((p.ouro || 0) < custo) { msgs.push(`${nome}: ouro insuficiente (${fmt(custo)} para ${fmt(falta)}) — não comprei`); continue; }
        let r;
        try {
          r = await fetch(`/api/v1/personagens/${id}/comercio/comprar`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify({ item, quantidade: falta }) });
        } catch { return msgs.length ? msgs : null; }
        const j = await r.json().catch(() => null);
        if (!r.ok || !j?.bolsa) {
          const erro = j?.error?.message;
          if (!msgs.length && !erro) return null;            // resposta estranha: compra pela tela
          msgs.push(`${nome}: o jogo recusou${erro ? ` ("${erro}")` : ''}`); continue;
        }
        const agora = +j.bolsa[item] || 0;
        estadoJogo = null;                                    // a mochila mudou
        if (!(agora > tenho)) { avisar('🧪 Poções', `Não consegui comprar ${nome}: tinha ${tenho}, continua ${agora}.`); msgs.push(`${nome}: a compra NÃO entrou (tinha ${fmt(tenho)}, agora ${fmt(agora)})`); p = j; continue; }
        stats.pocoesCompradas = (stats.pocoesCompradas || 0) + falta; stats.ouroPocoes = (stats.ouroPocoes || 0) + custo; // o ouro muda com a caça: conta quantidade × preço
        msgs.push(`${nome}: +${fmt(falta)} por ${fmt(custo)} de ouro (agora ${fmt(agora)})`);
        p = j;
      }
      return msgs;
    }
    async function comprarPocoes() {
      if (!CONFIG.pocoesVida && !CONFIG.pocoesMana) return;
      const p = (await lerEstadoDoJogo(0))?.personagem;
      if (p?.naDungeon) { status('poções: na masmorra não dá para comprar — compro quando sair'); return; }
      const pelaApi = await comprarPocoesPelaApi(p).catch(() => null);
      if (pelaApi) {
        persistir();
        status(pelaApi.length ? `poções: ${pelaApi.join(' · ')}` : `poções: já tem ${fmt(CONFIG.pocoesVida)} de vida e ${fmt(CONFIG.pocoesMana)} de mana ✓`);
        return;
      }
      await abrirLojaPocoes();
      const msgs = [];
      if (CONFIG.pocoesVida > 0) msgs.push(await comprarPocao('vida', CONFIG.pocoesVida));
      if (CONFIG.pocoesMana > 0) msgs.push(await comprarPocao('mana', CONFIG.pocoesMana));
      const feito = msgs.filter(Boolean); persistir();
      status(feito.length ? `poções: ${feito.join(' · ')}` : `poções: já tem ${fmt(CONFIG.pocoesVida)} de vida e ${fmt(CONFIG.pocoesMana)} de mana ✓`);
    }
    // 🧪 antes de chefe/masmorra: completa vida e mana (fora da masmorra — lá dentro o jogo não deixa comprar)
    async function pocoesAntesDaLuta(onde) {
      if (!CONFIG.pocoesAntesDaLuta) return;
      try {
        const p = (await lerEstadoDoJogo(0))?.personagem;
        if (!p || p.naDungeon) return;
        const alvos = { vida: CONFIG.pocoesVida > 0 ? CONFIG.pocoesVida : 100, mana: CONFIG.pocoesMana > 0 ? CONFIG.pocoesMana : 100 };
        let msgs = await comprarPocoesPelaApi(p, alvos).catch(() => null);
        if (msgs === null) { // sem resposta da API: pela tela do Comerciante
          await abrirLojaPocoes();
          msgs = [await comprarPocao('vida', alvos.vida), await comprarPocao('mana', alvos.mana)].filter(Boolean);
          await sairDeSubtelas().catch(() => {});
        }
        persistir();
        if (msgs.length) status(`🧪 antes ${onde}: ${msgs.join(' · ')}`);
        const b = (await lerEstadoDoJogo(0).catch(() => null))?.personagem?.bolsa || {};
        const tem = (t) => pocoesNaBolsa(b, t);
        const sem = ['vida', 'mana'].filter((t) => !tem(t));
        if (sem.length) avisar('🧪 Sem poções', `Vou ${onde} sem poção de ${sem.join(' e de ')} — não deu para comprar.`);
      } catch (e) { status(`🧪 poções antes ${onde}: ${e.message}`); }
    }
    const ligarPocoes = () => { if (CONFIG.comprarPocoes) ligar('pocoes', 60000); else desligar('pocoes', true); };
    for (const k of ['comprarPocoes', 'pocoesVida', 'pocoesMana', 'pocaoTipo']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => { tarefas.pocoes.ligada = false; ligarPocoes(); });
    ligarPocoes();

    // ---------- 🧴 Elixir do Caçador: liga um dos frascos guardados na conta quando o herói caça sem ele ----------
    // No jogo, o "Elixir do Caçador" é um kit: um frasco de cada elixir de caça abaixo, todos da mesma duração
    // (Loja → estoque {pocao, minutos, quantidade}); usar = POST /pocoes/usar {itens:[{pocao, minutos}×6]}. O tempo só corre caçando.
    const ELIXIRES_DO_CACADOR = ['furia', 'redemoinho', 'chamado', 'sabedoria', 'golpe-certeiro', 'pele-de-pedra'];
    const fmtMin = (m) => (m >= 60 ? `${+(m / 60).toFixed(1)} h` : `${m} min`);
    // quantos kits completos há de cada duração
    function kitsDoCacador(estoque) {
      const dur = [...new Set((estoque || []).filter((e) => ELIXIRES_DO_CACADOR.includes(e.pocao) && e.minutos > 0).map((e) => e.minutos))];
      return dur.map((minutos) => ({ minutos, kits: Math.min(...ELIXIRES_DO_CACADOR.map((x) => (estoque.find((e) => e.pocao === x && e.minutos === minutos)?.quantidade) || 0)) })).filter((k) => k.kits > 0);
    }
    async function cuidarDoElixir() {
      if (!CONFIG.elixirCacador || !estaCacando()) return;
      const id = idPersonagem(); if (!id) return;
      const p = (await lerEstadoDoJogo(0))?.personagem;
      if (!p || p.naDungeon) return;
      const ativos = (p.pocoesDeCaca || []).filter((e) => ELIXIRES_DO_CACADOR.includes(e.id) && !(e.restanteMs <= 0));
      if (ativos.length) return;                                           // já tem elixir de caça ligado (ou o Pacto)
      // o bônus de XP só compensa onde os monstros dão bastante XP: área da faixa do herói (ou acima)
      const aqui = lugarAtual(), faixa = faixaArea(areasMapa.find((a) => a.nome === aqui)), nv = +p.nivel || meuNivel();
      const folga = Math.max(0, +CONFIG.elixirFolgaNivel || 0);
      // "Caçar no meu nível" (Mapa): os monstros sobem até o nível do herói e dão XP perto da área dele; a barra mostra "No seu nível"
      const noMeuNivel = /No seu nível/i.test($('.barra-lugar__estado')?.innerText || '');
      if (!noMeuNivel && (!faixa || !nv || nv > faixa[1] + folga)) {
        const motivo = !faixa ? `não sei a faixa de nível de ${aqui || 'esta área'} (↻ ler as áreas do Mapa)` : `${aqui} é de Nv. ${faixa[0]} a ${faixa[1]} e o herói está no ${nv} — o XP não compensa (no "Caçar no meu nível" do Mapa, liga)`;
        if (motivo !== elixirMotivo) { status(`🧴 Elixir do Caçador guardado: ${motivo}`); elixirMotivo = motivo; }
        return;
      }
      elixirMotivo = '';
      let loja = await lerJson(`/api/v1/loja?personagem=${encodeURIComponent(id)}`).catch(() => null);
      if (!loja?.pocoes) return;
      if (loja.pocoes.presente && !loja.pocoes.presenteBloqueado) {        // o presente de elixires da Loja é grátis
        try {
          const r = await fetch('/api/v1/loja/pocoes/presente', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() } });
          const j = await r.json().catch(() => null);
          if (r.ok && j?.pocoes) { loja = { ...loja, pocoes: j.pocoes }; status('🧴 peguei o presente de elixires da Loja'); }
        } catch {}
      }
      const kits = kitsDoCacador(loja.pocoes.estoque).sort((a, b) => (CONFIG.elixirDuracao === 'maior' ? b.minutos - a.minutos : a.minutos - b.minutos));
      const total = kits.reduce((s, k) => s + k.kits, 0);
      if (total <= (CONFIG.elixirReserva || 0)) { if (total || !elixirAvisado) status(`🧴 Elixir do Caçador: ${total ? `${total} guardado${total > 1 ? 's' : ''} (reserva de ${CONFIG.elixirReserva})` : 'nenhum na conta'}`); elixirAvisado = true; return; }
      const k = kits[0];
      const j = await postJogo('pocoes/usar', { itens: ELIXIRES_DO_CACADOR.map((pocao) => ({ pocao, minutos: k.minutos })) });
      const ligou = (j?.personagem?.pocoesDeCaca || []).some((e) => ELIXIRES_DO_CACADOR.includes(e.id));
      if (!ligou) { status('🧴 Elixir do Caçador: o jogo não confirmou'); return; }
      elixirAvisado = false;
      stats.elixires = (stats.elixires || 0) + 1; persistir();
      status(`🧴 liguei um Elixir do Caçador de ${fmtMin(k.minutos)} (sobram ${total - 1})`);
    }
    let elixirAvisado = false, elixirMotivo = '';
    const ligarElixir = () => { if (CONFIG.elixirCacador) ligar('elixir', 20000); else desligar('elixir', true); };
    painel.querySelector('[data-cfg="elixirCacador"]').addEventListener('change', () => { tarefas.elixir.ligada = false; ligarElixir(); });
    ligarElixir();

    // ---------- 👥 Missões do Grupo: entrega o que já tem, recebe prêmios e caça na área das missões ----------
    // Tela do Grupo (botão ao lado do chat no lugar): "Abates de X — Em <área>", "Entrega: <espólio> — Sai em <área>", "Cace 2 h hoje".
    function grupoAtivo() { return !!(CONFIG.missaoGrupo && missaoGrupo?.area && Date.now() - missaoGrupo.quando < 20 * 3600000); }
    function grupoEntregas() { return CONFIG.missaoGrupo && missaoGrupo?.missoes ? missaoGrupo.missoes.filter((m) => m.entrega && m.feito < m.meta).map((m) => m.entrega) : []; }
    // 📡 o que muda o que há para fazer no Grupo: dia/semana, missão concluída, item na mochila para entregar
    const assinaturaGrupo = (g) => JSON.stringify([g.semana, g.dia, g.parte, g.paresFeitos, (g.missoes || []).map((m) => [m.tipo, m.feito >= m.quantidade, m.feito < m.quantidade && (m.naMochila || 0) > 0])]);
    // nada novo no servidor desde a última vez na tela (e faz menos de 3 h): só atualiza o progresso, sem abrir a tela
    function grupoPelaApi(g) {
      if (!g?.missoes || !missaoGrupo?.missoes || missaoGrupo.assinatura !== assinaturaGrupo(g) || Date.now() - missaoGrupo.quando > 3 * 3600000) return false;
      if (g.missoes.length === missaoGrupo.missoes.length) {
        missaoGrupo.missoes.forEach((m, i) => { const a = g.missoes[i]; if (a?.quantidade > 0 && m.meta) m.feito = Math.min(m.meta, Math.round(a.feito * m.meta / a.quantidade)); }); // a tela e o servidor usam unidades diferentes: converte pela proporção
        const pendente = missaoGrupo.missoes.find((m) => m.area && m.meta && m.feito < m.meta && !(m.entrega && m.feito + m.tenho >= m.meta));
        Object.assign(missaoGrupo, { area: pendente?.area || null, nome: pendente?.nome || '', feito: pendente?.feito || 0, meta: pendente?.meta || 0 });
        persistir();
      }
      const feitas = missaoGrupo.missoes.filter((m) => m.meta && m.feito >= m.meta).length;
      status(missaoGrupo.area ? `grupo: ${missaoGrupo.nome} (${fmt(missaoGrupo.feito)}/${fmt(missaoGrupo.meta)}) em ${missaoGrupo.area}` : `grupo: ${feitas}/${missaoGrupo.missoes.length} missões feitas`);
      return true;
    }
    async function cuidarDoGrupo() {
      const g0 = (await lerEstadoDoJogo(0).catch(() => null))?.personagem?.missoesDoGrupo;
      if (g0 && grupoPelaApi(g0)) return;
      const botao = $$('.botao-do-grupo').find(visivel);
      if (!botao) { status('grupo: o botão do grupo não apareceu'); return; }
      botao.click();
      const tela = await esperar(() => { const p = $('.painel.grupo'); return p && $$('.grupo-missao', p).length && p; }, 9000);
      if (!tela) { missaoGrupo = null; persistir(); status('grupo: você não está num grupo (ou a tela não abriu)'); return; }
      const hojeAba = gv('grupo-aba-hoje'); if (hojeAba && hojeAba.getAttribute('aria-selected') === 'false') { hojeAba.click(); await sleep(600); }
      const msgs = [];
      for (let i = 0; i < 3; i++) { // entrega o que já tem na mochila
        const b = $$('.painel.grupo .grupo-missao__botao').find((x) => /^Entregar$/i.test(x.innerText.trim()) && clicavel(x));
        if (!b) break;
        const nome = ($('.grupo-missao__nome', b.closest('.grupo-missao'))?.innerText || '').replace(/^Entrega:\s*/i, '').trim();
        b.click(); await sleep(900); await confirmarAvisos(); await sleep(700);
        stats.grupoEntregas = (stats.grupoEntregas || 0) + 1; msgs.push(`entregou ${nome} ✓`);
      }
      for (const x of $$('.painel.grupo button').filter(clicavel)) { // prêmios do dia
        if (!/^(Receber|Pegar|Resgatar|Coletar)/i.test(x.innerText.trim())) continue;
        x.click(); await sleep(900); await confirmarAvisos(); await fecharResultados(); msgs.push('prêmio do grupo recebido 🎁');
      }
      const missoes = $$('.painel.grupo .grupo-missao').map((m) => {
        const nome = $('.grupo-missao__nome', m)?.innerText.trim() || '';
        const [feito, meta] = fracao($('.grupo-missao__conta', m)?.innerText || '');
        const onde = ($$('.grupo-missao__sub', m).map((e) => e.innerText.trim()).find((t) => /^(Em|Sai em)\s/i.test(t)) || '').replace(/^(Em|Sai em)\s+/i, '').trim();
        const tenho = numero((($('.grupo-missao__tenho', m)?.innerText || '').match(/(\d+)/) || [])[1]) || 0;
        return { nome, feito: feito || 0, meta: meta || 0, area: onde || null, entrega: /^Entrega:/i.test(nome) ? nome.replace(/^Entrega:\s*/i, '').trim() : null, tenho };
      });
      const pendente = missoes.find((m) => m.area && m.meta && m.feito < m.meta && !(m.entrega && m.feito + m.tenho >= m.meta));
      // assinatura lida depois das entregas/prêmios, para a próxima vez saber se mudou algo
      const g1 = msgs.length ? (await lerEstadoDoJogo(0).catch(() => null))?.personagem?.missoesDoGrupo : g0;
      missaoGrupo = { missoes, area: pendente?.area || null, nome: pendente?.nome || '', feito: pendente?.feito || 0, meta: pendente?.meta || 0, quando: Date.now(), assinatura: g1 ? assinaturaGrupo(g1) : null };
      persistir();
      const feitas = missoes.filter((m) => m.meta && m.feito >= m.meta).length;
      msgs.push(pendente ? `grupo: ${pendente.nome} (${fmt(pendente.feito)}/${fmt(pendente.meta)}) em ${pendente.area}` : `grupo: ${feitas}/${missoes.length} missões feitas`);
      status(msgs.join(' · '));
    }
    const ligarGrupo = () => { if (CONFIG.missaoGrupo) ligar('grupo', 45000); else desligar('grupo', true); };
    painel.querySelector('[data-cfg="missaoGrupo"]').addEventListener('change', () => { tarefas.grupo.ligada = false; ligarGrupo(); });
    ligarGrupo();

    // ---------- 🌍 Chefe do Mundo (Cidade → Vigia da Fenda) ----------
    // A luta é no domingo 20h30, no servidor, com a preparação salva até 20h. O bot acompanha (sala e preparação),
    // avisa se faltar algo antes da trava e, no Devorador de Mundos (evento de ataques diários), ataca e pega o prêmio.
    async function abrirChefeDoMundo() {
      gv('aba-mapa')?.click(); await sleep(700); await sairDeSubtelas();
      const cid = await esperar(() => clicavel(gv('aba-mapa-cidade')) && gv('aba-mapa-cidade'), 5000); if (!cid) throw new Error('o Mapa não abriu');
      cid.click(); await sleep(800);
      const lugar = await esperar(() => clicavel(gv('lugar-mundo')) && gv('lugar-mundo'), 5000);
      if (!lugar) return false;
      lugar.click();
      return !!(await esperar(() => gv('servico-mundo-salas') || gv('servico-mundo-devorador'), 7000));
    }
    // 📡 Chefe do Mundo pelo servidor (/mundo/{id}): chefe da semana, sala e preparação, sem abrir a Cidade
    async function chefeMundoPelaApi() {
      const id = idPersonagem();
      const mu = id ? await lerJson(`/api/v1/mundo/${id}`) : null;
      if (!mu?.semana) return null;
      const membros = mu.sala?.membros || [];
      const postura = mu.preparo?.salvo && mu.preparo.postura ? mu.preparo.postura[0].toUpperCase() + mu.preparo.postura.slice(1) : '';
      return { chefe: mu.semana.chefe?.nome || '', sala: mu.sala ? `${membros.length}/3` : '', salaTxt: '', postura, naSala: !!mu.sala, quando: Date.now() };
    }
    // Devorador: só abre a tela se dá para atacar hoje, ou uma vez por dia (prêmios)
    async function devoradorPedeTela() {
      if (!CONFIG.devoradorAtacar) return false;
      if (chefeMundo?.devVisitouDia !== hoje()) return true;
      const id = idPersonagem();
      const dv = id ? await lerJson(`/api/v1/devorador/${id}`).catch(() => null) : null;
      if (!dv) return true; // não deu para saber: confere na tela
      return !!dv.podeAtacar && chefeMundo?.atacouDia !== hoje();
    }
    async function cuidarDoChefeDoMundo() {
      let info = await chefeMundoPelaApi().catch(() => null);
      const precisaTela = !info || (await devoradorPedeTela());
      if (precisaTela && !(await abrirChefeDoMundo())) {
        if (!info) { status('chefe do mundo: não encontrei na Cidade'); return; }
      } else if (precisaTela && !info) {
        const linha2 = (g) => (gv(g)?.innerText.split('\n').map((s) => s.trim()).filter(Boolean) || []);
        const t = textoTela();
        const salas = linha2('servico-mundo-salas'), prep = linha2('servico-mundo-preparar');
        info = {
          chefe: ((t.match(/Esta semana:\s*([^\n]+)/) || [])[1] || '').trim(),
          sala: ((salas.join(' ').match(/(\d)\s*\/\s*3/) || [])[0] || '').replace(/\s/g, ''),
          salaTxt: salas.slice(2).join(' '),
          postura: prep[1] || '',
          quando: Date.now(),
        };
        info.naSala = /Na sala de/i.test(info.salaTxt) || (/[1-3]\/3/.test(info.sala) && !/entre|crie|procure|sem sala/i.test(info.salaTxt));
      }
      info.devVisitouDia = precisaTela ? hoje() : chefeMundo?.devVisitouDia; // olhou a tela hoje (ataque e prêmios do Devorador)
      const msgs = [`chefe do mundo: ${info.chefe || '?'} · ${info.naSala ? `sala ${info.sala}` : 'sem sala'} · ${info.postura || 'sem preparação'}`];
      // Devorador de Mundos: ataque do dia + prêmio
      const dev = precisaTela ? gv('servico-mundo-devorador') : null;
      if (!dev && chefeMundo?.atacouDia) info.atacouDia = chefeMundo.atacouDia;
      if (dev && CONFIG.devoradorAtacar) {
        dev.click(); await sleep(1500);
        const atacar = $$('button', telaAtual() || document).filter(clicavel).find((b) => /^(Atacar|Lutar|Enfrentar)/i.test(b.innerText.trim()));
        if (atacar && chefeMundo?.atacouDia !== hoje()) {
          if (CONFIG.pocoesAntesDaLuta) { const b0 = (await lerEstadoDoJogo(0).catch(() => null))?.personagem?.bolsa || {}; const falta = (t, a) => pocoesNaBolsa(b0, t) < (a > 0 ? a : 100); if (falta('vida', CONFIG.pocoesVida) || falta('mana', CONFIG.pocoesMana)) { await pocoesAntesDaLuta('do Devorador'); if (!(await abrirChefeDoMundo())) return; gv('servico-mundo-devorador')?.click(); await sleep(1500); } }
          const atacar2 = $$('button', telaAtual() || document).filter(clicavel).find((b) => /^(Atacar|Lutar|Enfrentar)/i.test(b.innerText.trim())) || atacar;
          atacar2.click(); await sleep(1200); await confirmarAvisos();
          if (await esperar(() => emLuta() || foraDaRotina(), 6000)) await esperarLuta().catch(() => {});
          await fecharResultados();
          info.atacouDia = hoje(); stats.devorador = (stats.devorador || 0) + 1; msgs.push('Devorador: ataque do dia feito ⚔️');
          avisar('🌍 Devorador de Mundos', 'O bot fez o ataque de hoje.');
        } else if (chefeMundo?.atacouDia) info.atacouDia = chefeMundo.atacouDia;
        for (const b of $$('button', telaAtual() || document).filter(clicavel)) {
          if (!/^(Receber|Pegar|Resgatar|Coletar)/i.test(b.innerText.trim())) continue;
          b.click(); await sleep(900); await confirmarAvisos(); await fecharResultados(); msgs.push('Devorador: prêmio recebido 🎁');
        }
        await sairDeSubtelas();
      }
      // avisos antes da trava (domingo 20h): sem sala, ou sala incompleta
      const d = new Date(), fimDeSemana = d.getDay() === 6 || (d.getDay() === 0 && d.getHours() < 20);
      const avisoChave = `${hoje()}|${info.naSala}|${info.sala}`;
      if (fimDeSemana && chefeMundo?.avisou !== avisoChave && (!info.naSala || info.sala !== '3/3')) {
        info.avisou = avisoChave;
        avisar('🌍 Chefe do Mundo', info.naSala ? `Sua sala está ${info.sala}: chame mais heróis antes de domingo 20h.` : 'Você não está numa sala: entre numa antes de domingo 20h para lutar contra o chefe.');
      } else if (chefeMundo?.avisou) info.avisou = chefeMundo.avisou;
      chefeMundo = info; persistir(); status(msgs.join(' · '));
    }
    function textoChefeMundo() {
      if (!chefeMundo || Date.now() - chefeMundo.quando > 7 * 86400000) return '';
      return `${chefeMundo.chefe || '?'} · ${chefeMundo.naSala ? `sala ${chefeMundo.sala}` : 'sem sala!'} · ${chefeMundo.postura || '—'} · dom 20h30`;
    }
    const ligarMundo = () => { if (CONFIG.chefeMundo) ligar('mundo', 90000); else desligar('mundo', true); };
    painel.querySelector('[data-cfg="chefeMundo"]').addEventListener('change', () => { tarefas.mundo.ligada = false; ligarMundo(); });
    ligarMundo();

    // ---------- 🤖 Outro bot no mesmo personagem ----------
    // Mesmo navegador: as abas do bot conversam (BroadcastChannel) e a mais nova pausa.
    // Outro navegador/computador: o herói troca de área ou de estado sem o bot daqui e sem você mexer → pausa e avisa.
    const ID_BOT = Math.random().toString(36).slice(2), INICIO_BOT = Date.now();
    let estranhos = [], ultimoEstadoVisto = '';
    if (window.__botCalibiaCliqueVoce) removeEventListener('pointerdown', window.__botCalibiaCliqueVoce, true);
    window.__botCalibiaCliqueVoce = (e) => { if (e.isTrusted) ultimoCliqueVoce = Date.now(); };
    addEventListener('pointerdown', window.__botCalibiaCliqueVoce, true);
    addEventListener('keydown', window.__botCalibiaCliqueVoce, true);
    const canalBot = (() => { try { return new BroadcastChannel('bot-calibia'); } catch { return null; } })();
    function pausarPorOutroBot(motivo) {
      if (pausado || !CONFIG.vigiarOutroBot) return;
      pausado = true; persistir();
      status(`⚠️ outro bot parece estar neste personagem (${motivo}) — pausei este. Se foi você, é só retomar ▶️`);
      avisar('🤖 Outro bot no mesmo personagem?', `${NOME_HEROI || 'Herói'}: ${motivo}. Este bot foi pausado; pare um dos dois.`);
    }
    if (canalBot) {
      canalBot.onmessage = (e) => {
        const m = e.data || {};
        if (m.tipo !== 'bot' || m.heroi !== NOME_HEROI || m.id === ID_BOT || !NOME_HEROI) return;
        if (m.ativo && !pausado && m.inicio < INICIO_BOT) pausarPorOutroBot('outra aba deste navegador já roda o bot');
      };
    }
    // 🔁 o jogo deixa o herói conectado num lugar só: aberto em outra aba ou aparelho, esta aba mostra "Jogar aqui"
    // e a tela para de responder. O bot avisa, não mexe em nada e, depois do tempo escolhido, clica "Jogar aqui".
    let outraSessaoDesde = 0, outraSessaoTentou = 0;
    const telaOutraSessao = () => $$('.tela--centro').find((t) => visivel(t) && /aberto em outra aba ou aparelho/i.test(t.innerText)) || null;
    function vigiarOutraSessao() {
      const tela = telaOutraSessao();
      if (!tela) {
        if (outraSessaoDesde) { outraSessaoDesde = 0; outraSessaoTentou = 0; status('voltou a jogar nesta aba'); }
        return;
      }
      const min = Math.max(0, +CONFIG.retomarOutraSessaoMin || 0);
      if (!outraSessaoDesde) {
        outraSessaoDesde = Date.now();
        status(`⚠️ ${NOME_HEROI || 'o herói'} foi aberto em outra aba ou aparelho: o bot parou` + (min ? ` e volta a jogar aqui em ${min} min` : '; clique "Jogar aqui" para voltar'));
        avisar('🔁 Herói aberto em outro lugar', `${NOME_HEROI || 'Herói'}: o jogo passou para outra aba ou aparelho. ` + (min ? `O bot volta a jogar aqui em ${min} min.` : 'Clique "Jogar aqui" para o bot voltar.'));
        return;
      }
      if (!min || pausado) return;
      if (Date.now() - (outraSessaoTentou || outraSessaoDesde) < min * 60000) return;
      const botao = [...tela.querySelectorAll('button')].find((b) => /jogar aqui/i.test(b.innerText) && clicavel(b));
      if (!botao) return;
      outraSessaoTentou = Date.now();
      status('🔁 voltando a jogar nesta aba (Jogar aqui)');
      botao.click();
    }
    function vigiarOutroBot() {
      if (!CONFIG.vigiarOutroBot) return;
      canalBot?.postMessage({ tipo: 'bot', heroi: NOME_HEROI, id: ID_BOT, inicio: INICIO_BOT, ativo: !pausado && !trocouHeroi });
      const estado = (estaCacando() ? 'caça:' + lugarAtual() : estadoTxt()) || '';
      if (!ultimoEstadoVisto) { ultimoEstadoVisto = estado; return; }
      if (!estado || estado === ultimoEstadoVisto) return;
      const semVoce = Date.now() - ultimoCliqueVoce > 90000, semBot = !ocupado && Date.now() - fimTarefaBot > 20000;
      const de = ultimoEstadoVisto; ultimoEstadoVisto = estado;
      if (!semVoce || !semBot || emLuta()) return;
      if (/^caça:/.test(de) && /^caça:/.test(estado) || /Masmorra|Na cidade/i.test(estado)) {
        estranhos = estranhos.filter((t) => Date.now() - t < 30 * 60000); estranhos.push(Date.now());
        status(`o herói mudou sozinho (${de.replace('caça:', '')} → ${estado.replace('caça:', '')})`);
        if (estranhos.length >= 2) { estranhos = []; pausarPorOutroBot('o herói mudou de lugar duas vezes sem este bot e sem você'); }
      }
    }

    // ---------- Acompanhamento: tudo o que você começou (contratos, chaves, mascote…) num painel flutuante ----------
    // Lê o diálogo "Escolher" do quadro "Acompanhando" da caça (abre e fecha sem mudar nada) e, de passagem,
    // as linhas do quadro quando ele está aberto. Mostra todos os itens (não só os 3 do canto) e uma previsão de término.
    const IMG_ACOMP = location.origin + '/assets/ui/pedido.webp';
    const amostrasAcomp = {}; // nome -> [[ms, tem]] para estimar o ritmo
    const fracao = (t) => { const m = String(t).match(/([\d.]+)\s*\/\s*([\d.]+)/); return m ? [numero(m[1]), numero(m[2])] : [null, null]; };
    function anotarAmostra(nome, tem) {
      const a = (amostrasAcomp[nome] ||= []);
      if (!a.length || a[a.length - 1][1] !== tem) a.push([Date.now(), tem]);
      while (a.length > 30 || (a.length > 2 && Date.now() - a[0][0] > 3 * 3600000)) a.shift();
    }
    function previsao(i) {
      const a = amostrasAcomp[i.nome]; if (!a || a.length < 2 || i.tem == null || !i.total || i.tem >= i.total) return '';
      const [t0, v0] = a[0], [t1, v1] = a[a.length - 1]; const ritmo = (v1 - v0) / ((t1 - t0) / 60000); // por minuto
      if (!(ritmo > 0)) return '';
      const min = Math.ceil((i.total - i.tem) / ritmo);
      return min < 60 ? `≈ ${min} min` : min < 48 * 60 ? `≈ ${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}` : `≈ ${Math.round(min / 1440)} dias`;
    }
    function guardarAcomp(itens) {
      for (const i of itens) if (i.tem != null) anotarAmostra(i.nome, i.tem);
      if (JSON.stringify(itens) !== JSON.stringify(acompanhamento?.itens)) { acompanhamento = { itens, quando: Date.now() }; persistir(); }
      else acompanhamento.quando = Date.now();
    }
    // leitura de passagem: o diálogo "Escolher" aberto (por você) ou as linhas do quadro da caça
    function lerTelaAcomp() {
      const ops = $$('.acompanhar-opcao').filter(visivel);
      if (ops.length) {
        guardarAcomp(ops.map((o) => { const sub = $('.acompanhar-opcao__sub', o)?.innerText.trim() || ''; const [tem, total] = fracao(sub); return { nome: $('.acompanhar-opcao__nome', o)?.innerText.trim() || '', sub, img: $('img', o)?.getAttribute('src') || '', tem, total, noCanto: $('[role="switch"]', o)?.getAttribute('aria-checked') === 'true' }; }).filter((i) => i.nome));
        return;
      }
      const linhas = $$('.acompanhando__linha').filter(visivel);
      if (!linhas.length || !acompanhamento?.itens) return;
      let mudou = false;
      const itens = acompanhamento.itens.map((i) => ({ ...i }));
      for (const l of linhas) {
        const nome = $('.acompanhando__nome', l)?.innerText.trim() || ''; const [tem, total] = fracao($('.acompanhando__conta', l)?.innerText || '');
        // contrato: o quadro mostra os abates completos → vai já no Tom lutar (sem esperar a próxima checagem)
        if (contrato && !contrato.lutaPronta && tem != null && total && tem >= total && contrato.chefe && nome.includes(contrato.chefe) && tarefas.contrato.ligada && Date.now() - (lerTelaAcomp.avisouLuta || 0) > 5 * 60000) {
          lerTelaAcomp.avisouLuta = Date.now(); tarefas.contrato.proxima = Date.now() + 3000; status(`contrato ${contrato.chefe}: abates completos — indo lutar`);
        }
        const it = itens.find((x) => x.nome === nome || x.nome.endsWith(' ' + nome));
        if (it && tem != null && it.tem !== tem) {
          it.tem = tem; it.total = total || it.total;
          it.sub = it.sub.replace(/[\d.]+\s*\/\s*[\d.]+/, `${tem.toLocaleString('pt-BR')}/${(total || it.total).toLocaleString('pt-BR')}`);
          mudou = true;
        }
      }
      if (mudou) guardarAcomp(itens);
    }
    async function lerAcompanhamento() {
      status('acompanhamento: lendo…');
      gv('aba-caca')?.click(); await sleep(500); await sairDeSubtelas();
      const ic = await esperar(() => visivel(gv('acompanhando')) && gv('acompanhando'), 4000);
      if (!ic) throw new Error('o quadro "Acompanhando" não apareceu (só aparece na caça)');
      const estavaFechado = ic.getAttribute('aria-expanded') !== 'true';
      if (estavaFechado) { ic.click(); await sleep(500); }
      const esc = await esperar(() => clicavel($$('.acompanhando__escolher').find(visivel)) && $$('.acompanhando__escolher').find(visivel), 3000);
      if (!esc) throw new Error('botão Escolher não apareceu');
      esc.click();
      if (await esperar(() => $$('.acompanhar-opcao').some(visivel), 4000)) { await sleep(300); lerTelaAcomp(); }
      const fechar = $$('.acompanhar-janela__fechar').find(visivel); fechar?.click(); await sleep(400);
      if (estavaFechado && gv('acompanhando')?.getAttribute('aria-expanded') === 'true') { gv('acompanhando').click(); await sleep(300); }
      status('acompanhamento: atualizado');
    }
    async function abrirItemAcomp(nome) {
      const chefe = (nome.match(/^Contrato d[oa]s? (.+)$/) || [])[1];
      if (chefe) return abrirChefeNoJogo(chefe);
      const m = masmorrasConhecidas.find((x) => x.chave === nome || nome.endsWith(x.nome.replace(/^Masmorra /, '')));
      if (m) return abrirChaveNoJogo(m.nome);
      return abrirTomNoJogo(); // mascote e o resto: o Tom
    }
    const atalhoAcomp = fazAtalho('bot-calibia-acomp', 'Acompanhamento (arraste para mudar de lugar)', 'posAcomp', [() => innerWidth - 80, () => innerHeight - 530], () => abrirJanelaAcomp());
    function atualizarAtalhoAcomp() {
      const its = (acompanhamento?.itens || []).filter((i) => i.total);
      const top = its.filter((i) => i.tem < i.total).sort((a, b) => b.tem / b.total - a.tem / a.total)[0];
      const pct = top ? Math.round((top.tem / top.total) * 100) : 0;
      const html = `<img src="${IMG_ACOMP}" alt="" style="position:absolute;inset:6px 8px 14px;width:calc(100% - 16px);height:calc(100% - 20px);object-fit:contain;image-rendering:pixelated">`
        + (top ? `<span style="position:absolute;left:8px;right:8px;bottom:12px;height:3px;background:#1a140e;border-radius:2px;overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:#ffd36b"></i></span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 9px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">${top ? pct + '%' : 'Acompanhar'}</span>`;
      if (atalhoAcomp.dataset.html !== html) { atalhoAcomp.dataset.html = html; atalhoAcomp.innerHTML = html; atalhoAcomp.title = top ? `${top.nome}: ${fmt(top.tem)}/${fmt(top.total)} (arraste para mudar de lugar)` : 'Acompanhamento (arraste para mudar de lugar)'; }
    }
    let janelaAcomp = null, desenhouAcomp = '', tentouAcomp = 0;
    const HTML_JANELA_ACOMP = `<style>.ja{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.ja h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.ja .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.ja .it{display:flex;align-items:center;gap:8px;margin-top:6px;padding:5px;border:1px solid #8a6a2f55;border-radius:8px;cursor:pointer;background:#3a2c1a66}.ja .it:hover{background:#3a2c1a}.ja .it.canto{border-color:#c9a04a}.ja .it.feito{border-color:#7fe08a99}.ja .ic{flex:none;width:40px;height:40px;border-radius:6px;background:#1a140e;display:flex;align-items:center;justify-content:center;overflow:hidden}.ja .ic img{width:36px;height:36px;object-fit:contain;image-rendering:pixelated}.ja .tx{flex:1;min-width:0;display:flex;flex-direction:column}.ja .top{display:flex;justify-content:space-between;gap:8px}.ja .top b:last-child{color:#ffd36b;white-space:nowrap}.ja .bar{height:6px;background:#1a140e;border-radius:3px;margin:3px 0 2px;overflow:hidden}.ja .bar i{display:block;height:100%;background:linear-gradient(90deg,#c9a04a,#ffd36b)}.ja .it.feito .bar i{background:#7fe08a}.ja small{opacity:.75;font-size:11px}.ja .pv{color:#9fd3ff;font-size:11px;white-space:nowrap}.ja .tag{font-size:10px;color:#c9a04a}.ja .st{margin-top:8px;font-size:11px;opacity:.75}</style>
      <div class="ja"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_ACOMP}" alt="" style="width:24px;height:24px;object-fit:contain;image-rendering:pixelated">Acompanhamento</span><span><button class="x" data-ja="atualizar" title="Atualizar">↻</button><button class="x" data-ja="fechar" title="Fechar">✕</button></span></h3><div data-ja="lista"><div class="st">lendo o que você acompanha…</div></div><div class="st" data-ja="status"></div></div>`;
    async function abrirJanelaAcomp() {
      if (janelaAcomp) { janelaAcomp.win?.focus(); return; }
      janelaAcomp = await criarJanela('bot-calibia-janela-acomp', 330, 430, HTML_JANELA_ACOMP, () => { janelaAcomp = null; });
      janelaAcomp.raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ja]');
        if (b?.dataset.ja === 'fechar') return fecharJanelaAcomp();
        if (b?.dataset.ja === 'atualizar') { if (ocupado) { status('bot ocupado — tente de novo em instantes'); return; } return executar('acomp'); }
        const linha = e.target.closest('[data-item]'); if (linha) abrirItemAcomp(linha.dataset.item);
      });
      desenhouAcomp = ''; renderJanelaAcomp();
    }
    function fecharJanelaAcomp() { if (!janelaAcomp) return; if (janelaAcomp.win) janelaAcomp.win.close(); else janelaAcomp.raiz.remove(); janelaAcomp = null; }
    function renderJanelaAcomp() {
      if (!janelaAcomp) return;
      const q = (k) => janelaAcomp.raiz.querySelector(`[data-ja="${k}"]`); if (!q('lista')) return;
      // com a janela aberta, relê a cada CONFIG.acompanharACadaMin min (a leitura de passagem cuida do resto)
      if ((!acompanhamento || Date.now() - acompanhamento.quando > CONFIG.acompanharACadaMin * 60000) && !ocupado && !emLuta() && Date.now() - tentouAcomp > 30000) { tentouAcomp = Date.now(); executar('acomp'); }
      const its = acompanhamento?.itens || [];
      q('status').textContent = `${acompanhamento ? `lido às ${new Date(acompanhamento.quando).toLocaleTimeString().slice(0, 5)} · ` : ''}${el('.bc-status').textContent}`;
      const prevs = its.map(previsao);
      const chave = JSON.stringify([its, prevs]); if (chave === desenhouAcomp) return; desenhouAcomp = chave;
      let html = '';
      its.forEach((i, k) => {
        const pct = i.total ? Math.min(100, Math.round((i.tem / i.total) * 100)) : 0; const feito = i.total && i.tem >= i.total;
        const resto = i.sub.replace(/^[\d.]+\s*\/\s*[\d.]+\s*/, '');
        html += `<div class="it${i.noCanto ? ' canto' : ''}${feito ? ' feito' : ''}" data-item="${esc(i.nome)}" title="Clique para abrir no jogo"><span class="ic"><img src="${esc(urlJogo(i.img))}" alt=""></span><span class="tx"><span class="top"><b>${esc(i.nome)}</b><b>${i.total ? `${fmt(i.tem)}/${fmt(i.total)}` : ''}</b></span><span class="bar"><i style="width:${pct}%"></i></span><span class="top"><small>${esc(resto)}${i.noCanto ? ' · <span class="tag">no canto da caça</span>' : ''}</small><span class="pv">${feito ? '✓ pronto' : prevs[k]}</span></span></span></div>`;
      });
      q('lista').innerHTML = html || '<div class="st">nada lido ainda — toque em ↻ (precisa estar caçando)</div>';
    }

    // ---------- Chat em janela separada ----------
    // Com a janela aberta, o chat do jogo fica aberto mas escondido (fora da tela) e a janela copia as mensagens.
    // O que você escreve aqui vai para o campo do jogo e é enviado por ele. Avisa quando alguém escreve @seu nome.
    const IMG_CHAT = location.origin + '/assets/ui/chat.webp';
    let mensagensChat = [], anunciosChat = [], abaChat = 'conversa', chatNaoLidas = 0, chatLido = false, abriuChatDoJogo = false;
    const meuNome = () => (infoCabecalho().split(/\s+/)[0] || '').trim();
    const estiloChat = document.createElement('style');
    estiloChat.id = 'bot-calibia-chat-oculto';
    // o jogo esconde a cena quando o chat abre: com o chat fora da tela, a cena continua aparecendo
    estiloChat.textContent = '.painel.chat{position:fixed!important;left:-10000px!important;top:0!important;width:380px!important} .tela:has(> .painel.chat) > .tela__conteudo{display:flex!important}';
    // 💬 chat pela conexão ao vivo do próprio jogo (/api/v1/chat/ao-vivo): o bot escuta o WebSocket que o jogo abre,
    // sem abrir outro (o servidor só aceita uma conexão de chat por herói). Sem conexão, lê a tela como antes.
    let chatWs = null, refChat = 0;
    const esperasChat = new Map();
    const horaChat = (em) => { const d = new Date(+em || Date.now()); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
    function msgDoWs(m) {
      if (!m || m.tipo === 'anuncio' || m.texto == null) return null;
      const ins = m.insignias || {}, ap = ins.aparencia || { sexo: ins.sexo || 'masculino', versao: 1 };
      return { nome: m.nome || '', nivel: m.nivel != null ? `Nv. ${m.nivel}` : '', titulo: ins.titulo ? (nomesJogo?.[ins.titulo] || String(ins.titulo).replace(/-/g, ' ')) : '', hora: horaChat(m.em), texto: String(m.texto).trim(), rosto: `/assets/herois/${ins.classe || 'guerreiro'}-${ap.sexo || 'masculino'}-${ap.versao || 1}-rosto.webp?r=11`, minha: !!meuNome() && m.nome === meuNome(), patrono: !!m.patrono };
    }
    function guardarMsgChat(x, ids, contar) { // devolve 1 se é nova e de outra pessoa
      if (!x || (!x.texto && !x.nome)) return 0;
      x.id = `${x.nome}|${x.hora}|${x.texto}`;
      if (ids.has(x.id)) return 0;
      ids.add(x.id); mensagensChat.push(x);
      if (!contar || x.minha) return 0;
      const eu = meuNome();
      if (eu && new RegExp(`@${eu}\\b`, 'i').test(x.texto)) { status(`💬 ${x.nome} falou com você`); avisar(`💬 ${x.nome} falou com você`, x.texto); }
      return 1;
    }
    function aoMsgDoChatWs(ev) {
      if (typeof ev.data !== 'string' || ev.data === 'pong') return;
      let e; try { e = JSON.parse(ev.data); } catch { return; }
      if (e.t === 'resposta' && esperasChat.has(e.ref)) { const f = esperasChat.get(e.ref); esperasChat.delete(e.ref); f(e); return; }
      // 📢 anúncios do Mercado no chat: { tipo: 'anuncio', item: { item, lado: venda|pedido, preco, quantidade }, texto }
      const novosAn = e.t === 'inicio' ? (e.anuncios || []) : e.t === 'msg' && e.m?.tipo === 'anuncio' ? [e.m] : [];
      if (novosAn.length) {
        const idsA = new Set(anunciosChat.map((a) => a.id));
        for (const a of novosAn) if (a && a.item && !idsA.has(a.id)) { idsA.add(a.id); anunciosChat.push(a); }
        anunciosChat.sort((a, b) => (+a.em || 0) - (+b.em || 0));
        if (anunciosChat.length > 80) anunciosChat = anunciosChat.slice(-80);
      }
      const lista = e.t === 'inicio' ? (e.conversas || e.mensagens || []) : e.t === 'msg' ? [e.m] : null;
      if (!lista) return;
      const ids = new Set(mensagensChat.map((x) => x.id)); let chegaram = 0;
      for (const m of lista) chegaram += guardarMsgChat(msgDoWs(m), ids, chatLido && e.t === 'msg');
      chatLido = true;
      if (mensagensChat.length > 200) mensagensChat = mensagensChat.slice(-200);
      if (chegaram && !janelaChat) chatNaoLidas += chegaram;
    }
    function pegarChatWs(ws) {
      if (!ws || ws === chatWs || !/\/api\/v1\/chat\/ao-vivo/.test(ws.url || '')) return;
      chatWs = ws; ws.addEventListener('message', aoMsgDoChatWs);
      ws.addEventListener('close', () => { if (chatWs === ws) chatWs = null; });
    }
    const chatWsAberto = () => !!chatWs && chatWs.readyState === 1;
    // conexões novas (pega também o histórico «inicio») e a que já estava aberta (no próximo envio/ping do jogo, a cada 80 s)
    if (!window.__botCalibiaWsOrig) {
      window.__botCalibiaWsOrig = { WS: window.WebSocket, send: WebSocket.prototype.send };
      const WSo = window.WebSocket;
      window.WebSocket = new Proxy(WSo, { construct(t, a, nt) { const ws = Reflect.construct(t, a, nt); try { window.__botCalibiaPegaWs?.(ws); } catch {} return ws; } });
      WSo.prototype.send = function (...a) { try { window.__botCalibiaPegaWs?.(this); } catch {} return window.__botCalibiaWsOrig.send.apply(this, a); };
    }
    window.__botCalibiaPegaWs = pegarChatWs;
    function enviarPeloWs(texto) {
      return new Promise((ok) => {
        if (!chatWsAberto()) return ok(null);
        const ref = `bc${++refChat}`;
        const t = setTimeout(() => { esperasChat.delete(ref); ok({ ok: false, motivo: 'sem resposta' }); }, 10000);
        esperasChat.set(ref, (e) => { clearTimeout(t); ok(e); });
        try { window.__botCalibiaWsOrig.send.call(chatWs, JSON.stringify({ t: 'enviar', texto, tipo: 'conversa', ref })); } catch { clearTimeout(t); esperasChat.delete(ref); ok(null); }
      });
    }
    function lerChatDoJogo() {
      const chat = $('.painel.chat'); if (!chat) return;
      const ids = new Set(mensagensChat.map((x) => x.id)); const eu = meuNome(); let chegaram = 0;
      for (const m of $$('.chat-msg', chat)) {
        const x = { nome: $('.chat-msg__nome', m)?.innerText.trim() || '', nivel: $('.chat-msg__nivel', m)?.innerText.trim() || '', titulo: $('.chat-msg__titulo', m)?.innerText.trim() || '', hora: $('.chat-msg__hora', m)?.innerText.trim() || '', texto: $('.chat-msg__texto', m)?.innerText.trim() || '', rosto: $('.chat-msg__rosto img', m)?.getAttribute('src') || '', minha: m.classList.contains('chat-msg--minha'), patrono: !!m.querySelector('.nome-patrono') };
        if (!x.texto && !x.nome) continue;
        x.id = `${x.nome}|${x.hora}|${x.texto}`;
        if (ids.has(x.id)) continue;
        ids.add(x.id); mensagensChat.push(x);
        if (chatLido && !x.minha) {
          chegaram++;
          if (eu && new RegExp(`@${eu}\\b`, 'i').test(x.texto)) { status(`💬 ${x.nome} falou com você`); avisar(`💬 ${x.nome} falou com você`, x.texto); }
        }
      }
      chatLido = true;
      if (mensagensChat.length > 200) mensagensChat = mensagensChat.slice(-200);
      if (chegaram && !janelaChat) chatNaoLidas += chegaram;
    }
    // mantém o chat do jogo aberto (escondido) enquanto a janela estiver aberta
    // Chat do jogo fixo: com os quadros separados, ele fica aberto na coluna da esquerda em todas as abas
    // (o jogo fecha o chat ao trocar de aba; o bot reabre pelo 💬 do lugar). Fechou no ✕ → fica fechado.
    let chatJogoFechadoPorVoce = false, reabriuChatEm = 0;
    const quadrosAtivos = () => estiloTela.isConnected && estiloTela.textContent.includes('grid-template-areas');
    const chatDoJogoFixo = () => CONFIG.chatJogoFixo && !chatJogoFechadoPorVoce && quadrosAtivos();
    if (window.__botCalibiaCliqueChat) document.removeEventListener('click', window.__botCalibiaCliqueChat, true);
    window.__botCalibiaCliqueChat = (e) => {
      if (!e.isTrusted) return; // só cliques seus
      const t = e.target instanceof Element ? e.target : null; if (!t) return;
      if (t.closest('.painel.chat button[aria-label="Fechar o chat"]')) chatJogoFechadoPorVoce = true;
      else if (t.closest('.barra-lugar__chat, .chat-na-caca__botao')) chatJogoFechadoPorVoce = !!$('.painel.chat'); // estava aberto → você fechou
    };
    document.addEventListener('click', window.__botCalibiaCliqueChat, true);
    function manterChatDoJogoFixo() {
      if (!chatDoJogoFixo() || $('.painel.chat') || ocupado || Date.now() - reabriuChatEm < 2000) return;
      if ($('.aviso-novidades, [role="dialog"]')) return; // não atrapalha janelas abertas
      const b = $$('.barra-lugar__chat').find(visivel) || $$('.chat-na-caca__botao').find(visivel);
      if (b && b.getAttribute('aria-pressed') !== 'true') { reabriuChatEm = Date.now(); b.click(); }
    }
    function manterChatAberto() {
      if (!janelaChat) return;
      if (chatWsAberto() && mensagensChat.length) return; // a conexão do jogo já traz as mensagens (sem nenhuma ainda: abre o chat do jogo uma vez para pegar o histórico)
      if (chatDoJogoFixo()) document.getElementById(estiloChat.id)?.remove(); else if (!document.getElementById(estiloChat.id)) document.head.appendChild(estiloChat);
      if (ocupado || emLuta() || abaAtual() !== 'aba-caca') return;
      const b = $$('.chat-na-caca__botao').find(visivel);
      if (b && b.getAttribute('aria-pressed') !== 'true') { b.click(); abriuChatDoJogo = true; }
    }
    async function enviarNoChat(texto) {
      texto = texto.trim().slice(0, 200); if (!texto) return false;
      const r = await enviarPeloWs(texto); // pela conexão do jogo, sem mexer na tela
      if (r?.ok) return true;
      if (r && r.motivo !== 'sem resposta') { status(`chat: o jogo recusou a mensagem (${r.motivo || 'motivo desconhecido'}${r.esperarAte ? `, espere até ${horaChat(r.esperarAte)}` : ''})`); return false; }
      let entrada = $('.painel.chat .chat__entrada');
      if (!entrada) {
        if (ocupado) { status('chat: o bot está ocupado, a mensagem vai quando ele terminar'); if (!(await esperar(() => !ocupado, 60000))) return false; }
        gv('aba-caca')?.click(); await sleep(500);
        const b = $$('.chat-na-caca__botao').find(visivel); if (b && b.getAttribute('aria-pressed') !== 'true') { b.click(); abriuChatDoJogo = true; }
        entrada = await esperar(() => $('.painel.chat .chat__entrada'), 4000);
        if (!entrada) { status('chat: não consegui abrir o chat do jogo'); return false; }
      }
      const conversa = $('.painel.chat [data-guia="chat-aba-conversa"]'); // abas Conversa, Anúncios e Grupo: a mensagem vai para a que estiver aberta
      if (conversa && conversa.getAttribute('aria-selected') !== 'true') {
        conversa.click(); await sleep(200);
        entrada = conversa.getAttribute('aria-selected') === 'true' && (await esperar(() => $('.painel.chat .chat__entrada'), 2000));
        if (!entrada) { status('chat: a aba Conversa não abriu'); return false; }
      }
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(entrada, texto);
      entrada.dispatchEvent(new Event('input', { bubbles: true }));
      const enviar = await esperar(() => { const e = $('.painel.chat .chat__enviar'); return e && !e.disabled && e; }, 2000);
      if (!enviar) { status('chat: o botão Enviar não liberou'); return false; }
      enviar.click();
      await esperar(() => !$('.painel.chat .chat__entrada')?.value, 3000);
      return true;
    }
    const tempoMerc = (ms) => { const m = Math.max(1, Math.round(Math.abs(ms) / 60000)); return m < 60 ? `${m} min` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} ${Math.round(m / 1440) === 1 ? 'dia' : 'dias'}`; };
    const idadeMerc = (o) => { const ag = Date.now(), p = []; if (o.criadaEm) p.push(`criado há ${tempoMerc(ag - o.criadaEm)}`); if (o.venceEm) p.push(o.venceEm - ag > 5 * 365 * 864e5 ? 'não vence' : o.venceEm > ag ? `vence em ${tempoMerc(o.venceEm - ag)}` : 'vencido'); return p.length ? `<small class="ta">${p.join(' · ')}</small>` : ''; };
    // ---------- 🏪 janela do Mercado: tudo pela API do jogo (/api/v1/mercado/…) ----------
    // Lista de itens por categoria (Todos, Para você, Equipamentos, Gemas, Fragmentos, Espólios, Mochila). Escolhendo um item,
    // uma tela só mostra as ofertas à venda e os pedidos de compra dele, com Criar anúncio e Criar pedido embaixo.
    // Minhas ofertas (cancelar) e Anúncios (do chat) ficam nos botões de cima. Comprar, vender, anunciar, pedir e cancelar sempre pedem confirmação.
    const IMG_MERCADO = location.origin + '/assets/ui/banca.webp';
    let janelaMercado = null, abaMercado = 'itens', catMercado = '', buscaMercado = '', itemAbertoMercado = '', dadosMercado = null, lendoMercado = false, msgMercado = '', mexendoMercado = false;
    const filtroMercado = { nivel: '', classe: '', selado: '', tom: '' }; // filtros da lista (Ofertas, Pedidos e Vender)
    const filtroMercadoLigado = () => Object.values(filtroMercado).some(Boolean);
    function passaFiltroMercado(id) {
      const f = filtroMercado, sel = /-selado(-tom)?$/.test(id), tom = /-tom$/.test(id);
      if ((f.selado === 'so' && !sel) || (f.selado === 'sem' && sel) || (f.tom === 'so' && !tom) || (f.tom === 'sem' && tom)) return false;
      if (f.nivel || f.classe) {
        const d = defDoItem(id);
        if (!d) return false;
        if (f.nivel && +(d.nivel || 0) !== +f.nivel) return false;
        if (f.classe && !(d.classes || []).includes(f.classe)) return false;
      }
      return true;
    }
    // 💰 faixa de preço do Mercado (Mínimo / Máximo que o jogo aceita), calculada pela mesma conta do jogo: o bot acha no
    // código do jogo a função que devolve {minimo, referencia, maximo}, junta as funções e valores de que ela depende e
    // a roda à parte. Se o jogo mudar e não der para montar, o diálogo fica só com o Sugerido (o servidor confere o preço).
    // montarContaDoJogo(chave, marca, testar): acha no pacote a função que contém `marca`, monta com o que ela usa e
    // devolve a função (ou null). testar(fn) roda a função em casos reais, para achar nomes que só aparecem em alguns ramos.
    const contasDoJogo = {};
    function montarContaDoJogo(chave, marca, testar) {
      const c = (contasDoJogo[chave] ||= {});
      if ('fn' in c) return Promise.resolve(c.fn);
      return (c.p ||= (async () => {
        try {
          const url = [...document.querySelectorAll('script[src]')].map((x) => x.src).find((u) => u.startsWith(location.origin) && /\/assets\/index-[\w-]+\.js/.test(u));
          const T = await (await fetch(url)).text(), M = await import(url);
          const fim = T.indexOf(marca);
          const ini = T.lastIndexOf('function ', fim), nome = T.slice(ini + 9, T.indexOf('(', ini));
          if (fim < 0 || !/^[\w$]+$/.test(nome)) throw new Error('conta não achada');
          const ex = {};
          for (const p of T.slice(T.lastIndexOf('export{') + 7, T.lastIndexOf('}')).split(',')) { const [l, , x] = p.trim().split(/\s+/); if (x) ex[l] = x; }
          const pular = (k) => { const q = T[k]; k++; while (k < T.length && T[k] !== q) { if (T[k] === '\\') k++; else if (q === '`' && T[k] === '$' && T[k + 1] === '{') { let d = 0; for (; k < T.length; k++) { if (T[k] === '{') d++; else if (T[k] === '}') { d--; if (!d) break; } else if ('`"\''.includes(T[k])) k = pular(k); } } k++; } return k; };
          const fimExpr = (k) => { let d = 0; for (; k < T.length; k++) { const c = T[k]; if ('`"\''.includes(c)) { k = pular(k); continue; } if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) { if (!d) break; d--; } else if ((c === ',' || c === ';') && !d) break; } return k; };
          const fimBloco = (k) => { let d = 0; for (; k < T.length; k++) { const c = T[k]; if ('`"\''.includes(c)) { k = pular(k); continue; } if (c === '{') d++; else if (c === '}') { d--; if (!d) return k; } } return -1; };
          const definicao = (n, perto) => { // a definição mais próxima de quem usa (o pacote tem nomes repetidos em escopos diferentes)
            const e = n.replace(/\$/g, '\\$'), ds = []; let m;
            const rf = new RegExp(`(?<![\\w$.])function ${e}\\(`, 'g');
            while ((m = rf.exec(T))) { const b = T.indexOf('{', T.indexOf(')', m.index)); ds.push({ pos: m.index, src: T.slice(m.index, fimBloco(b) + 1), f: 1 }); }
            const rv = new RegExp(`(?:[,;{]|var |let |const )${e}=(?![=>])`, 'g');
            while ((m = rv.exec(T))) { const st = m.index + m[0].length; ds.push({ pos: m.index, src: T.slice(st, fimExpr(st)), f: 0 }); }
            return ds.sort((a, b) => Math.abs(a.pos - perto) - Math.abs(b.pos - perto))[0] || null;
          };
          const RES = new Set('let var const function return if else for while do new typeof instanceof in of void null undefined true false this Math Number String Object Array Infinity NaN Date JSON Set Map WeakSet WeakMap isFinite parseInt parseFloat break continue switch case default throw try catch finally delete await async class extends super yield'.split(' '));
          const nomes = (src) => { let s = ''; for (let k = 0; k < src.length; k++) { const c = src[k]; if ('`"\''.includes(c)) { k++; while (k < src.length && src[k] !== c) { if (src[k] === '\\') k++; k++; } s += ' 0 '; continue; } s += c; } return [...new Set([...s.replace(/\.\.\./g, ' ').matchAll(/(?<![\w$.])([A-Za-z_$][\w$]*)(?![\w$])(?!\s*:(?!:))/g)].map((x) => x[1]))].filter((x) => !RES.has(x)); };
          const tem = {}, ordem = [];
          const precisa = (n, perto) => { if (n in tem) return; if (ex[n]) { tem[n] = { ex: ex[n] }; return; } const d = definicao(n, perto); tem[n] = d; if (!d) return; for (const i of nomes(d.src)) if (i.length > 1 || i === 'z') precisa(i, d.pos); ordem.push(n); };
          const montar = (extras) => {
            for (const x of extras) precisa(x, ini);
            let code = 'var l=(a)=>a;\n' + Object.keys(tem).filter((k) => tem[k]?.ex).map((k) => `const ${k}=EX[${JSON.stringify(tem[k].ex)}];`).join('\n') + '\n';
            for (const n of ordem) code += tem[n].f ? tem[n].src + '\n' : `var ${n}=${tem[n].src};\n`;
            return new Function('EX', code + `return ${nome};`)(M);
          };
          precisa(nome, ini);
          // roda nos casos reais: nome que faltou entra e monta de novo
          const extras = [];
          let fn = null;
          for (let i = 0; i < 30; i++) {
            let faltou = null;
            try { fn = montar(extras); await testar(fn); } catch (e) { faltou = (e.message.match(/^([\w$]+) is not defined/) || [])[1]; fn = null; if (!faltou || extras.includes(faltou)) throw e; extras.push(faltou); }
            if (fn) break;
          }
          c.fn = fn;
        } catch (e) { console.warn(`[bot-calibia] conta do jogo (${chave}):`, e.message); c.fn = null; }
        return c.fn;
      })());
    }
    function montarFaixaMercado() {
      return montarContaDoJogo('faixa', ',referencia:n,maximo:Math.max(', async (fn) => { const defs = fichaJogo?.R || (await carregarFichaDoJogo().catch(() => null))?.R || {}; for (const id of Object.keys(defs)) fn(id, 100); });
    }
    async function faixaMercado(id) { // {minimo, maximo} ou null
      const fn = await montarFaixaMercado();
      if (!fn) return null;
      try { const f = fn(id, dadosMercado?.medianas?.[id] ?? null); return f && f.maximo >= f.minimo && f.minimo > 0 ? f : null; } catch { return null; }
    }
    function infoItemMercado(id) { // "botas-de-aco*5+7-selado-tom" → nome, imagem
      const m = String(id || '').match(/^(.+?)(\*\d+)?(\+\d+)?(-selado)?(-tom)?$/) || [];
      const base = m[1] || String(id || '');
      let nome = nomesJogo?.[base] || fichaJogo?.R?.[base]?.nome || base.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
      if (m[3]) nome += ' ' + m[3];
      if (m[2]) nome += ' ★' + m[2].slice(1);
      const extra = [m[4] ? 'selado' : '', m[5] ? 'do Tom' : ''].filter(Boolean).join(', ');
      return { nome, extra, img: imgItemJogo(base) };
    }
    // as peças Ancestrais (320 a 420) e Imortais (440 em diante) o jogo calcula por fórmula: não vêm ao percorrer a lista de itens, só pedindo pelo id
    function idsPecasAltas() {
      const R = fichaJogo?.R, ids = []; if (!R) return ids;
      const TIPOS = ['espada', 'arco', 'varinha', 'escudo', 'livro', 'aljava', 'elmo', 'armadura', 'calca', 'botas', 'capuz-de-couro', 'cota-de-couro', 'calca-de-couro', 'botas-de-couro', 'chapeu', 'manto', 'calca-de-tecido', 'botas-de-tecido'];
      for (let nv = 320; nv <= 900; nv += 20) for (const t of TIPOS) { const id = `${nv >= 440 ? 'c5' : 'c4'}-${t}-${nv}`; try { if (R[id]) ids.push(id); } catch {} }
      return ids;
    }
    function imgItemJogo(id) { // o mesmo caminho que o jogo monta para a imagem do item (gema, fragmento, ícone próprio)
      const d = fichaJogo?.R?.[id];
      const c = d?.gema ? `/assets/gemas/${d.gema}.webp` : d?.fragmento ? `/assets/itens/fragmento-${Math.min(+d.fragmento, 420)}.webp` : `/assets/itens/${d?.icone ?? d?.base ?? id}.webp`;
      return location.origin + c;
    }
    function imgCatMercado(k, primeiro, p) { // a imagem de cada categoria, como na lista do Mercado do jogo
      if (k === '') return IMG_MERCADO;
      if (k === 'mochila') return location.origin + '/assets/ui/aba-mochila.webp';
      if (k === 'fragmento') return location.origin + '/assets/itens/fragmento.webp';
      if (k === 'espolio') return imgItemJogo('pata-de-lobo');
      const id = primeiro || (k === 'gema' ? 'safira' : k === 'aparencia' ? 'ap-varinha-da-fenix' : p?.equipamento?.arma);
      return id ? imgItemJogo(id) : location.origin + '/assets/ui/vender.webp';
    }
    // 📋 ficha do item (atributos e comparação "O seu × Este"): usa as próprias funções do jogo,
    // exportadas pelo pacote dele (a lista de itens e a que monta os atributos), achadas pelo formato do código.
    let fichaJogo = null, lendoFicha = null;
    function carregarFichaDoJogo() {
      if (fichaJogo || lendoFicha) return lendoFicha || Promise.resolve(fichaJogo);
      lendoFicha = (async () => {
        let etapasTrofeu = null, etapasChefes = null;
        try {
          const url = [...document.querySelectorAll('script[src]')].map((x) => x.src).find((u) => u.startsWith(location.origin) && /\/assets\/index-[\w-]+\.js/.test(u));
          if (!url) throw new Error('sem pacote');
          const t = await (await fetch(url)).text();
          const exp = t.slice(t.lastIndexOf('export{') + 7, t.lastIndexOf('}')), mapa = {};
          for (const p of exp.split(',')) { const [l, , x] = p.trim().split(/\s+/); if (x) mapa[l] = x; }
          const nTz = t.match(/function [\w$]+\(\{def:e,dono:t,nivelDeQuemUsa:n,emLinhas:r=!1\}\)\{let i=([\w$]+)\(e,t,n\)/)?.[1];
          const nR = t.match(/[\w$]+=t\?([\w$]+)\[t\]:void 0;return\(0,[\w$]+\.jsxs\)\(`div`,\{className:`ficha`/)?.[1];
          const nTom = t.match(/([\w$]+)=([\w$]+)\(e\),[\w$]+=Object\.keys\(\1\)\.filter\(e=>([\w$]+)\(e\)&&!([\w$]+)\(e\)\)\.map\(e=>[\w$]+\[e\]\)\.sort/)?.[4]; // venda do Tom: espólio && !especial(e)
          const et = t.match(/=\[`bronze`,`prata`,`ouro`\],[\w$]+=\{[^}]*\},[\w$]+=\{bronze:([\d.]+),prata:([\d.]+),ouro:([\d.]+)\}/); // pesos das metas dos troféus
          etapasTrofeu = et ? { bronze: +et[1], prata: +et[2], ouro: +et[3] } : null;
          const ec = t.match(/=\[\{vitorias:(\d+),parte:([\d.]+)\},\{vitorias:(\d+),parte:([\d.]+)\},\{vitorias:(\d+),parte:([\d.]+)\}\]/); // troféus dos chefes do Tom
          etapasChefes = ec ? [[+ec[1], +ec[2]], [+ec[3], +ec[4]], [+ec[5], +ec[6]]].map(([vitorias, parte]) => ({ vitorias, parte })) : null;
          const objNum = (k) => { const i = t.indexOf(`={"${k}":`); if (i < 0) return null; const m = t.slice(i + 1, i + 20000).match(/^\{[^}]*\}/); return m ? Object.fromEntries([...m[0].matchAll(/"?([\w-]+)"?:(\d+(?:\.\d+)?)/g)].map((x) => [x[1], +x[2]])) : null; }; // chaves com e sem aspas
          const bronzeColecao = { ...(objNum('rabo-de-rato') || {}), ...(objNum('rabo-do-munster') || {}) }; // espólios das áreas + prêmios dos chefes
          const M = await import(url);
          const R = M[mapa[nR]], tz = M[mapa[nTz]], especialDoTom = nTom && typeof M[mapa[nTom]] === 'function' ? M[mapa[nTom]] : null;
          if (!R || typeof tz !== 'function') throw new Error('formato mudou');
          const lista = (ok) => Object.values(M).find((v) => Array.isArray(v) && v.length > 3 && v[0] && typeof v[0] === 'object' && ok(v[0])) || null;
          const chefes = lista((x) => x.id && x.nome && 'nivelMinimo' in x && x.contrato && x.premio && x.area); // chefes do Tom
          const pedidoContrato = Object.values(M).find((v) => typeof v === 'function' && /\.contrato\.primeiro\?/.test(String(v)) && /marcas:/.test(String(v))) || null; // (chefe, curto) → { abates, espolios, marcas }
          const dungeons = lista((x) => x.id && x.nome && 'nivelMinimo' in x && x.chave?.receita);          // masmorras e as chaves delas
          // espólios de cada área, na ordem do jogo ({bueiros:{comunsPorBau:…,espolios:[vp(`rabo-de-rato`,…),…]},…})
          const areasEspolios = [];
          const ia = t.indexOf('={bueiros:{comunsPorBau:');
          if (ia >= 0) {
            const bloco = t.slice(ia, ia + 400000), marcas = [...bloco.matchAll(/[{,]"?([\w-]+)"?:\{comunsPorBau:/g)];
            marcas.forEach((m, k) => {
              const trecho = bloco.slice(m.index, k + 1 < marcas.length ? marcas[k + 1].index : m.index + 6000), e = trecho.match(/espolios:\[([^\]]*)\]/);
              const itens = e ? [...e[1].matchAll(/[\w$]+\(`([\w-]+)`/g)].map((x) => x[1]) : [];
              if (itens.length) areasEspolios.push({ area: m[1], itens });
            });
          }
          // áreas mais novas: o jogo monta os espólios por código, 6 por área (3 comuns, 2 incomuns, 1 raro) na ordem de uma lista
          try {
            const rx = (v) => v.replace(/\$/g, '\\$');
            for (const m of t.matchAll(/function ([\w$]+)\(e,t,n\)\{let r=([\w$]+)\.slice\(e\*6,e\*6\+6\)/g)) {
              const ma = t.match(new RegExp(`Object\\.fromEntries\\(([\\w$]+)\\.map\\(\\(e,t\\)=>\\[e\\.id,${rx(m[1])}\\(t,e,`)); if (!ma) continue;
              const ia2 = t.search(new RegExp(`[,;{ ]${rx(m[2])}=\\[\\[`)), is2 = t.search(new RegExp(`[,;{ ]${rx(ma[1])}=\\[\\{id:`));
              if (ia2 < 0 || is2 < 0) continue;
              const itensA = [...t.slice(ia2, t.indexOf(']]', ia2) + 2).matchAll(/\[`([\w-]+)`,/g)].map((x) => x[1]);
              const ids = [...t.slice(is2, is2 + 200000).matchAll(/\{id:`([\w-]+)`,nome:/g)].slice(0, Math.floor(itensA.length / 6)).map((x) => x[1]);
              ids.forEach((area, k) => { if (!areasEspolios.some((a) => a.area === area)) areasEspolios.push({ area, itens: itensA.slice(k * 6, k * 6 + 6) }); });
              // a meta do bronze delas vem pela raridade ({comum:2390,incomum:260,raro:130}), não espólio por espólio
              const mb = t.match(new RegExp(`=\\{comum:([\\de.]+),incomum:([\\de.]+),raro:([\\de.]+)\\},[\\w$]+=Object\\.fromEntries\\(${rx(ma[1])}\\.flatMap\\(e=>[\\w$]+\\[e\\.id\\]\\.espolios`));
              if (mb) itensA.forEach((id, k) => { bronzeColecao[id] ??= +mb[k % 6 < 3 ? 1 : k % 6 < 5 ? 2 : 3]; });
            }
          } catch {}
          // loja do Chefe do Mundo (Tesouros, por Insígnias): os estilhaços das recompensas saem dela
          const il = t.indexOf('=[{id:`bau-azul`,preco:');
          const lojaMundo = il >= 0 ? [...t.slice(il, t.indexOf(']', il)).matchAll(/id:`([\w-]+)`/g)].map((x) => x[1]) : [];
          // recompensas do Tom: anel (item), mascote ou aparência ({id:`chama-errante`,item:``,mascote:`chama-errante`,receita:…})
          const recompensasInfo = {};
          for (const m of t.matchAll(/\{id:`([\w-]+)`,item:`([\w-]*)`,(?:mascote:`([\w-]+)`,|aparencia:(\d+),)?receita:/g)) recompensasInfo[m[1]] = { item: m[2] || '', mascote: m[3] || '', aparencia: m[4] ? +m[4] : null };
          for (const r of Object.values(recompensasInfo)) if (r.mascote) { const mm = t.match(new RegExp(`\\{id:\`${r.mascote}\`,nome:l\\(\`([^\`]+)\`[^}]*?monstro:\`([\\w-]+)\``)); r.nome = mm?.[1] || ''; r.monstro = mm?.[2] || r.mascote; } // nome e arte do mascote no jogo
          // nomes das peças do Conjunto Astral por classe ({guerreiro:[l(`Espada Astral`…),l(`Escudo Astral`…)]} e {guerreiro:{cabeca:l(`Elmo Astral`…),…}})
          const nomesAstral = {};
          try {
            const ia3 = t.search(/=\{guerreiro:\[l\(`[^`]*Astral/), ib3 = t.search(/=\{guerreiro:\{cabeca:l\(`[^`]*Astral/);
            if (ia3 >= 0) for (const m of t.slice(ia3, ia3 + 1500).matchAll(/(guerreiro|arqueiro|mago):\[l\(`([^`]+)`[^\]]*?l\(`([^`]+)`/g)) { nomesAstral[`arma-${m[1]}`] = m[2]; nomesAstral[`mao-secundaria-${m[1]}`] = m[3]; }
            if (ib3 >= 0) for (const m of t.slice(ib3, ib3 + 3000).matchAll(/(guerreiro|arqueiro|mago):\{([^}]*)\}/g)) for (const x of m[2].matchAll(/(cabeca|armadura|pernas|pes):l\(`([^`]+)`/g)) nomesAstral[`${x[1]}-${m[1]}`] = x[2];
          } catch {}
          // nomes de arquivo dos monstros que o jogo troca (latrivan → ignareth): Tabela={…},fn=e=>Tabela[e]??e,…/assets/cenarios/${fn(e)}
          const arteMonstro = {};
          try {
            const fn = t.match(/\/assets\/cenarios\/\$\{([\w$]+)\(e\)\}/)?.[1], re = (x) => x.replace(/\$/g, '\\$');
            const nT = fn && t.match(new RegExp(`[,;\\s]${re(fn)}=e=>([\\w$]+)\\[e\\]\\?\\?e`))?.[1];
            const m = nT && t.match(new RegExp(`[,;\\s]${re(nT)}=(\\{[^{}]*\\})`));
            if (m) for (const x of m[1].matchAll(/"?([\w-]+)"?:`([\w-]+)`/g)) arteMonstro[x[1]] = x[2];
          } catch {}
          // eventos com monstros (Natal…): nome, quando abre, os monstros, os troféus do evento e as metas de bronze, prata e ouro
          const eventos = []; let etapasEvento = null;
          try {
            const mt = t.match(/([\w$]+)=\{bronze:([\de.]+),prata:([\de.]+),ouro:([\de.]+)\},[\w$]+=\1\.bronze/);
            etapasEvento = mt ? [+mt[2], +mt[3], +mt[4]] : null;
            for (const m of t.matchAll(/fantasias:\[((?:\{id:`[\w-]+`,nome:`[^`]+`\},?)+)\]/g)) {
              const cab = [...t.slice(Math.max(0, m.index - 20000), m.index).matchAll(/\{id:`[\w-]+`,nome:l\(`([^`]+)`,`[^`]*`\),tema:`([\w-]+)`,anuncioEm:.{0,60}?abreEm:[\w$]+\((\d+),(\d+),(\d+)/g)].pop(); if (!cab) continue;
              const monstros = [...m[1].matchAll(/id:`([\w-]+)`,nome:`([^`]+)`/g)].map((x) => ({ id: x[1], nome: x[2] })), abre = Date.UTC(+cab[3], cab[4] - 1, +cab[5], 3), ja = eventos.find((e) => e.tema === cab[2]);
              if (ja) { ja.abre = Math.min(ja.abre, abre); for (const x of monstros) if (!ja.monstros.some((y) => y.id === x.id)) ja.monstros.push(x); } else eventos.push({ tema: cab[2], nome: cab[1], abre, monstros, trofeus: [] });
            }
            for (const m of t.matchAll(/\{id:`([\w-]+)`,tema:`([\w-]+)`,ano:\d+,nome:l\(`([^`]+)`,/g)) eventos.find((e) => e.tema === m[2])?.trofeus.push({ id: m[1], nome: m[3] });
          } catch {}
          fichaJogo = { R, eventos, etapasEvento, tz, especialDoTom, etapasTrofeu, etapasChefes, arteMonstro, chefes, dungeons, pedidoContrato, bronzeColecao: Object.keys(bronzeColecao).length ? bronzeColecao : null, areasEspolios, lojaMundo, recompensasInfo, nomesAstral };
        } catch (e) { fichaJogo = { erro: e.message, etapasTrofeu }; }
        lendoFicha = null;
        return fichaJogo;
      })();
      return lendoFicha;
    }
    const defDoItem = (id) => fichaJogo?.R?.[String(id || '').replace(/(-selado)?(-tom)?$/, '')] || null;
    function linhasFicha(lista) {
      let h = '';
      const at = lista.filter((x) => x.tipo === 'atributo');
      if (at.length) h += '<table>' + at.flatMap((x) => (x.celulas || [{ nome: x.texto, valor: '' }]).map((c, i) => `<tr${x.soDoEquipado ? ' class="perde"' : ''}><td>${esc(c.nome)}${c.teto ? ` <small>teto ${esc(c.teto)}</small>` : ''}${c.sub ? ` <small>${esc(c.sub)}</small>` : ''}</td><td>${esc(c.valor)}</td><td>${i === 0 && x.diferenca ? `<span class="${x.diferenca.melhor ? 'mais' : 'menos'}">${esc(x.diferenca.texto)}</span>` : ''}</td></tr>`)).join('') + '</table>';
      for (const x of lista) {
        if (x.tipo === 'poder' && x.poder) h += `<div class="pd"><b>${esc(x.poder.nome)}</b> ${esc(x.poder.efeito || '')}${x.poder.nota ? `<small>${esc(x.poder.nota)}</small>` : ''}</div>`;
        else if (x.tipo === 'texto' || x.tipo === 'dica') h += `<div class="tx2">${esc(x.texto)}</div>`;
        else if (x.tipo === 'aviso') h += `<div class="tx2 av">${esc(x.texto)}</div>`;
        else if (x.tipo === 'cresce' || x.tipo === 'teto') h += `<div class="tx2">${esc(x.texto)}</div>`;
        else if (x.tipo === 'onde') h += `<div class="tx2${Array.isArray(x.onde) && x.onde.some((o) => o.vale === false) ? ' av' : ''}">${esc(x.texto)}</div>`;
      }
      const sel = lista.filter((x) => x.tipo === 'etiqueta');
      if (sel.length) h += `<div class="sl">${sel.map((x) => `<span>${esc(x.curto || x.texto)}</span>`).join('')}</div>`;
      const req = lista.filter((x) => x.tipo === 'requisito');
      if (req.length) h += req.map((x) => `<div class="${x.requisito === true ? 'ok' : x.requisito === false ? 'no' : ''}">${x.requisito === true ? '✓ ' : x.requisito === false ? '✕ ' : ''}${esc(x.texto)}</div>`).join('');
      return h;
    }
    function fichaMercado(id, p) {
      if (!fichaJogo) { carregarFichaDoJogo().then(() => renderJanelaMercado()); return '<div class="fc"><div class="d">lendo os atributos…</div></div>'; }
      if (fichaJogo.erro) return `<div class="fc"><div class="d">não consegui ler os atributos (${esc(fichaJogo.erro)})</div></div>`;
      const def = defDoItem(id);
      if (!def) return '';
      let este, seu;
      try { este = fichaJogo.tz(def, p || undefined) || []; } catch { este = []; }
      const lado = (rot, d, corpo, cls = '') => {
        const i = d ? infoItemMercado(d.id) : null;
        return `<div class="ld ${cls}"><div class="rt">${rot}</div>${d ? `<div class="ti"><img src="${esc(i.img)}" alt="" onerror="this.style.visibility='hidden'"><span>${esc(i.nome)}</span></div><div class="rt">Atributos</div>${corpo}` : '<div class="d">nada equipado aqui</div>'}</div>`;
      };
      if (!def.slot) return este.length ? `<div class="fc"><div class="ld este" style="flex:1"><div class="rt">Atributos</div>${linhasFicha(este)}</div></div>` : '';
      const idSeu = p?.equipamento?.[def.slot], defSeu = idSeu ? fichaJogo.R[idSeu] : null;
      try { seu = defSeu ? fichaJogo.tz(defSeu, undefined, p?.nivel) || [] : []; } catch { seu = []; }
      let vd = '';
      if (p) {
        if (def.classes && !def.classes.includes(p.classe)) vd = '<span class="vd cl">Não é da sua classe</span>';
        else if ((def.nivel || 1) > p.nivel) vd = `<span class="vd cl">Precisa do nível ${def.nivel}</span>`;
        else if (idSeu === def.id) vd = '<span class="vd ig">= Igual ao seu</span>';
        else {
          const difs = este.filter((x) => x.diferenca), m = difs.filter((x) => x.diferenca.melhor).length;
          if (!defSeu || (m && m === difs.length)) vd = '<span class="vd me">▲ Melhor que o seu</span>';
          else if (difs.length && !m) vd = '<span class="vd pi">▼ Pior que o seu</span>';
          else if (difs.length) vd = '<span class="vd ig">± Uns melhores, outros piores</span>';
        }
      }
      return `<div class="fc0">${vd}<div class="fc">${lado('O seu', defSeu, linhasFicha(seu))}${lado('Este', def, linhasFicha(este), 'este')}</div></div>`;
    }
    const NIVEIS_ITENS = [1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340, 360, 380, 400, 420];
    const CATS_MERCADO = [
      ['paraVoce', 'Para você', 'Do seu nível e dos próximos', '🟢'],
      ['equipamento', 'Equipamentos', 'Armas, armaduras e escudos', '🛡️'],
      ['aparencia', 'Aparências', 'Visuais para o herói', '👕'],
      ['gema', 'Gemas', 'Põem + nos itens, no Ferreiro', '💎'],
      ['fragmento', 'Fragmentos', 'Sobem o grau dos itens', '🗡️'],
      ['espolio', 'Espólios', 'Para a coleção e os contratos do Tom', '🐾'],
    ];
    const niveisParaVoce = (nv) => { const i = Math.max(0, NIVEIS_ITENS.filter((n) => n <= (+nv || 1)).length - 1); return NIVEIS_ITENS.slice(i, i + 3); }; // o seu nível de itens e os 2 seguintes
    async function lerCategoriasMercado(id, p) {
      const q = encodeURIComponent(id), cats = {};
      const ler = (extra) => lerJson(`/api/v1/mercado/ofertas?personagem=${q}&${extra}`).catch(() => null);
      const lerPed = (t) => lerJson(`/api/v1/mercado/pedidos?personagem=${q}&tipo=${t}`).catch(() => null);
      const tipos = ['equipamento', 'aparencia', 'gema', 'fragmento', 'espolio'];
      const niveis = p?.classe ? niveisParaVoce(p.nivel) : [];
      const res = await Promise.all([...tipos.map((t) => ler(`tipo=${t}`)), ...niveis.map((n) => ler(`tipo=equipamento&classe=${encodeURIComponent(p.classe)}&nivel=${n}`))]);
      const ped = await Promise.all(tipos.map(lerPed));
      tipos.forEach((t, i) => { cats[t] = { ofertas: res[i]?.ofertas || [], resumo: res[i]?.resumo || {}, pedidos: ped[i]?.pedidos || [] }; });
      const pv = { ofertas: [], resumo: {}, niveis, pedidos: [] };
      res.slice(tipos.length).forEach((r) => { pv.ofertas.push(...(r?.ofertas || [])); Object.assign(pv.resumo, r?.resumo || {}); });
      cats.paraVoce = pv;
      return cats;
    }
    async function lerMercado(forcar) {
      if (lendoMercado || (!forcar && dadosMercado && Date.now() - dadosMercado.em < 60000)) return;
      const id = idPersonagem(); if (!id) return;
      lendoMercado = true; renderJanelaMercado();
      try {
        const q = encodeURIComponent(id);
        const [of, pe, su, ol, est] = await Promise.all([lerJson(`/api/v1/mercado/ofertas?personagem=${q}`), lerJson(`/api/v1/mercado/pedidos?personagem=${q}`), lerJson('/api/v1/mercado/sugeridos'), lerJson(`/api/v1/mercado/ouro-livre?personagem=${q}`), lerEstadoDoJogo(forcar ? 0 : 15000), nomesDoJogo()]);
        const cats = await lerCategoriasMercado(id, est?.personagem);
        dadosMercado = { em: Date.now(), cats, ofertas: of?.ofertas || [], resumo: of?.resumo || {}, medias: of?.medias || {}, pedidos: pe?.pedidos || [], sugeridos: su?.sugeridos || {}, medianas: su?.medianas || {}, ouroNoMercado: ol?.ouroNoMercado ?? null, p: est?.personagem || null };
      } catch (e) { msgMercado = '❌ não deu para ler o Mercado: ' + e.message; }
      finally { lendoMercado = false; }
      renderJanelaMercado();
    }
    async function acaoMercado(caminho, corpo, texto) {
      if (mexendoMercado) return;
      mexendoMercado = true; msgMercado = '⏳ ' + texto + '…'; renderJanelaMercado();
      try {
        const r = await fetch(`/api/v1/mercado/${caminho}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify(corpo) });
        const j = await r.json().catch(() => null);
        if (!r.ok) msgMercado = `❌ o jogo recusou${j?.error?.message ? `: ${j.error.message}` : ` (${r.status})`}`;
        else {
          const levou = j?.levou, pediu = j?.pedidas, total = j?.recebido ?? j?.total, chegou = j?.naHora?.levou;
          msgMercado = `✅ ${texto}${levou != null && pediu != null && levou < pediu ? ` (só ${fmt(levou)} de ${fmt(pediu)})` : ''}${total != null ? ` · ${fmt(total)} ouro` : ''}${chegou ? ` · ${fmt(chegou)} chegaram na hora` : ''}`;
        }
        status('🏪 Mercado: ' + msgMercado.slice(2));
      } catch (e) { msgMercado = '❌ ' + e.message; }
      mexendoMercado = false; estadoJogo = null;
      await lerMercado(true);
    }
    const HTML_JANELA_MERCADO = `<style>
    .jm{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:0 10px 10px;box-sizing:border-box;min-height:100%;display:flex;flex-direction:column;position:relative}
    .jm .jp{--px:.55px;position:absolute;inset:0;z-index:5;background:#000a;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;font-family:"Jersey 15",system-ui,sans-serif;font-size:15px}.jm .jp .painel{padding:calc(18 * var(--px)) calc(22 * var(--px));display:flex;flex-direction:column}.jm .jp .bancada__confirmar{font-size:15px}.jm .jp .venda__aviso-especial{font-size:15px;line-height:1.25}.jm .jp .botao{font-family:inherit;color:#f4efe6}.jm .jp .botao:disabled{opacity:.45;cursor:default}.jm .jp .jp-q .botao{width:auto;min-height:0;padding:3px 9px;font-size:15px}
    .jm .jp-c{width:100%;max-width:400px;margin:0;box-sizing:border-box}.jm .jp-t{display:flex;align-items:center;gap:9px;margin-bottom:8px;font-size:15px}.jm .jp-t img{width:44px;height:44px;object-fit:contain;image-rendering:pixelated;flex:none}.jm .jp-t small{display:block;font-size:11px;opacity:.75}
    .jm .jp-fx{font-size:11.5px;color:#c9b48a;margin:4px 0 2px}.jm .jp-pb{display:flex;gap:5px;margin:4px 0}.jm .jp-pb .botao{flex:1}.jm .jp-pb .comerciante__preco--marcado{outline:2px solid #ffd36b;color:#ffd36b}.jm .jp-l{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:6px 0}.jm .jp-l input{width:90px;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;padding:4px 6px;text-align:right}.jm .jp-q{display:flex;align-items:center;gap:4px}.jm .jp-q input{width:64px}
    .jm h3{margin:0 -10px 6px;padding:10px 10px 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move;border-bottom:1px solid #8a6a2f55}
    .jm .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
    .jm .abas{display:flex;gap:3px;flex-wrap:wrap;margin-bottom:6px}.jm .abas button{flex:1;border:1px solid #8a6a2f;border-radius:6px;background:#1a140e;color:#c9b48a;font:inherit;font-size:11.5px;padding:4px 2px;cursor:pointer;white-space:nowrap}.jm .abas button.on{background:#3a2c1a;color:#ffd36b;font-weight:700}
    .jm input.busca{width:100%;box-sizing:border-box;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;padding:5px 8px;margin-bottom:6px}
    .jm .fl{display:flex;gap:4px;margin:-2px 0 6px}.jm .fl select{flex:1;min-width:0;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;font-size:11.5px;padding:3px 2px}.jm .fl select.on{border-color:#ffb347;color:#ffd36b;background:#3a2c1a}.jm .fl button{border:0;background:none;color:#ffb347;font:inherit;font-size:13px;cursor:pointer;padding:0 2px}
    .jm .it{display:flex;gap:7px;align-items:center;padding:4px 2px;border-bottom:1px dashed #8a6a2f33;cursor:pointer}.jm .it:hover{background:#3a2c1a66}
    .jm .it img{width:30px;height:30px;object-fit:contain;image-rendering:pixelated;flex:none;background:#1a140e;border-radius:5px}
    .jm .it .n{flex:1;min-width:0}.jm .it .n small{display:block;opacity:.65;font-size:11px}
    .jm .pr{color:#ffd36b;font-weight:700;white-space:nowrap;text-align:right}.jm .pr small{display:block;font-weight:400;opacity:.65;font-size:10.5px}
    .jm .sub{margin:2px 0 6px 37px;padding:4px 6px;background:#1a140e;border-radius:6px}
    .jm .sub .l{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:2px 0;font-size:12px}
    .jm button.ac{border:1px solid #8a6a2f;border-radius:5px;background:#3a2c1a;color:#ffd36b;font:inherit;font-size:11.5px;padding:2px 7px;cursor:pointer;white-space:nowrap}.jm button.ac:disabled{opacity:.35;cursor:default}
    .jm .msg{margin:4px 0;padding:5px 8px;border-radius:6px;background:#3a2c1a;font-size:12px}
    .jm .d{font-size:11px;opacity:.7}.jm .lista{flex:1;overflow-y:auto;min-height:200px;max-height:62vh}.jm .lista>*{flex-shrink:0}
    .jm .m{display:flex;gap:7px;margin-top:6px}.jm .m img.r{flex:none;width:30px;height:30px;border-radius:50%;background:#1a140e;object-fit:cover;border:1px solid #8a6a2f66}.jm .c{flex:1;min-width:0}.jm .c .l{display:flex;flex-wrap:wrap;align-items:baseline;gap:5px;font-size:11px}.jm .c .n{font-weight:700;color:#ffd36b;font-size:12px}.jm .c .t{opacity:.6}.jm .c .h{margin-left:auto;opacity:.55}.jm .tx{white-space:pre-wrap;word-break:break-word;background:#3a2c1a66;border-radius:0 8px 8px 8px;padding:3px 7px;margin-top:2px;display:inline-block;max-width:100%}.jm .st{font-size:11px;opacity:.7}
    .jm .an{display:flex;gap:7px;align-items:center;background:#1a140e;border:1px solid #8a6a2f55;border-radius:8px;padding:5px 7px;margin-top:4px}.jm .an img.it{display:block;border-bottom:0;padding:0;cursor:default;width:34px;height:34px;object-fit:contain;image-rendering:pixelated;flex:none;background:#2a2118;border-radius:6px}.jm .an .pr{display:inline}
    .jm .cat{display:flex;align-items:center;gap:9px;padding:8px 9px;margin-bottom:5px;background:#1a140e;border:1px solid #8a6a2f66;border-radius:8px;cursor:pointer}.jm .cat:hover{background:#3a2c1a}
    .jm .cat .ic{font-size:20px;width:30px;text-align:center}.jm .cat b{display:block;font-size:14px}.jm .cat small{opacity:.7}.jm .cat .q{margin-left:auto;font-size:11px;opacity:.75;white-space:nowrap}.jm .cat .q::after{content:' ▶';color:#ffb347}
    .jm .cat.pv b{color:#7dff9a}.jm .volta{border:0;background:none;color:#ffd36b;font:inherit;font-size:12px;cursor:pointer;padding:2px 0 6px}
    .jm .lado{font-size:10px;font-weight:700;padding:0 5px;border-radius:4px}.jm .lado.venda{background:#2f5a3a;color:#bff5c9}.jm .lado.pedido{background:#2f3f6a;color:#c9d8ff}
    .jm .fc0{margin:2px 0 6px}.jm .vd{display:inline-block;font-size:11px;font-weight:700;padding:1px 7px;border-radius:5px;margin:2px 0 4px}.jm .vd.me{background:#2f5a3a;color:#9dffb4}.jm .vd.pi{background:#5a2f2f;color:#ffb0b0}.jm .vd.ig{background:#3a2c1a;color:#ffd36b}.jm .vd.cl{background:#4a3a1a;color:#ffcf7a}
    .jm .fc{display:flex;gap:6px}.jm .fc .ld{flex:1;min-width:0;background:#1a140e;border:1px solid #8a6a2f66;border-radius:8px;padding:6px 7px;font-size:11px}.jm .fc .ld.este{border-color:#ffb347aa}
    .jm .fc .rt{font-size:10px;opacity:.65;margin:2px 0 3px}.jm .fc .ld.este>.rt:first-child{color:#ffb347;opacity:1}.jm .fc .ti{display:flex;align-items:center;gap:6px;font-weight:700;color:#ffd36b;margin-bottom:4px}.jm .fc .ti img{width:28px;height:28px;object-fit:contain;image-rendering:pixelated;background:#2a2118;border-radius:5px;flex:none}
    .jm .fc table{width:100%;border-collapse:collapse}.jm .fc td{padding:1px 2px;vertical-align:top}.jm .fc td:nth-child(2){text-align:right;font-weight:700;white-space:nowrap}.jm .fc td:nth-child(3){text-align:right;white-space:nowrap;width:1%}.jm .fc tr.perde{opacity:.55}.jm .fc small{opacity:.6;font-size:10px}
    .jm .fc .mais{color:#7dff9a;font-weight:700}.jm .fc .menos{color:#ff8a8a;font-weight:700}.jm .fc .ok{color:#7dff9a}.jm .fc .no{color:#ff8a8a}.jm .fc .tx2{opacity:.8;margin-top:2px}.jm .fc .tx2.av{color:#ffcf7a}.jm .fc .pd{margin-top:3px}.jm .fc .pd b{color:#ffb347}.jm .fc .pd small{display:block}
    .jm .fc .sl{display:flex;flex-wrap:wrap;gap:3px;margin:3px 0}.jm .fc .sl span{font-size:10px;background:#3a2c1a;border-radius:4px;padding:0 4px}
    .jm .ouro{color:#ffd36b;font-weight:700;font-size:13px;margin-right:4px;white-space:nowrap}
    .jm .abas button.on{background:#3a2c1a;color:#ffd36b}
    .jm .chips{display:flex;gap:3px;margin:0 0 6px;overflow-x:auto}.jm .chips button{flex:1 0 auto;min-width:52px;display:flex;flex-direction:column;align-items:center;gap:1px;border:1px solid #8a6a2f55;border-radius:7px;background:#1a140e;color:#c9b48a;font:inherit;font-size:10.5px;padding:4px 3px;cursor:pointer;white-space:nowrap}.jm .chips button span{font-size:17px;line-height:1}.jm .chips button img{width:26px;height:26px;object-fit:contain;image-rendering:pixelated}.jm .chips button.on{background:#3a2c1a;border-color:#ffb347;color:#ffd36b;font-weight:700}
    .jm .it .pr .v{color:#9dffb4}.jm .it .pr .p{color:#c9d8ff;font-weight:400;font-size:11px;display:block}
    .jm .cab{display:flex;gap:10px;align-items:center;background:#1a140e;border:1px solid #8a6a2f88;border-radius:9px;padding:8px 10px;margin-bottom:6px}.jm .cab img{width:52px;height:52px;object-fit:contain;image-rendering:pixelated;flex:none;background:#2a2118;border:1px solid #8a6a2f66;border-radius:7px;padding:3px}.jm .cab b{display:block;font-size:16px}.jm .cab small{display:block;opacity:.7}.jm .cab .sg{color:#ffb347;font-weight:700;font-size:12px}
    .jm .sec{flex:none;border:1px solid #8a6a2f66;border-radius:9px;overflow:hidden;margin:6px 0;background:#1a140e}.jm .sec .sh{padding:5px 9px;font-weight:700;font-size:12.5px;display:flex;justify-content:space-between}.jm .sec.venda .sh{background:#2f5a3a;color:#bff5c9}.jm .sec.pedido .sh{background:#5a4320;color:#ffd99a}.jm .sec .sh small{font-weight:400;opacity:.8}
    .jm .sec .ln{display:flex;align-items:center;gap:8px;padding:5px 9px;border-top:1px solid #8a6a2f33}.jm .sec .ln .q{flex:1;min-width:0}.jm .sec .ln .q small.ta{display:block;font-size:11px;opacity:.6;font-weight:400}.jm .sec .ln .q b{font-size:10px;font-weight:700;padding:0 5px;border-radius:4px;background:#3a2c1a;color:#ffd36b;margin-left:4px}.jm .sec .ln .pr small{display:inline;opacity:.65;font-weight:400}.jm .sec .vz{padding:6px 9px;font-size:11px;opacity:.65}
    .jm button.ac.cp{background:#2f3f6a;border-color:#6f86c9;color:#dfe8ff}.jm button.ac.vd2{background:#2f5a3a;border-color:#6fb37f;color:#dfffe6}
    .jm .rod{display:flex;gap:6px;margin:0 -10px -10px;padding:7px 10px 9px;position:sticky;bottom:0;z-index:2;background:#2a2118;border-top:1px solid #8a6a2f66}.jm .rod:empty{display:none}.jm .rod button{flex:1;border-radius:8px;font:inherit;font-weight:700;font-size:13px;padding:8px 4px;cursor:pointer}.jm .rod .an1{background:#a8741f;border:1px solid #ffcf7a;color:#fff4dc}.jm .rod .pe1{background:#2f4f8a;border:1px solid #8fb0ff;color:#eef3ff}.jm .rod button:disabled{opacity:.4;cursor:default}
    </style><div class="jm"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_MERCADO}" alt="" style="width:26px;height:26px;object-fit:contain;image-rendering:pixelated">Mercado · ${esc(NOME_HEROI || '')}</span><span style="display:flex;align-items:center;gap:2px"><span class="ouro" data-jm="ouro"></span><button class="x" data-jm="ler" title="Ler de novo">↻</button><button class="x" data-jm="fechar" title="Fechar">✕</button></span></h3>
    <div class="abas"><button data-aba="meus">🧾 Minhas ofertas</button><button data-aba="anuncios">📢 Anúncios do chat</button></div>
    <input class="busca" data-jm="busca" placeholder="🔎 Buscar item… (ex.: rubi, botas, +7)" autocomplete="off">
    <div class="chips" data-jm="chips"></div>
    <div class="fl" data-jm="filtros"><select data-fl="nivel" title="Nível do item"><option value="">Nível</option>${NIVEIS_ITENS.map((n) => `<option value="${n}">Nível ${n}</option>`).join('')}</select><select data-fl="classe" title="Classe do item"><option value="">Classe</option><option value="guerreiro">Guerreiro</option><option value="arqueiro">Arqueiro</option><option value="mago">Mago</option></select><select data-fl="selado" title="Itens selados"><option value="">Selado</option><option value="so">Só selados</option><option value="sem">Sem selados</option></select><select data-fl="tom" title="Itens do Tom"><option value="">Do Tom</option><option value="so">Só do Tom</option><option value="sem">Sem os do Tom</option></select><button type="button" data-jm="limpar-filtros" title="Limpar os filtros">✕</button></div>
    <div data-jm="topo"></div><div class="lista" data-jm="lista"><div class="d">lendo…</div></div><div class="rod" data-jm="rod"></div></div>`;
    async function abrirJanelaMercado() {
      if (janelaMercado) { fecharJanelaMercado(); return; } // o ícone abre e fecha
      msgMercado = ''; itemAbertoMercado = ''; abaMercado = 'itens';
      janelaMercado = await criarJanela('bot-calibia-janela-mercado', 470, 680, HTML_JANELA_MERCADO, () => { janelaMercado = null; }, { naPagina: true });
      const r = janelaMercado.raiz, topoLista = () => { r.querySelector('[data-jm="lista"]').scrollTop = 0; };
      r.querySelector('[data-jm="busca"]').value = buscaMercado;
      r.querySelector('[data-jm="busca"]').addEventListener('input', (e) => { buscaMercado = e.target.value; itemAbertoMercado = ''; abaMercado = 'itens'; renderJanelaMercado(); });
      r.querySelector('[data-jm="filtros"]').addEventListener('change', (e) => { const s = e.target.closest('[data-fl]'); if (!s) return; filtroMercado[s.dataset.fl] = s.value; itemAbertoMercado = ''; topoLista(); renderJanelaMercado(); });
      r.addEventListener('click', (e) => {
        if (e.target.closest('[data-jm="fechar"]')) return fecharJanelaMercado();
        if (e.target.closest('[data-jm="ler"]')) return lerMercado(true);
        if (e.target.closest('[data-jm="limpar-filtros"]')) { for (const k in filtroMercado) filtroMercado[k] = ''; itemAbertoMercado = ''; return renderJanelaMercado(); }
        if (e.target.closest('[data-jm="voltar"]')) { itemAbertoMercado = ''; abaMercado = 'itens'; topoLista(); return renderJanelaMercado(); }
        const ab = e.target.closest('[data-aba]'); if (ab) { abaMercado = abaMercado === ab.dataset.aba ? 'itens' : ab.dataset.aba; itemAbertoMercado = ''; topoLista(); return renderJanelaMercado(); }
        const ac = e.target.closest('button[data-mc]'); if (ac) return ac.disabled ? null : cliqueMercado(ac.dataset);
        const cat = e.target.closest('[data-cat]'); if (cat) { catMercado = cat.dataset.cat; itemAbertoMercado = ''; abaMercado = 'itens'; topoLista(); return renderJanelaMercado(); }
        const it = e.target.closest('.it[data-item]'); if (it) { itemAbertoMercado = it.dataset.item; abaMercado = 'itens'; topoLista(); renderJanelaMercado(); }
      });
      renderJanelaMercado(); lerMercado(true); carregarFichaDoJogo().then(() => renderJanelaMercado());
    }
    function fecharJanelaMercado() { if (!janelaMercado) return; janelaMercado.raiz.remove(); janelaMercado = null; }
    // ❓ confirmação dentro da janela do Mercado, com as classes do próprio jogo (a mesma caixa "Cancelar / Comprar" das telas dele)
    function perguntarMercado({ item, titulo, texto, acao, qtdMax = 1, qtdIni = 1, precoIni = null, faixa = null, sugerido = 0 }) {
      return new Promise((ok) => {
        const jm = janelaMercado?.raiz.querySelector('.jm'); if (!jm) return ok(null);
        jm.querySelector('.jp')?.remove();
        const info = item ? infoItemMercado(item) : null, d = document.createElement('div');
        d.className = 'jp';
        d.innerHTML = `<section class="painel bancada mesa texto-contornado jp-c">`
          + `<div class="jp-t">${info ? `<img src="${esc(info.img)}" alt="" onerror="this.style.visibility='hidden'">` : ''}<span><b>${esc(titulo)}</b>${info?.extra ? `<small>${esc(info.extra)}</small>` : ''}</span></div>`
          + (precoIni != null && (faixa || sugerido) ? `<div class="jp-fx">${faixa ? `De ${fmt(faixa.minimo)} a ${fmt(faixa.maximo)} de ouro cada` : 'O jogo confere o preço'}${sugerido ? ` · sugerido: ${fmt(sugerido)}` : ''}</div><div class="jp-pb">${[faixa && ['Mínimo', faixa.minimo], sugerido && ['Sugerido', sugerido], faixa && ['Máximo', faixa.maximo]].filter(Boolean).map(([n, v]) => `<button type="button" class="botao botao--secundario botao--pequeno" data-jp="pr" data-v="${v}">${n}</button>`).join('')}</div>` : '')
          + (precoIni != null ? `<label class="jp-l"><span>Preço por unidade</span><input type="number" min="${faixa?.minimo || 1}"${faixa ? ` max="${faixa.maximo}"` : ''} step="1" data-jp="preco" value="${precoIni || ''}"></label>` : '')
          + (qtdMax > 1 ? `<label class="jp-l"><span>Quantidade</span><span class="jp-q"><button type="button" class="botao botao--secundario botao--pequeno" data-jp="menos">−</button><input type="number" min="1" max="${qtdMax}" step="1" data-jp="qtd" value="${qtdIni}"><button type="button" class="botao botao--secundario botao--pequeno" data-jp="mais">+</button><button type="button" class="botao botao--secundario botao--pequeno" data-jp="max">máx. ${fmt(qtdMax)}</button></span></label>` : '')
          + `<div class="ajustes__confirmar bancada__confirmar"><span class="venda__aviso-especial" data-jp="texto"></span><div class="bancada__botoes"><button type="button" class="botao botao--secundario" data-jp="nao">Cancelar</button><button type="button" class="botao" data-jp="sim">${esc(acao)}</button></div></div></section>`;
        jm.appendChild(d);
        const q = d.querySelector('[data-jp="qtd"]'), pr = d.querySelector('[data-jp="preco"]'), sim = d.querySelector('[data-jp="sim"]');
        const valores = () => ({ q: q ? Math.max(1, Math.min(qtdMax, Math.floor(+q.value) || 0)) : 1, preco: pr ? Math.floor(+pr.value) || 0 : null });
        const foraDaFaixa = (preco) => faixa && preco > 0 && (preco < faixa.minimo || preco > faixa.maximo);
        const atualizar = () => {
          const v = valores(), fora = pr && foraDaFaixa(v.preco), t = fora ? `O jogo só aceita de ${fmt(faixa.minimo)} a ${fmt(faixa.maximo)} de ouro cada.` : texto(v.q, v.preco);
          d.querySelector('[data-jp="texto"]').textContent = t || ''; sim.disabled = !t || fora || (pr && !(v.preco > 0)) || (q && !(+q.value >= 1));
          for (const b of d.querySelectorAll('[data-jp="pr"]')) b.classList.toggle('comerciante__preco--marcado', +b.dataset.v === v.preco);
        };
        const fim = (v) => { d.remove(); document.removeEventListener('keydown', tecla, true); ok(v); };
        const tecla = (e) => { if (!d.isConnected) return document.removeEventListener('keydown', tecla, true); if (e.key === 'Escape') { e.stopPropagation(); fim(null); } else if (e.key === 'Enter' && !sim.disabled) { e.preventDefault(); e.stopPropagation(); fim(valores()); } };
        document.addEventListener('keydown', tecla, true);
        d.addEventListener('input', atualizar);
        d.addEventListener('click', (e) => {
          const b = e.target.closest('[data-jp]'); if (e.target === d) return fim(null);
          if (!b) return;
          if (b.dataset.jp === 'nao') return fim(null);
          if (b.dataset.jp === 'sim') return sim.disabled ? null : fim(valores());
          if (q && b.dataset.jp === 'menos') q.value = Math.max(1, valores().q - 1);
          if (q && b.dataset.jp === 'mais') q.value = Math.min(qtdMax, valores().q + 1);
          if (q && b.dataset.jp === 'max') q.value = qtdMax;
          if (pr && b.dataset.jp === 'pr') pr.value = b.dataset.v;
          atualizar();
        });
        atualizar();
        (pr || q || sim).focus(); if (pr || q) (pr || q).select();
      });
    }
    async function cliqueMercado(d) {
      const id = idPersonagem(), info = infoItemMercado(d.item), p = dadosMercado?.p;
      if (!id) return;
      if (d.mc === 'comprar') {
        const preco = +d.preco, max = Math.max(1, +d.qtd || 1);
        const r = await perguntarMercado({ item: d.item, titulo: info.nome, acao: 'Comprar', qtdMax: max, texto: (q) => p && p.ouro < preco * q ? `Ouro insuficiente: ${q} × ${fmt(preco)} = ${fmt(preco * q)} ouro, e você tem ${fmt(p.ouro)}.` : `Comprar ${q} × ${info.nome} por até ${fmt(preco)} ouro cada (total até ${fmt(preco * q)} ouro)?` });
        if (!r) return;
        if (p && p.ouro < preco * r.q) { msgMercado = `❌ ouro insuficiente: precisa de ${fmt(preco * r.q)}, tem ${fmt(p.ouro)}`; return renderJanelaMercado(); }
        return acaoMercado('comprar-item', { personagem: id, item: d.item, quantidade: r.q, maximo: preco }, `comprou ${r.q} × ${info.nome}`);
      }
      if (d.mc === 'vender') { // vende para um pedido
        const preco = +d.preco, tem = +(p?.bolsa?.[d.item] || 0), max = Math.min(tem, +d.qtd || 1);
        if (max < 1) return;
        const r = await perguntarMercado({ item: d.item, titulo: info.nome, acao: 'Vender', qtdMax: max, qtdIni: max, texto: (q) => `Vender ${q} × ${info.nome} por pelo menos ${fmt(preco)} ouro cada (total ${fmt(preco * q)} ouro)? Você tem ${fmt(tem)}; o pedido quer ${fmt(+d.qtd)}.` });
        if (!r) return;
        return acaoMercado('vender-item', { personagem: id, item: d.item, quantidade: r.q, minimo: preco }, `vendeu ${r.q} × ${info.nome}`);
      }
      if (d.mc === 'anunciar') {
        const tem = +(p?.bolsa?.[d.item] || 0), sug = +(dadosMercado?.sugeridos?.[d.item] || dadosMercado?.medias?.[d.item] || 0);
        if (tem < 1) return;
        const pedem = (q, preco) => { const ps = dadosMercado?.pedidos?.filter((o) => o.item === d.item && o.preco >= preco && !o.meu && !o.daConta) || []; return Math.min(q, ps.reduce((t, o) => t + o.quantidade, 0)); };
        const faixa = await faixaMercado(d.item);
        const r = await perguntarMercado({ item: d.item, titulo: info.nome, acao: 'Anunciar', qtdMax: tem, qtdIni: tem, precoIni: sug || '', faixa, sugerido: sug, texto: (q, preco) => preco > 0 ? `Anunciar ${q} × ${info.nome} a ${fmt(preco)} ouro cada no Mercado (total ${fmt(preco * q)} ouro)?${sug ? ` O jogo sugere ${fmt(sug)}.` : ''}${pedem(q, preco) ? ` ${fmt(pedem(q, preco))} vendem na hora para os pedidos que pagam isso ou mais.` : ''} O item anunciado não volta para a mochila; dá para mudar o preço depois.` : 'Escolha o preço por unidade.' });
        if (!r || !(r.preco > 0)) return;
        return acaoMercado('anunciar', { personagem: id, item: d.item, preco: r.preco, quantidade: r.q }, `anunciou ${r.q} × ${info.nome} a ${fmt(r.preco)}`);
      }
      if (d.mc === 'pedir') { // pedido de compra: o ouro sai agora e fica guardado no pedido
        const def = defDoItem(d.item), sug = +(dadosMercado?.sugeridos?.[d.item] || dadosMercado?.medias?.[d.item] || 0), ouro = +(p?.ouro || 0);
        const max = def?.slot ? 1 : Math.max(1, Math.min(999, sug && p ? Math.floor(ouro / sug) : 999)); // equipamento se pede um por vez; o resto, até o que o ouro paga no preço sugerido
        const naHora = (q, preco) => { const os = (dadosMercado?.idx?.get(d.item)?.os || []).filter((o) => o.preco <= preco && !o.minha && !o.daConta); return Math.min(q, os.reduce((t, o) => t + o.quantidade, 0)); };
        const faixa = await faixaMercado(d.item);
        const r = await perguntarMercado({ item: d.item, titulo: info.nome, acao: 'Criar pedido', qtdMax: max, qtdIni: 1, precoIni: sug || '', faixa, sugerido: sug, texto: (q, preco) => !(preco > 0) ? 'Escolha quanto paga por cada um.' : p && ouro < preco * q ? `Ouro insuficiente: ${q} × ${fmt(preco)} = ${fmt(preco * q)} ouro, e você tem ${fmt(ouro)}.` : `Pedir ${q} × ${info.nome} pagando até ${fmt(preco)} ouro cada? Sai agora ${fmt(preco * q)} ouro, que fica guardado no pedido.${naHora(q, preco) ? ` ${fmt(naHora(q, preco))} chegam na hora (pelo preço da oferta; a diferença volta).` : ''}${sug ? ` O jogo sugere ${fmt(sug)}.` : ''}` });
        if (!r || !(r.preco > 0)) return;
        if (p && ouro < r.preco * r.q) { msgMercado = `❌ ouro insuficiente: precisa de ${fmt(r.preco * r.q)}, tem ${fmt(ouro)}`; return renderJanelaMercado(); }
        return acaoMercado('pedir', { personagem: id, item: d.item, preco: r.preco, quantidade: r.q }, `pediu ${r.q} × ${info.nome} a ${fmt(r.preco)}`);
      }
      if (d.mc === 'cancelar') {
        if (!(await perguntarMercado({ item: d.item, titulo: info.nome, acao: 'Cancelar a oferta', texto: () => `Cancelar a sua oferta de ${info.nome} (${fmt(+d.preco)} ouro)? O item volta para você.` }))) return;
        return acaoMercado('cancelar', { personagem: id, oferta: d.oferta }, `cancelou a oferta de ${info.nome}`);
      }
      if (d.mc === 'cancelar-pedido') {
        if (!(await perguntarMercado({ item: d.item, titulo: info.nome, acao: 'Cancelar o pedido', texto: () => `Cancelar o seu pedido de ${info.nome} (${fmt(+d.preco)} ouro cada)? O ouro reservado volta para você.` }))) return;
        return acaoMercado('cancelar-pedido', { personagem: id, pedido: d.oferta }, `cancelou o pedido de ${info.nome}`);
      }
    }
    const CHIPS_MERCADO = [['', 'Todos', '📋'], ['paraVoce', 'Para você', '🟢'], ['equipamento', 'Equipam.', '🛡️'], ['gema', 'Gemas', '💎'], ['fragmento', 'Fragmentos', '🗡️'], ['espolio', 'Espólios', '🐾'], ['aparencia', 'Aparências', '👕'], ['mochila', 'Mochila', '🎒']];
    const TIPO_MERCADO = { equipamento: 'Equipamento', aparencia: 'Aparência', gema: 'Gema', fragmento: 'Fragmento', espolio: 'Espólio' };
    const faltaPedido = (o) => Math.max(0, (+o.quantidade || 0) - (+o.recebidas || 0));
    function indiceMercado(D) { // item → { os: ofertas (a mais barata primeiro), ps: pedidos (o que paga mais primeiro), tipo }
      if (D.idx) return D.idx;
      const idx = new Map(), vo = new Set(), vp = new Set();
      const ent = (id, t) => { let e = idx.get(id); if (!e) idx.set(id, e = { os: [], ps: [], tipo: '' }); if (t && !e.tipo) e.tipo = t; return e; };
      const addO = (o, t) => { const e = ent(o.item, t); if (!vo.has(o.id)) { vo.add(o.id); e.os.push(o); } };
      const addP = (o, t) => { const e = ent(o.item, t); if (!vp.has(o.id) && faltaPedido(o) > 0) { vp.add(o.id); e.ps.push(o); } };
      for (const [k, c] of Object.entries(D.cats || {})) { const t = k === 'paraVoce' ? 'equipamento' : k; (c.ofertas || []).forEach((o) => addO(o, t)); (c.pedidos || []).forEach((o) => addP(o, t)); }
      D.ofertas.forEach((o) => addO(o)); D.pedidos.forEach((o) => addP(o));
      for (const e of idx.values()) { e.os.sort((a, b) => a.preco - b.preco); e.ps.sort((a, b) => b.preco - a.preco); }
      return (D.idx = idx);
    }
    function itensDoChipMercado(D, idx, bolsa, p, termo) {
      const k = catMercado;
      if (k === 'mochila') { const trav = new Set(p?.itensTravados || []); return Object.keys(bolsa).filter((id) => +bolsa[id] > 0 && !trav.has(id) && !/^pocao-/.test(id)); }
      if (k === 'paraVoce') {
        const c = D.cats?.paraVoce, s = new Set((c?.ofertas || []).map((o) => o.item));
        if (fichaJogo?.R && p) for (const o of D.cats?.equipamento?.pedidos || []) { const d = defDoItem(o.item); if (d && (!d.classes || d.classes.includes(p.classe)) && (c?.niveis || []).includes(+d.nivel)) s.add(o.item); }
        return [...s];
      }
      if (k) { const c = D.cats?.[k]; return [...new Set([...(c?.ofertas || []), ...(c?.pedidos || [])].map((o) => o.item))]; }
      const s = new Set(idx.keys());
      if (termo) { Object.keys(bolsa).forEach((id) => +bolsa[id] > 0 && s.add(id)); if (termo.length >= 3 && fichaJogo?.R) Object.keys(fichaJogo.R).forEach((id) => s.add(id)); } // buscando: também o que ninguém vende nem pede (para criar um pedido)
      return [...s];
    }
    function renderJanelaMercado() {
      if (!janelaMercado) return;
      const r = janelaMercado.raiz, lista = r.querySelector('[data-jm="lista"]'), topo = r.querySelector('[data-jm="topo"]'), rod = r.querySelector('[data-jm="rod"]'), chips = r.querySelector('[data-jm="chips"]');
      const D = dadosMercado, p = D?.p, bolsa = p?.bolsa || {}, idx = D ? indiceMercado(D) : new Map();
      const naLista = abaMercado === 'itens';
      r.querySelector('[data-jm="busca"]').style.display = naLista ? '' : 'none';
      chips.style.display = naLista ? '' : 'none';
      const fl = r.querySelector('[data-jm="filtros"]');
      fl.style.display = naLista && !itemAbertoMercado ? '' : 'none';
      for (const s of fl.querySelectorAll('[data-fl]')) { s.value = filtroMercado[s.dataset.fl]; s.classList.toggle('on', !!s.value); }
      fl.querySelector('[data-jm="limpar-filtros"]').style.visibility = filtroMercadoLigado() ? '' : 'hidden';
      const minhas = [...idx.values()].flatMap((e) => e.os.filter((o) => o.minha)), meusPed = [...idx.values()].flatMap((e) => e.ps.filter((o) => o.meu));
      for (const b of r.querySelectorAll('[data-aba]')) {
        b.classList.toggle('on', b.dataset.aba === abaMercado);
        if (b.dataset.aba === 'meus') b.textContent = `🧾 Minhas ofertas${D ? ` (${minhas.length})${meusPed.length ? ` · pedidos (${meusPed.length})` : ''}` : ''}`;
      }
      r.querySelector('[data-jm="ouro"]').textContent = p ? `💰 ${fmt(p.ouro)}` : '';
      topo.innerHTML = (msgMercado ? `<div class="msg">${esc(msgMercado)}</div>` : '') + `<div class="d" style="margin-bottom:3px">${D?.ouroNoMercado ? `${fmt(D.ouroNoMercado)} de ouro para pegar no Mercado · ` : ''}${lendoMercado ? 'lendo…' : D ? `lido às ${new Date(D.em).toLocaleTimeString('pt-BR').slice(0, 5)}` : ''}</div>`;
      rod.innerHTML = '';
      if (abaMercado === 'anuncios') return renderAnunciosNaLista(lista, true);
      const nItensCat = (k) => k === 'mochila' ? Object.keys(bolsa).filter((id) => +bolsa[id] > 0).length : k ? new Set([...(D?.cats?.[k]?.ofertas || []), ...(D?.cats?.[k]?.pedidos || [])].map((o) => o.item)).size : idx.size;
      chips.innerHTML = CHIPS_MERCADO.filter(([k]) => k !== 'aparencia' || nItensCat(k)).map(([k, nome, ic]) => `<button type="button" data-cat="${k}" class="${catMercado === k ? 'on' : ''}" title="${esc(k === 'paraVoce' && D?.cats?.paraVoce?.niveis?.length ? `Itens da sua classe do nível ${D.cats.paraVoce.niveis.join(', ')}` : (CATS_MERCADO.find((c) => c[0] === k)?.[2] || (k === 'mochila' ? 'O que você tem para vender' : 'Tudo o que está à venda ou pedido')))}"><img src="${esc(imgCatMercado(k, D?.cats?.[k]?.ofertas?.[0]?.item, p))}" alt="" onerror="this.outerHTML='<span>${ic}</span>'">${nome}</button>`).join('');
      if (!D) { lista.innerHTML = '<div class="d">lendo o Mercado…</div>'; return; }
      const linhaItem = (id, direita, sub) => { const i = infoItemMercado(id); return `<div class="it" data-item="${esc(id)}"><img src="${esc(i.img)}" alt="" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace('/itens/','/gemas/')}else this.style.visibility='hidden'"><div class="n">${esc(i.nome)}${sub ? `<small>${sub}</small>` : ''}</div><div class="pr">${direita}</div></div>`; };
      const imgErro = `onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace('/itens/','/gemas/')}else this.style.visibility='hidden'"`;
      let h = '';
      if (abaMercado === 'meus') {
        h += '<button class="volta" data-jm="voltar">‹ voltar aos itens</button>';
        h += `<div class="d" style="margin:2px 0 4px;font-weight:700">Suas ofertas (${minhas.length})</div>`;
        h += minhas.length ? minhas.map((o) => linhaItem(o.item, `${fmt(o.preco)}<small>${fmt(o.quantidade)} un.</small>`, `<button class="ac" data-mc="cancelar" data-item="${esc(o.item)}" data-oferta="${esc(o.id)}" data-preco="${o.preco}"${mexendoMercado ? ' disabled' : ''}>Cancelar</button>`)).join('') : '<div class="d">nenhuma</div>';
        h += `<div class="d" style="margin:10px 0 4px;font-weight:700">Seus pedidos (${meusPed.length})</div>`;
        h += meusPed.length ? meusPed.map((o) => linhaItem(o.item, `${fmt(o.preco)}<small>faltam ${fmt(faltaPedido(o))}</small>`, `<button class="ac" data-mc="cancelar-pedido" data-item="${esc(o.item)}" data-oferta="${esc(o.id)}" data-preco="${o.preco}"${mexendoMercado ? ' disabled' : ''}>Cancelar</button>`)).join('') : '<div class="d">nenhum</div>';
        if (D.ofertas.length >= 3000) h += '<div class="d" style="margin-top:8px">O jogo manda no máximo 3.000 ofertas; uma oferta sua muito cara pode não aparecer aqui.</div>';
        lista.innerHTML = h; return;
      }
      if (itemAbertoMercado) { // 📦 tela do item: tudo à venda e tudo pedido de uma vez
        const id = itemAbertoMercado, e = idx.get(id) || { os: [], ps: [], tipo: '' }, i = infoItemMercado(id), def = defDoItem(id);
        const sug = D.sugeridos[id] || D.medias[id], tem = +bolsa[id] || 0, tipo = TIPO_MERCADO[e.tipo] || (def?.slot ? 'Equipamento' : '');
        const rs = Object.assign({}, ...Object.values(D.cats || {}).map((c) => c.resumo || {}), D.resumo)[id];
        const chip = CHIPS_MERCADO.find((c) => c[0] === catMercado);
        h += `<button class="volta" data-jm="voltar">‹ voltar${chip && catMercado ? ` · <b>${esc(chip[1])}</b>` : ''}</button>`;
        h += `<div class="cab"><img src="${esc(i.img)}" alt="" ${imgErro}><div><b>${esc(i.nome)}</b><small>${[tipo, i.extra, `${fmt(tem)} na mochila`].filter(Boolean).map(esc).join(' · ')}</small>${sug ? `<span class="sg">Preço sugerido: ${fmt(sug)}</span>` : ''}</div></div>`;
        h += fichaMercado(id, p);
        const qO = e.os.reduce((t, o) => t + o.quantidade, 0), qP = e.ps.reduce((t, o) => t + faltaPedido(o), 0);
        h += `<div class="sec venda"><div class="sh">À VENDA <small>${e.os.length ? `${fmt(rs?.ofertas || e.os.length)} ofertas · ${fmt(rs?.quantidade || qO)} un.` : ''}</small></div>`
          + (e.os.length ? e.os.slice(0, 15).map((o) => `<div class="ln"><span class="q">${fmt(o.quantidade)} un.${o.minha ? '<b>sua</b>' : o.daConta ? '<b>da sua conta</b>' : ''}${idadeMerc(o)}</span><span class="pr">${fmt(o.preco)} <small>cada</small></span><button class="ac cp" data-mc="comprar" data-item="${esc(id)}" data-preco="${o.preco}" data-qtd="${o.quantidade}"${o.minha || o.daConta || mexendoMercado ? ' disabled' : ''}>Comprar</button></div>`).join('')
            + (e.os.length > 15 ? `<div class="vz">+${e.os.length - 15} ofertas mais caras</div>` : '') + (rs && rs.ofertas > e.os.length ? `<div class="vz">o jogo mandou ${e.os.length} de ${fmt(rs.ofertas)} ofertas deste item</div>` : '')
            : '<div class="vz">ninguém está vendendo agora</div>') + '</div>';
        h += `<div class="sec pedido"><div class="sh">PEDIDOS DE COMPRA <small>${e.ps.length ? `${e.ps.length} pedidos · ${fmt(qP)} un.` : ''}</small></div>`
          + (e.ps.length ? e.ps.slice(0, 15).map((o) => `<div class="ln"><span class="q">quer ${fmt(faltaPedido(o))} un.${o.meu ? '<b>seu</b>' : o.daConta ? '<b>da sua conta</b>' : ''}${idadeMerc(o)}</span><span class="pr">${fmt(o.preco)} <small>cada</small></span><button class="ac vd2" data-mc="vender" data-item="${esc(id)}" data-preco="${o.preco}" data-qtd="${faltaPedido(o)}"${!tem || o.meu || o.daConta || mexendoMercado ? ' disabled' : ''} title="${tem ? 'Vender para este pedido' : 'Você não tem este item na mochila'}">Vender</button></div>`).join('')
            + (e.ps.length > 15 ? `<div class="vz">+${e.ps.length - 15} pedidos que pagam menos</div>` : '')
            : '<div class="vz">ninguém está pedindo agora</div>') + '</div>';
        lista.innerHTML = h;
        rod.innerHTML = `<button type="button" class="an1" data-mc="anunciar" data-item="${esc(id)}"${!tem || mexendoMercado ? ' disabled' : ''} title="${tem ? 'Pôr à venda no Mercado' : 'Você não tem este item na mochila'}">＋ Criar anúncio (vender)</button><button type="button" class="pe1" data-mc="pedir" data-item="${esc(id)}"${mexendoMercado ? ' disabled' : ''} title="Pedir este item: o ouro fica guardado no pedido até alguém vender">＋ Criar pedido (comprar)</button>`;
        return;
      }
      // 📋 lista de itens do filtro escolhido
      const termo = buscaMercado.trim().toLowerCase();
      const casa = (id) => (!termo || infoItemMercado(id).nome.toLowerCase().includes(termo) || id.includes(termo)) && passaFiltroMercado(id);
      if ((filtroMercado.nivel || filtroMercado.classe || catMercado === 'paraVoce' || termo.length >= 3) && !fichaJogo) { carregarFichaDoJogo().then(() => renderJanelaMercado()); lista.innerHTML = '<div class="d">lendo a lista de itens do jogo…</div>'; return; }
      const resumo = Object.assign({}, ...Object.values(D.cats || {}).map((c) => c.resumo || {}), D.resumo);
      const val = (id) => +(D.sugeridos[id] || D.medias[id] || 0);
      const ativ = (id) => { const e = idx.get(id); return (resumo[id]?.ofertas || e?.os.length || 0) + (e?.ps.length || 0); };
      const ids = itensDoChipMercado(D, idx, bolsa, p, termo).filter(casa);
      ids.sort((a, b) => catMercado === 'mochila' ? val(b) * bolsa[b] - val(a) * bolsa[a]
        : termo ? (ativ(b) > 0) - (ativ(a) > 0) || infoItemMercado(a).nome.localeCompare(infoItemMercado(b).nome, 'pt')
          : ativ(b) - ativ(a) || infoItemMercado(a).nome.localeCompare(infoItemMercado(b).nome, 'pt'));
      const limite = termo || catMercado || filtroMercadoLigado() ? 200 : 80;
      for (const id of ids.slice(0, limite)) {
        const e = idx.get(id) || { os: [], ps: [] }, qO = resumo[id]?.quantidade || e.os.reduce((t, o) => t + o.quantidade, 0), tem = +bolsa[id] || 0;
        const dir = (e.os.length ? `${fmt(e.os[0].preco)}<small>${fmt(qO)} à venda</small>` : '<small>nada à venda</small>') + (e.ps.length ? `<span class="p">pedem até ${fmt(e.ps[0].preco)}</span>` : '');
        const sub = [esc(infoItemMercado(id).extra), tem ? (e.ps.length ? `<b style="color:#7dff9a">você tem ${fmt(tem)}</b>` : `você tem ${fmt(tem)}`) : '', catMercado === 'mochila' && val(id) ? `sugerido ${fmt(val(id))}` : ''].filter(Boolean).join(' · ');
        h += linhaItem(id, dir, sub);
      }
      if (!ids.length) h = `<div class="d">${termo ? 'nenhum item com esse nome' + (filtroMercadoLigado() ? ' e esses filtros' : '') : filtroMercadoLigado() ? 'nenhum item com esses filtros' : catMercado === 'mochila' ? 'nada na mochila para vender' : 'nada à venda nem pedido aqui agora'}</div>`;
      else {
        h = `<div class="d" style="margin-bottom:4px">${catMercado === 'mochila' ? 'Itens da mochila (sem poções nem travados). ' : ''}Escolha o item para ver todas as ofertas e pedidos dele de uma vez.</div>` + h;
        if (ids.length > limite) h += `<div class="d" style="margin-top:4px">mostrando ${limite} de ${fmt(ids.length)} itens — procure pelo nome ou use os filtros para achar os outros</div>`;
      }
      lista.innerHTML = h;
    }
    const atalhoMercado = fazAtalho('bot-calibia-mercado', 'Mercado: ofertas, pedidos, vender e anúncios (arraste para mudar de lugar)', 'posMercado', [() => innerWidth - 80, () => innerHeight - 740], () => abrirJanelaMercado());
    atalhoMercado.innerHTML = `<img src="${IMG_MERCADO}" alt="" style="position:absolute;inset:5px 6px 14px;width:calc(100% - 12px);height:calc(100% - 19px);object-fit:contain;image-rendering:pixelated">`
      + `<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Mercado</span>`;
    // ---------- atalho do Ancião: abre a tela do Ancião do jogo (aba Herói → «Ancião ›») ----------
    const IMG_ANCIAO = location.origin + '/assets/cidade/anciao.webp';
    async function abrirAnciaoNoJogo() {
      try {
        g('aba-personagem')?.click(); await sleep(500); await sairDeSubtelas();
        const bt = await esperar(() => $$('button.heroi-painel__atalho').find((b) => visivel(b) && /anci/i.test(b.textContent)), 4000);
        if (!bt) throw new Error('não achei o botão do Ancião');
        bt.click();
      } catch (e) { status('🧓 Ancião: ' + e.message); }
    }
    // 🧓 janela separada do Ancião: lê /personagens/{id}/caca (magias, talentos, domínio, encantos, bênçãos).
    // Os nomes vêm do próprio código do jogo ({id:`x`,nome:l(`Nome`…), assim talento novo já aparece com nome.
    let nomesJogo = null, espoliosDoJogo = new Set();
    async function nomesDoJogo() {
      if (nomesJogo) return nomesJogo;
      nomesJogo = {}; espoliosDoJogo = new Set();
      try {
        const urls = new Set([...document.querySelectorAll('script[src]')].map((x) => x.src).filter((u) => u.startsWith(location.origin)));
        for (const u of [...urls]) {
          const t = await (await fetch(u)).text();
          for (const m of t.matchAll(/assets\/[\w.-]+\.js/g)) urls.add(location.origin + '/' + m[0]);
        }
        for (const u of urls) {
          const t = await (await fetch(u)).text();
          for (const m of t.matchAll(/\{id:`([\w-]+)`,nome:(?:l\()?`([^`]{1,60})`/g)) if (!nomesJogo[m[1]]) nomesJogo[m[1]] = m[2];
          for (const m of t.matchAll(/espolios:\[([^\]]+)\]/g)) for (const k of m[1].matchAll(/\w+\(`([\w-]+)`/g)) espoliosDoJogo.add(k[1]); // tabelas de espólio das áreas
          for (const m of t.matchAll(/\[`([\w-]+)`,`([^`]{1,40})`\]/g)) if (espoliosDoJogo.has(m[1]) && !nomesJogo[m[1]]) nomesJogo[m[1]] = m[2]; // [`rabo-de-rato`,`Rabo de Rato`]
          for (const m of t.matchAll(/[\w$]+\(`([\w-]+)`,`([^`]{1,40})`,`[^`]*`[,)]/g)) if (!nomesJogo[m[1]]) nomesJogo[m[1]] = m[2]; // nomes dos itens: xg(`id`,`Nome`,`Name`,…)
          for (const m of t.matchAll(/\[`([\w-]+)`,`([^`]{1,40})`,[\d.]+\]/g)) if (!nomesJogo[m[1]]) nomesJogo[m[1]] = m[2]; // equipamentos: [`botas-cravejadas`,`Botas Cravejadas`,1.5]
          for (const m of t.matchAll(/\[l\(`([^`]{1,40})`,`[^`]*`\),`[^`]*`,`([\w-]+)`/g)) if (!nomesJogo[m[2]]) nomesJogo[m[2]] = m[1]; // magias: [l(`Cura Leve`,…),`Sana`,`cura-leve`,…]
        }
      } catch {}
      return nomesJogo;
    }
    const nomeJogo = (id) => nomesJogo?.[id] || String(id || '').replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
    let janelaAnciao = null, timerAnciao = 0, mexendoAnciao = false, msgAnciao = '';
    // opções do Ancião (do código do jogo): [id, nome, grupo, limite]
    const OPCOES_ANCIAO = {
      tal: [['dano-basico', 'Dano do ataque básico', 'Ataque'], ['poder-magias', 'Poder das magias', 'Ataque'], ['vida-por-golpe', 'Vida por acerto', 'Ataque'], ['mana-por-golpe', 'Mana por acerto', 'Ataque'],
        ['vida-maxima', 'Vida máxima', 'Defesa'], ['mana-maxima', 'Mana máxima', 'Defesa'], ['defesa', 'Defesa', 'Defesa'], ['vida-por-abate', 'Vida por abate', 'Defesa'],
        ['recuperacao-vida', 'Recuperação de vida', 'Caçada'], ['recuperacao-mana', 'Recuperação de mana', 'Caçada'], ['pocoes', 'Poções', 'Caçada'], ['forca-cura', 'Força da cura', 'Caçada']],
      dom: [['velocidade', 'Velocidade do ataque básico', 'Ataque', 20], ['critico', 'Crítico do ataque básico', 'Ataque', 20], ['dano-basico', 'Dano do ataque básico', 'Ataque', 20], ['golpe-duplo', 'Golpe duplo do ataque básico', 'Ataque', 20],
        ['recarga', 'Recarga das magias', 'Magia e cura', 15], ['dano-magias', 'Dano das magias', 'Magia e cura', 15], ['gasto-mana', 'Gasto de mana', 'Magia e cura', 15], ['pocoes-e-cura', 'Poções e Cura', 'Magia e cura', 20],
        ['dano-recebido', 'Dano recebido', 'Defesa', 20], ['esquiva', 'Esquiva', 'Defesa', 20], ['roubo', 'Roubo de vida e mana', 'Defesa', 10], ['recuperacao', 'Recuperação de vida e mana', 'Defesa', 15]],
      enc: [['mais-dano', 'Mais dano', 'Ataque'], ['critico', 'Crítico do ataque básico', 'Ataque'], ['dano-em-area', 'Dano em área', 'Ataque'],
        ['menos-dano', 'Menos dano recebido', 'Defesa'], ['esquiva', 'Esquiva', 'Defesa'], ['devolver', 'Devolver dano', 'Defesa'],
        ['paralisar', 'Paralisar', 'Suporte'], ['roubo-vida', 'Roubo de vida', 'Suporte'], ['roubo-mana', 'Roubo de mana', 'Suporte']],
    };
    // põe (+1) ou tira (-1) um ponto pela API, como a tela do Ancião faz. Tirar pode custar ouro: pede confirmação.
    async function mexerNoAnciao(tipo, op, d) {
      if (mexendoAnciao) return;
      const p = estadoJogo?.personagem, id = idPersonagem();
      if (!p || !id) return;
      const nome = OPCOES_ANCIAO[tipo]?.find((o) => o[0] === op)?.[1] || op;
      if (d < 0) {
        const gratis = tipo === 'tal' ? !p.aperfeicoamentos?.tirouGratis : tipo === 'dom' ? !p.dominio?.tirouGratis : !!p.encantos?.refazerGratis;
        if (!confirm(`Tirar 1 ponto de «${nome}»?\n\n${gratis ? 'O jogo deixa tirar de graça desta vez.' : 'O jogo cobra ouro para tirar pontos (o tirar grátis já foi usado). O valor é descontado do seu ouro.'}`)) return;
      }
      let caminho, corpo;
      if (tipo === 'tal') { caminho = d > 0 ? 'talentos/comprar' : 'talentos/tirar'; corpo = { talento: op }; }
      else if (tipo === 'dom') { caminho = d > 0 ? 'dominio/por' : 'dominio/tirar'; corpo = { opcao: op }; }
      else {
        const en = p.encantos || {}, pontos = { ...(en.pontos || {}) };
        pontos[op] = (+pontos[op] || 0) + d; if (pontos[op] <= 0) delete pontos[op];
        caminho = 'encantos'; corpo = { pontos, area: en.area ?? null, chefe: en.chefe ?? null };
      }
      mexendoAnciao = true; msgAnciao = '⏳ ' + (d > 0 ? 'pondo' : 'tirando') + ` ponto em ${nome}…`; renderJanelaAnciao(Infinity);
      try {
        const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/${caminho}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify(corpo) });
        const j = await r.json().catch(() => null);
        msgAnciao = r.ok ? `✅ ${d > 0 ? '+1' : '−1'} em ${nome}` : `❌ o jogo recusou${j?.error?.message ? `: ${j.error.message}` : ` (${r.status})`}`;
        status('🧓 Ancião: ' + msgAnciao.slice(2));
      } catch (e) { msgAnciao = '❌ ' + e.message; }
      mexendoAnciao = false; estadoJogo = null;
      await renderJanelaAnciao(0);
    }
    // 🧓 janela do Ancião no visual da tela do Ancião do jogo (as mesmas classes: título, faixa do Ancião, cartões,
    // categorias com ícones, linhas e a bancada com −1/+1). Nome, descrição e limite de cada opção vêm do próprio jogo.
    const ABAS_ANCIAO = {
      tal: { nome: 'Talentos', img: '/assets/talentos-v2/talentos.webp', pasta: 'talentos-v2', curto: 'Do nível e das masmorras do 130 em diante', cats: [['Ataque', 'parte-ataque'], ['Defesa', 'parte-defesa'], ['Caçada', 'parte-cacada']] },
      dom: { nome: 'Domínio', img: '/assets/dominio/dominio.webp', pasta: 'dominio', curto: 'Das 5 primeiras masmorras, até o nível 90', cats: [['Ataque', 'categoria-ataque'], ['Magia e cura', 'categoria-magia'], ['Defesa', 'categoria-defesa']] },
      enc: { nome: 'Encantos', img: '/assets/encantos/encantos.webp', pasta: 'encantos', curto: 'Força contra uma área e um chefe', cats: [['Ataque', 'categoria-ataque'], ['Defesa', 'categoria-defesa'], ['Suporte', 'categoria-suporte']] },
    };
    let vistaAnciao = null, catAnciao = 0, opAnciao = null, infoAnciao = null; // vista: null (início) | 'mag' | 'tal' | 'dom' | 'enc'
    async function descricoesDoAnciao() { // {tal|dom|enc: {id: {nome, descricao, limite}}}
      if (infoAnciao) return infoAnciao;
      infoAnciao = { tal: {}, dom: {}, enc: {} };
      try {
        const url = [...document.querySelectorAll('script[src]')].map((x) => x.src).find((u) => u.startsWith(location.origin) && /\/assets\/index-[\w-]+\.js/.test(u));
        const t = await (await fetch(url)).text();
        for (const m of t.matchAll(/\{id:`([\w-]+)`,nome:l\(`([^`]+)`,`[^`]*`\),(parte|categoria):`[\w-]+`,([^{}]*?)descricao:l\(`([^`]+)`/g)) {
          const tipo = m[3] === 'parte' ? 'tal' : /limite:/.test(m[4]) ? 'dom' : 'enc';
          if (!OPCOES_ANCIAO[tipo].some((o) => o[0] === m[1]) || infoAnciao[tipo][m[1]]) continue;
          infoAnciao[tipo][m[1]] = { nome: m[2], descricao: m[5], limite: +(m[4].match(/limite:(\d+)/) || [])[1] || null };
        }
      } catch {}
      return infoAnciao;
    }
    // as janelas do bot cabem na parte visível da tela (no celular, 88vh passa por baixo da barra do navegador)
    function caberNaTela(raiz) {
      if (!raiz?.isConnected) return;
      const alto = window.visualViewport?.height || innerHeight;
      raiz.style.maxHeight = Math.max(180, Math.min(alto * 0.94, alto - raiz.offsetTop - 8)) + 'px';
    }
    if (window.__botCalibiaCaber) { removeEventListener('resize', window.__botCalibiaCaber); window.visualViewport?.removeEventListener('resize', window.__botCalibiaCaber); }
    window.__botCalibiaCaber = () => ['bot-calibia-janela-tom', 'bot-calibia-janela-anciao', 'bot-calibia-janela-guarda', 'bot-calibia-janela-batalhas'].forEach((id) => caberNaTela(document.getElementById(id)));
    addEventListener('resize', window.__botCalibiaCaber); window.visualViewport?.addEventListener('resize', window.__botCalibiaCaber);
    const HTML_JANELA_ANCIAO = `
      <style>
        .ja{--px:calc(100cqw / 768);font-family:"Jersey 15",system-ui,sans-serif;color:#f4efe6;background:#1b130d;min-height:100%;box-sizing:border-box}
        .ja .tela__conteudo{height:auto;min-height:0;overflow:visible}.ja .painel--conteudo{overflow:visible;max-height:none;padding:calc(14 * var(--px)) calc(16 * var(--px)) calc(18 * var(--px))}
        .ja .titulo-tela{cursor:move;user-select:none}
        .ja .ja-x{background:none;border:0;color:#f4efe6;font:inherit;font-size:calc(40 * var(--px));line-height:1;cursor:pointer;padding:0 calc(10 * var(--px));text-shadow:0 2px 0 #000}.ja .ja-x:hover{color:#ffd36b}
        .ja .titulo-tela__ouro{display:flex;align-items:center;gap:calc(6 * var(--px))}
        .ja .npc-faixa__balao{cursor:default;text-align:left}.ja .npc-faixa__fala{min-height:2.4em}
        .ja .servico__chip.ja-livre{background:#2f7a3a;color:#fff}
        .ja .ja-voltar{margin-bottom:calc(8 * var(--px))}
        .ja .categorias{display:grid;gap:calc(6 * var(--px))}
        .ja .linha-espolio:disabled{opacity:.6;cursor:default}
        .ja .ja-desc{font-size:calc(24 * var(--px));line-height:1.2;opacity:.85;margin-top:calc(4 * var(--px))}
        .ja .ja-mesa{position:sticky;bottom:0;z-index:2;margin-top:calc(8 * var(--px))}
        .ja .ja-mesa .bancada__botoes{display:flex;gap:calc(8 * var(--px))}.ja .ja-mesa .bancada__botoes .botao{flex:1}
        .ja .ja-nota{font-size:calc(22 * var(--px));opacity:.7;margin-top:calc(8 * var(--px))}
        .ja .jc-sel{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:calc(8 * var(--px));margin-bottom:calc(6 * var(--px))}
        .ja .jc-sel label{display:flex;flex-direction:column;font-size:calc(22 * var(--px));opacity:.9;gap:calc(2 * var(--px))}
        .ja .jc-sel select,.ja .jc-l input{background:#1a140e;color:#f4efe6;border:1px solid #8a6a2f;border-radius:calc(6 * var(--px));font:inherit;font-size:calc(24 * var(--px));padding:calc(2 * var(--px)) calc(4 * var(--px));min-width:0}
        .ja .jc-calc .categorias{margin:calc(8 * var(--px)) 0}
        .ja .jc-tab{display:grid;gap:calc(3 * var(--px));margin:calc(6 * var(--px)) 0}
        .ja .jc-l{display:grid;grid-template-columns:calc(44 * var(--px)) 1fr calc(70 * var(--px)) calc(70 * var(--px)) calc(150 * var(--px));align-items:center;gap:calc(8 * var(--px));font-size:calc(26 * var(--px));background:#0003;border-radius:calc(6 * var(--px));padding:calc(3 * var(--px)) calc(6 * var(--px))}
        .ja .jc-l img{width:calc(40 * var(--px));height:calc(40 * var(--px));object-fit:contain;image-rendering:pixelated}
        .ja .jc-l.jc-h{background:none;font-size:calc(20 * var(--px));opacity:.7}
        .ja .jc-l.jc-muda{background:#3a2c1a99}
        .ja .jc-n{display:flex;flex-direction:column;line-height:1.1;min-width:0}.ja .jc-n small{font-size:calc(20 * var(--px));opacity:.75}
        .ja .jc-l input{width:100%;text-align:center}.ja .jc-l small{font-size:calc(19 * var(--px));opacity:.75}
        .ja .jc-mais{color:#7ddc85}.ja .jc-menos{color:#ff8a7a}
        .ja .jc-acoes{display:flex;gap:calc(8 * var(--px))}.ja .jc-acoes .botao{flex:1}
        .ja .jc-sim{display:flex;align-items:center;justify-content:center;gap:calc(6 * var(--px))}.ja .jc-sim b{min-width:calc(30 * var(--px));text-align:center}
        .ja .jc-sim button{background:#2a2016;color:#f4efe6;border:1px solid #8a6a2f;border-radius:calc(6 * var(--px));font:inherit;font-size:calc(24 * var(--px));width:calc(34 * var(--px));line-height:1.1;cursor:pointer;padding:0}.ja .jc-sim button:disabled{opacity:.3;cursor:default}
        .ja .jc-l input.jc-pd{border-color:#5fb4ff;box-shadow:0 0 0 1px #5fb4ff66}
        .ja .jc-ganho{display:grid;gap:calc(3 * var(--px));margin:calc(8 * var(--px)) 0}.ja .jc-ganho>summary{cursor:pointer;list-style:none}.ja .jc-ganho>summary::-webkit-details-marker{display:none}.ja .jc-ganho>summary>span:first-child::after{content:' ▸ toque para ver';font-weight:normal;opacity:.75}.ja .jc-ganho[open]>summary>span:first-child::after{content:' ▾'}.ja .jc-ganho:not([open])>summary>span+span{visibility:hidden}
        .ja .jc-g{display:grid;grid-template-columns:1fr calc(160 * var(--px)) calc(160 * var(--px));align-items:center;gap:calc(8 * var(--px));font-size:calc(24 * var(--px));background:#0003;border-radius:calc(6 * var(--px));padding:calc(3 * var(--px)) calc(8 * var(--px))}
        .ja .jc-g>span:not(:first-child){text-align:right}.ja .jc-g small{display:block;font-size:calc(19 * var(--px));opacity:.7}.ja .jc-g.jc-h{background:none;font-size:calc(22 * var(--px));opacity:.8}
        .ja .jc-dados{border-left:3px solid #5fb4ff;padding-left:calc(8 * var(--px))}
        .ja .bc-link{background:none;border:0;color:#ffd36b;font:inherit;text-decoration:underline;cursor:pointer;padding:0}
        .ja .jc-acoes{flex-wrap:wrap}.ja .jc-acoes .botao{flex:1 1 28%}
        .ja .ja-maestria{display:flex;gap:calc(8 * var(--px));flex-wrap:wrap;font-size:calc(24 * var(--px));margin:calc(4 * var(--px)) 0 calc(8 * var(--px))}.ja .ja-maestria span{background:#0005;border-radius:calc(8 * var(--px));padding:calc(2 * var(--px)) calc(10 * var(--px))}
      </style>
      <div class="ja"><main class="tela__conteudo tela__conteudo--paineis">
        <header class="painel titulo-tela titulo-tela--ouro" data-ja-arrastar><button type="button" class="ja-x" data-ja="fechar" title="Fechar">✕</button><h1 class="titulo-tela__texto texto-contornado" data-ja="titulo">Ancião</h1><span class="titulo-tela__ouro texto-ouro texto-contornado" title="Seu ouro"><span data-ja="ouro">—</span><img alt="" src="${location.origin}/assets/ui/ouro.png?v=2"><button type="button" class="ja-x" data-ja="ler" title="Ler de novo">↻</button></span></header>
        <div class="npc-faixa"><img class="npc-faixa__retrato" alt="Ancião" src="${IMG_ANCIAO}"><div class="npc-faixa__balao texto-contornado"><span class="npc-faixa__nome">Bot Calibia</span><span class="npc-faixa__fala" data-ja="fala">lendo…</span><span class="npc-faixa__ver-mais" data-ja="lido"></span></div></div>
        <section class="painel painel--conteudo" data-ja="slot"></section>
      </main></div>`;
    async function abrirJanelaAnciao() {
      if (janelaAnciao) { fecharJanelaAnciao(); return; } // o ícone abre e fecha
      msgAnciao = ''; vistaAnciao = null; opAnciao = null;
      const id = 'bot-calibia-janela-anciao', p = stats.posJanelas?.[id];
      document.getElementById(id)?.remove();
      const raiz = document.createElement('div');
      raiz.id = id;
      raiz.style.cssText = `position:fixed;z-index:2147483647;width:${p?.w || 380}px;max-height:88vh;overflow:auto;overscroll-behavior:contain;resize:horizontal;min-width:280px;container-type:inline-size;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;left:${p ? Math.max(0, Math.min(p.x, innerWidth - 100)) : Math.max(0, innerWidth - 760)}px;top:${p ? Math.max(0, Math.min(p.y, innerHeight - 40)) : 60}px`;
      raiz.innerHTML = HTML_JANELA_ANCIAO;
      document.body.appendChild(raiz); caberNaTela(raiz);
      janelaAnciao = { raiz };
      raiz.addEventListener('toggle', (e) => { if (e.target.matches?.('details.jc-ganho')) calcGanhoAberto = e.target.open; }, true);
      const guardar = () => { (stats.posJanelas ||= {})[id] = { x: raiz.offsetLeft, y: raiz.offsetTop, w: raiz.offsetWidth }; persistir(); };
      raiz.querySelector('[data-ja-arrastar]').style.touchAction = 'none'; raiz.querySelector('[data-ja-arrastar]').addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        const dx = e.clientX - raiz.offsetLeft, dy = e.clientY - raiz.offsetTop;
        const mover = (ev) => { raiz.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 100)) + 'px'; raiz.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; };
        const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); guardar(); caberNaTela(raiz); };
        addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
      });
      let t = 0, w0 = raiz.offsetWidth;
      if (window.ResizeObserver) new ResizeObserver(() => { if (Math.abs(raiz.offsetWidth - w0) > 2) { w0 = raiz.offsetWidth; clearTimeout(t); t = setTimeout(guardar, 400); } }).observe(raiz);
      raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-ja],[data-ja-ir],[data-ja-cat],[data-ja-op],[data-mx]');
        if (!b || b.disabled) return;
        if (b.dataset.ja === 'fechar') return fecharJanelaAnciao();
        if (b.dataset.ja === 'ler') return renderJanelaAnciao(0);
        if (b.dataset.ja === 'jogo') return abrirAnciaoNoJogo();
        if (b.dataset.ja === 'voltar') { vistaAnciao = null; opAnciao = null; msgAnciao = ''; return renderJanelaAnciao(Infinity); }
        if (b.dataset.ja === 'fecharMesa') { opAnciao = null; return renderJanelaAnciao(Infinity); }
        if (b.dataset.jaIr) { vistaAnciao = b.dataset.jaIr; catAnciao = 0; opAnciao = null; msgAnciao = ''; raiz.scrollTop = 0; return renderJanelaAnciao(Infinity); }
        if (b.dataset.jaCat) { catAnciao = +b.dataset.jaCat; opAnciao = null; return renderJanelaAnciao(Infinity); }
        if (b.dataset.jaOp) { opAnciao = opAnciao === b.dataset.jaOp ? null : b.dataset.jaOp; return renderJanelaAnciao(Infinity); }
        if (b.dataset.mx) { const [tp, op, d] = b.dataset.mx.split('|'); mexerNoAnciao(tp, op, +d); }
      });
      calcEventos(raiz);
      renderJanelaAnciao(0);
      clearInterval(timerAnciao); timerAnciao = setInterval(() => renderJanelaAnciao(60000), 60000);
    }
    function fecharJanelaAnciao() { clearInterval(timerAnciao); if (!janelaAnciao) return; janelaAnciao.raiz.remove(); janelaAnciao = null; }
    async function renderJanelaAnciao(idade = 15000) {
      if (!janelaAnciao) return;
      const R = janelaAnciao.raiz, q = (k) => R.querySelector(`[data-ja="${k}"]`), slot = q('slot');
      let j = null;
      try { [j] = await Promise.all([idade === Infinity && estadoJogo ? estadoJogo : lerEstadoDoJogo(idade), nomesDoJogo(), lerCatalogo().catch(() => null), descricoesDoAnciao(), carregarFichaDoJogo().catch(() => null)]); } catch {}
      const p = j?.personagem;
      if (!janelaAnciao) return;
      if (!p) { q('fala').textContent = 'não deu para ler o herói agora. Toque em ↻.'; return; }
      const O = location.origin, info = infoAnciao || { tal: {}, dom: {}, enc: {} };
      q('ouro').textContent = p.ouro != null ? fmt(+p.ouro) : '—';
      q('lido').textContent = `lido do jogo às ${new Date(estadoJogoEm || Date.now()).toLocaleTimeString('pt-BR').slice(0, 5)}`;
      const ap = p.aperfeicoamentos || {}, dm = p.dominio || {}, en = p.encantos || {};
      const soma = (o) => Object.values(o || {}).reduce((s, v) => s + (+v || 0), 0);
      const dados = {
        tal: { pontos: ap.graus || {}, livres: +ap.pontosLivres || 0, usados: soma(ap.graus) },
        dom: { pontos: dm.pontos || {}, livres: +dm.livres || 0, usados: soma(dm.pontos) },
        enc: { pontos: en.pontos || {}, livres: +en.livres || 0, usados: soma(en.pontos) },
      };
      const livresTot = dados.tal.livres + dados.dom.livres + dados.enc.livres;
      q('fala').textContent = msgAnciao || (livresTot ? `Você tem ${fmt(livresTot)} ponto${livresTot > 1 ? 's' : ''} livre${livresTot > 1 ? 's' : ''} para gastar: ${['tal', 'dom', 'enc'].filter((k) => dados[k].livres).map((k) => `${ABAS_ANCIAO[k].nome} ${dados[k].livres}`).join(', ')}.` : 'Nenhum ponto livre agora. Toque num serviço para ver onde estão os seus pontos.');
      const nomeOp = (tipo, op, padrao) => info[tipo]?.[op]?.nome || (tipo !== 'dom' && nomesJogo?.[op]) || padrao;
      const card = (ir, img, nome, curto, chip, chipLivre) => `<button type="button" class="card servico texto-contornado" data-ja-ir="${ir}"><span class="servico__icone"><img alt="" src="${O}${img}"></span><span class="servico__texto"><span class="servico__linha"><span class="servico__nome">${nome}</span>${chip ? `<span class="servico__chip${chipLivre ? ' ja-livre' : ''}">${chip}</span>` : ''}</span><span class="servico__curto">${curto}</span></span></button>`;
      const chipDe = (k) => dados[k].livres ? `${fmt(dados[k].livres)} livre${dados[k].livres > 1 ? 's' : ''}` : `${fmt(k === 'dom' ? +dm.ganhos || dados.dom.usados : k === 'enc' ? +en.ganhos || dados.enc.usados : dados.tal.usados)}&nbsp;pontos`;
      let h = '';
      q('titulo').textContent = vistaAnciao === 'calc' ? 'Calculadora' : vistaAnciao === 'mag' ? 'Magias' : vistaAnciao ? ABAS_ANCIAO[vistaAnciao].nome : 'Ancião';
      if (!vistaAnciao) { // início: os serviços, como na tela do Ancião
        const mg = Array.isArray(p.magias) ? p.magias : [];
        h += `<div class="servicos"><div class="servicos__grupo"><h3 class="servicos__titulo texto-contornado">Aprender</h3>`
          + card('mag', `/assets/magias/${mg.at(-1) || 'labareda'}.webp`, 'Magias', 'As magias da sua classe e a maestria', `${mg.length}&nbsp;aprendidas`)
          + ['tal', 'dom', 'enc'].map((k) => card(k, ABAS_ANCIAO[k].img, ABAS_ANCIAO[k].nome, ABAS_ANCIAO[k].curto, chipDe(k), dados[k].livres > 0)).join('')
          + `<button type="button" class="card servico texto-contornado" data-ja-ir="calc"><span class="servico__icone" style="font-size:calc(56 * var(--px));display:grid;place-items:center">🧮</span><span class="servico__texto"><span class="servico__linha"><span class="servico__nome">Calculadora</span></span><span class="servico__curto">Onde pôr os pontos de Talentos, Domínio e Encantos: por classe, nível, caça ou Arena</span></span></button>`
          + `</div><div class="servicos__grupo"><h3 class="servicos__titulo texto-contornado">No jogo</h3>`
          + `<button type="button" class="card servico texto-contornado" data-ja="jogo"><span class="servico__icone"><img alt="" src="${IMG_ANCIAO}"></span><span class="servico__texto"><span class="servico__linha"><span class="servico__nome">Abrir o Ancião no jogo</span></span><span class="servico__curto">Missões, Guia do Ancião, trilhas e redefinir</span></span></button></div></div>`;
      } else if (vistaAnciao === 'calc') {
        await lerFichaSomada(p).catch(() => null);
        h += htmlCalculadora(p);
      } else if (vistaAnciao === 'mag') {
        const mg = Array.isArray(p.magias) ? p.magias : [], ms = p.maestria || {};
        h += `<button type="button" class="botao botao--secundario botao--pequeno ja-voltar" data-ja="voltar">‹ Voltar</button>`;
        if (Object.keys(ms).length) h += `<div class="oficina__rotulo">Maestria</div><div class="ja-maestria texto-contornado">${Object.entries(ms).map(([k, v]) => `<span>${esc({ golpe: 'Golpe', area: 'Área', cura: 'Cura', forte: 'Forte', ultimate: 'Ultimate' }[k] || k)} <b class="texto-ouro">${fmt(Math.floor(+v || 0))}</b></span>`).join('')}</div>`;
        h += `<div class="oficina__rotulo">Aprendidas (${mg.length})</div><div class="lista-espolios">${mg.map((m) => `<div class="linha-espolio anciao__linha"><span class="slot slot--sem-moldura slot--mini"><img alt="" src="${O}/assets/magias/${esc(m)}.webp"></span><span class="linha-espolio__texto"><span class="linha-espolio__nome">${esc(nomeJogo(m))}</span></span><span class="anciao__situacao texto-ouro">✓</span></div>`).join('') || '<div class="ja-nota">nenhuma</div>'}</div>`;
        h += `<div class="ja-nota">As magias novas o Ancião ensina de graça ao subir de nível; a ordem e a automação delas ficam no jogo.</div>`;
      } else { // Talentos, Domínio ou Encantos
        const tipo = vistaAnciao, A = ABAS_ANCIAO[tipo], D = dados[tipo];
        const ops = OPCOES_ANCIAO[tipo], grupos = [...new Set(ops.map((o) => o[2]))];
        if (catAnciao >= grupos.length) catAnciao = 0;
        h += `<button type="button" class="botao botao--secundario botao--pequeno ja-voltar" data-ja="voltar">‹ Voltar</button>`;
        h += `<div class="oficina texto-contornado"><div class="oficina__topo oficina__topo--linha"><span class="oficina__rotulo">Pontos livres: <span class="texto-ouro">${fmt(D.livres)}</span></span><span class="oficina__rotulo texto-apagado">Usados: ${fmt(D.usados)}${tipo === 'enc' && en.ganhos != null ? ` de ${fmt(+en.ganhos)}` : ''}</span></div>`;
        if (tipo === 'enc') {
          const pr = en.proximo, pc = pr ? Math.min(100, Math.round(100 * (+pr.tem || 0) / Math.max(1, +pr.precisa || 1))) : 0;
          if (pr) h += `<div class="encantos__barra"><span class="barra-progresso barra-progresso--azul"><span class="barra-progresso__cheio" style="width:${pc}%"></span><span class="barra-progresso__texto texto-contornado">Próximo ponto: ${fmt(+pr.tem || 0)}/${fmt(+pr.precisa || 0)}</span></span>${en.fontes ? `<span class="encantos__fontes texto-apagado">Enchem a barra: Bestiário ${fmt(+en.fontes.bestiario || 0)} · Coleção ${fmt(+en.fontes.colecao || 0)} · Chefes ${fmt(+en.fontes.chefes || 0)}</span>` : ''}</div>`;
          const ar = catalogoJogo?.areas?.find((a) => a.id === en.area), ch = (fichaJogo?.chefes || []).find((c) => c.id === en.chefe);
          const alvo = (img, rot, nome) => `<button type="button" class="linha-espolio encantos__alvo" data-ja="jogo" title="Trocar no jogo"><span class="slot slot--mini slot--figura"><img alt="" src="${img}"></span><span class="linha-espolio__texto"><span class="encantos__rotulo texto-apagado">${rot}</span><span class="linha-espolio__nome">${esc(nome)}</span></span><span class="anciao__situacao texto-ouro">Trocar 🎮</span></button>`;
          h += `<div class="encantos__alvos">${alvo(ar?.monstros?.[0] ? `${O}/assets/monstros/${ar.monstros[0]}.webp` : `${O}/assets/encantos/encantos.webp`, 'Área', en.area ? (ar?.nome || nomeJogo(en.area)) : 'Escolha a área')}${alvo(ch?.arte ? `${O}/assets/monstros/${ch.arte}.webp` : `${O}/assets/encantos/chefe.webp`, 'Chefe', en.chefe ? (ch?.nome || nomeJogo(en.chefe)) : 'Escolha o chefe')}</div>`;
        }
        h += `<div class="categorias" role="tablist" style="grid-template-columns:repeat(${grupos.length},1fr)">${grupos.map((g, i) => `<button type="button" role="tab" aria-selected="${i === catAnciao}" class="categorias__item texto-contornado" data-ja-cat="${i}"><img class="categorias__icone" alt="" src="${O}/assets/${A.pasta}/${A.cats[i]?.[1] || ''}.webp"><span class="categorias__nome">${esc(g)}${ops.filter((o) => o[2] === g).some((o) => +D.pontos[o[0]] > 0) ? ` · ${ops.filter((o) => o[2] === g).reduce((s, o) => s + (+D.pontos[o[0]] || 0), 0)}` : ''}</span></button>`).join('')}</div>`;
        h += `<div class="lista-espolios" role="listbox">`;
        for (const [op, nome, g, lim0] of ops.filter((o) => o[2] === grupos[catAnciao])) {
          const v = +D.pontos[op] || 0, lim = info[tipo]?.[op]?.limite || lim0;
          h += `<button type="button" role="option" aria-selected="${opAnciao === op}" class="linha-espolio anciao__linha${opAnciao === op ? ' linha-espolio--marcada' : ''}" data-ja-op="${op}"><span class="slot slot--sem-moldura slot--mini"><img alt="" src="${O}/assets/${A.pasta}/${op}.webp"></span><span class="linha-espolio__texto"><span class="linha-espolio__nome">${esc(nomeOp(tipo, op, nome))}</span></span><span class="anciao__situacao ${v ? 'texto-ouro' : 'texto-apagado'}">${v}${lim ? `/${lim}` : ''}</span></button>`;
        }
        h += `</div></div>`;
        const sel = opAnciao && ops.find((o) => o[0] === opAnciao);
        if (sel) {
          const [op, nome, , lim0] = sel, v = +D.pontos[op] || 0, lim = info[tipo]?.[op]?.limite || lim0, desc = info[tipo]?.[op]?.descricao;
          const podeMais = !mexendoAnciao && D.livres > 0 && !(lim && v >= lim), podeMenos = !mexendoAnciao && v > 0;
          h += `<section class="painel bancada mesa texto-contornado mesa--com-fechar ja-mesa"><button type="button" class="botao botao--secundario botao--pequeno detalhe-item__fechar" data-ja="fecharMesa">Fechar</button><div class="mesa__alvo"><div class="mesa__alvo-itens"><span class="slot slot--sem-moldura slot--bancada-grande"><img alt="" src="${O}/assets/${A.pasta}/${op}.webp"></span></div><div class="mesa__alvo-texto"><span class="mesa__nome">${esc(nomeOp(tipo, op, nome))} · ${v}${lim ? `/${lim}` : ''}</span>${desc ? `<span class="ja-desc">${esc(desc)}</span>` : ''}</div></div>`
            + `<div class="bancada__botoes"><button type="button" class="botao talento__menos" data-mx="${tipo}|${op}|-1"${podeMenos ? '' : ' disabled'} title="Tirar 1 ponto (pode custar ouro; pede confirmação)">−1</button><button type="button" class="botao bancada__acao${podeMais ? '' : ' botao--falta'}" data-mx="${tipo}|${op}|1"${podeMais ? '' : ' disabled'}>${mexendoAnciao ? '⏳' : D.livres <= 0 ? 'Sem pontos livres' : lim && v >= lim ? 'No limite' : 'Pôr +1 ponto'}</button></div></section>`;
        } else h += `<div class="ja-nota">Toque numa linha para ver o que ela faz e pôr ou tirar pontos. Redefinir e as trilhas: “Abrir o Ancião no jogo”.</div>`;
      }
      slot.innerHTML = h;
    }
    // ---------- 🧮 Calculadora de pontos (Talentos, Domínio e Encantos) ----------
    // Valor de cada ponto e limites: do código do jogo. Pesos: as trilhas do próprio Ancião (medidas pelo jogo na caça,
    // nos chefes do Tom e na Arena) + ajustes por classe e faixa de nível; todos editáveis e guardados por combinação.
    const CALC_CLASSES = { guerreiro: 'Guerreiro', arqueiro: 'Arqueiro', mago: 'Mago' };
    const CALC_OBJ = { caca: '🎯 Caça e XP', economia: '💰 Economia (menos poções)', desafios: '👹 Chefes e masmorras', arena: '⚔️ Arena', equilibrio: '⚖️ Equilíbrio' };
    const CALC_FAIXAS = [['1-49', 'nível 1–49', 1, 49], ['50-89', 'nível 50–89', 50, 89], ['90-129', 'nível 90–129', 90, 129], ['130+', 'nível 130+', 130, Infinity]];
    const faixaDoNivel = (n) => (CALC_FAIXAS.find((f) => n >= f[2] && n <= f[3]) || CALC_FAIXAS[0])[0];
    // talentos: valor fixo por ponto, por classe (q_ = 15/10/10, J_ = 5/15/30, Y_ = igual) — unidade do efeito
    const CALC_TAL = {
      'dano-basico': [[1, 1, 1], 'de dano no ataque básico'], 'poder-magias': [[5, 5, 5], 'de poder nas magias'],
      'vida-por-golpe': [[0.3, 0.2, 0.2], 'de vida por acerto'], 'mana-por-golpe': [[0.03, 0.03, 0.03], 'de mana por acerto'],
      'vida-maxima': [[6, 4, 4], 'de vida máxima'], 'mana-maxima': [[2, 6, 12], 'de mana máxima'],
      defesa: [[0.3, 0.2, 0.2], 'de defesa por golpe'], 'vida-por-abate': [[1.5, 1, 1], 'de vida por abate'],
      'recuperacao-vida': [[0.15, 0.1, 0.1], 'na recuperação de vida'], 'recuperacao-mana': [[0.025, 0.025, 0.025], 'na recuperação de mana'],
      pocoes: [[6, 4, 4], 'em cada poção'], 'forca-cura': [[9, 6, 6], 'na magia de cura'],
    };
    // domínio e encantos: % por ponto (− = diminui). Encantos: sem limite, mas cada ponto rende um pouco menos.
    const CALC_PCT = {
      dom: { velocidade: [0.5, '+', 'velocidade do ataque básico'], critico: [0.75, '+', 'chance de crítico'], 'dano-basico': [0.5, '+', 'dano do ataque básico'], 'golpe-duplo': [0.5, '+', 'chance de golpe duplo'],
        recarga: [1, '−', 'recarga das magias'], 'dano-magias': [1, '+', 'dano das magias'], 'gasto-mana': [0.5, '−', 'gasto de mana'], 'pocoes-e-cura': [1, '+', 'poções e cura'],
        'dano-recebido': [0.5, '−', 'dano recebido'], esquiva: [0.5, '+', 'esquiva'], roubo: [0.1, '+', 'roubo de vida (e 0,025% de mana)'], recuperacao: [2, '+', 'recuperação de vida e mana'] },
      enc: { 'mais-dano': [0.75, '+', 'dano'], critico: [0.5, '+', 'chance de crítico'], 'dano-em-area': [2, '+', 'dano em área'], 'menos-dano': [1, '−', 'dano recebido'], esquiva: [0.5, '+', 'esquiva'],
        devolver: [2.5, '+', 'dano devolvido'], paralisar: [0.5, '+', 'chance de paralisar'], 'roubo-vida': [0.1, '+', 'roubo de vida'], 'roubo-mana': [0.01, '+', 'roubo de mana'] },
    };
    const CALC_TODOS = (tipo) => OPCOES_ANCIAO[tipo].map((o) => o[0]);
    // pesos-base: 3 nas opções da trilha do jogo, 0 nas outras (Equilíbrio: 1 em tudo)
    function calcPesosBase(tipo, obj, classe, faixa) {
      const w = {}; for (const op of CALC_TODOS(tipo)) w[op] = obj === 'equilibrio' ? 1 : 0;
      const marca = (ops, v = 3) => { for (const op of ops) w[op] = v; };
      const g = classe === 'guerreiro';
      if (tipo === 'tal') {
        if (obj === 'caca') { marca(['vida-por-golpe', 'mana-por-golpe']); marca([g ? 'dano-basico' : 'poder-magias'], 4); marca([g ? 'poder-magias' : 'dano-basico'], 1); }
        if (obj === 'economia') marca(g ? ['recuperacao-vida', 'recuperacao-mana', 'vida-por-abate', 'vida-por-golpe', 'mana-por-golpe'] : ['recuperacao-vida', 'recuperacao-mana', 'pocoes', 'forca-cura']);
        if (obj === 'desafios') marca(['vida-maxima', 'defesa', 'forca-cura', 'pocoes']);
        if (obj === 'arena') marca(g ? ['dano-basico'] : ['poder-magias', 'vida-por-golpe']);
      } else if (tipo === 'dom') {
        const fisico = ['velocidade', 'critico', 'dano-basico', 'golpe-duplo'], magia = ['recarga', 'dano-magias', 'dano-recebido', 'esquiva'];
        if (obj === 'caca') marca(fisico);
        if (obj === 'economia') marca(['dano-recebido', 'esquiva', 'roubo', 'recuperacao']);
        if (obj === 'desafios') marca(magia);
        if (obj === 'arena') marca(g ? fisico : magia);
      } else { // encantos: o jogo não tem trilha; valem só contra a área e o chefe escolhidos
        if (obj === 'caca') { marca(['mais-dano', 'dano-em-area']); marca(['critico'], g ? 2 : 1); marca([g ? 'roubo-vida' : 'roubo-mana'], 1); }
        if (obj === 'economia') { marca(['roubo-vida', 'roubo-mana', 'menos-dano'], 2); marca(['esquiva', 'mais-dano'], 1); }
        if (obj === 'desafios' || obj === 'arena') { marca(['mais-dano']); marca(['menos-dano'], 2); marca(['esquiva', 'roubo-vida'], 1); }
      }
      // faixa de nível (ajuste do bot): no começo o que volta sozinho pesa mais; do 130 em diante os valores fixos pesam menos
      const sustento = ['recuperacao-vida', 'recuperacao-mana', 'vida-por-abate', 'recuperacao'];
      const fator = faixa === '1-49' ? 1.25 : faixa === '130+' ? 0.75 : 1;
      if (fator !== 1 && tipo !== 'enc') for (const op of sustento) if (w[op] > 0) w[op] = Math.round(w[op] * fator * 10) / 10;
      return w;
    }
    const calcChave = (s) => `${s.obj}|${s.classe}|${s.faixa}`;
    function calcPesos(tipo, s, sin) {
      const w = calcPesosBase(tipo, s.obj, s.classe, s.faixa);
      for (const [op, v] of Object.entries(sin?.aj?.[tipo] || {})) w[op] = Math.max(0, Math.min(9, Math.round(((w[op] || 0) + v) * 10) / 10));
      return s.semVoce ? w : { ...w, ...(CONFIG.calcPesos?.[calcChave(s)]?.[tipo] || {}) };
    }
    // distribui N pontos em proporção aos pesos (sempre no que está mais abaixo da sua parte), respeitando os limites
    function calcDistribuir(tipo, total, pesos, limites) {
      const r = {}; const ops = CALC_TODOS(tipo);
      for (const op of ops) r[op] = 0;
      for (let k = 0; k < total; k++) {
        const cabe = (op) => !(limites[op] != null && r[op] >= limites[op]);
        let cand = ops.filter((op) => pesos[op] > 0 && cabe(op));
        if (!cand.length) cand = ops.filter(cabe); // tudo cheio: o resto vai por igual
        if (!cand.length) break;
        let melhor = null, nota = Infinity;
        for (const op of cand) { const n = (r[op] + 1) / (pesos[op] > 0 ? pesos[op] : 0.01); if (n < nota) { nota = n; melhor = op; } }
        r[melhor]++;
      }
      for (const op of ops) if (!r[op]) delete r[op];
      return r;
    }
    const fmtNum = (v) => (Math.round(v * 1000) / 1000).toLocaleString('pt-BR');
    function calcEfeito(tipo, op, n, classe) {
      if (!n) return '';
      if (tipo === 'tal') { const d = CALC_TAL[op]; if (!d) return ''; const i = Object.keys(CALC_CLASSES).indexOf(classe); return `+${fmtNum(d[0][Math.max(0, i)] * n)} ${d[1]}`; }
      const d = CALC_PCT[tipo]?.[op]; if (!d) return '';
      if (tipo === 'enc') { let s = 0; for (let k = 0; k < n; k++) s += d[0] * Math.pow(0.97, k); return `≈${d[1]}${fmtNum(s)}% ${d[2]}`; } // rende um pouco menos a cada ponto (estimativa)
      return `${d[1]}${fmtNum(d[0] * n)}% ${d[2]}`;
    }
    // ---------- 📊 dados da caça para a Calculadora ----------
    // Os eventos que o jogo manda na caça (os mesmos que a tela mostra) viram uma amostra da última hora:
    // acertos, golpes recebidos, abates, avisos de "sem mana" e quantos acertos cada monstro leva.
    const amostrasCaca = []; let seqCaca = 0, idCacaAmostra = null;
    function amostrarCaca(j) {
      const c = j?.caca, ev = c?.eventos, heroi = j?.personagem?.id;
      if (!Array.isArray(ev) || !ev.length || c.dungeon || !c.areaId) return;
      if (c.id !== idCacaAmostra) { idCacaAmostra = c.id; seqCaca = 0; }
      const novos = ev.filter((e) => +e.seq > seqCaca).sort((x, y) => x.seq - y.seq);
      if (!novos.length) return;
      seqCaca = +novos.at(-1).seq;
      const a = { heroi, area: c.areaId, t: Date.now(), seg: 0, basico: 0, magia: 0, danoBasico: 0, danoMagia: 0, recebidos: 0, danoRecebido: 0, abates: 0, semMana: 0, curas: 0 };
      let ant = null;
      for (const e of novos) {
        if (ant != null) a.seg += Math.min(10, Math.max(0, (+e.t - ant) / 1000)); // pausas longas (luta parada, cidade) não contam
        ant = +e.t;
        const dano = +e.dano || 0;
        if (e.tipo === 'golpe' && e.de === 'jogador') { if (dano > 0) { if (String(e.acao).startsWith('magia:')) { a.magia++; a.danoMagia += dano; } else { a.basico++; a.danoBasico += dano; } } }
        else if (e.tipo === 'golpe' && e.de === 'monstro') { a.recebidos++; a.danoRecebido += dano; }
        else if (e.tipo === 'abate') a.abates++;
        else if (e.tipo === 'aviso' && e.codigo === 'sem-mana') a.semMana++;
        else if (e.tipo === 'cura') a.curas++;
      }
      if (a.seg < 5) return;
      amostrasCaca.push(a);
      while (amostrasCaca.length && (Date.now() - amostrasCaca[0].t > 60 * 60000 || amostrasCaca.length > 300)) amostrasCaca.shift();
    }
    // medidas por hora: dano causado/recebido e abates pelo resumo da caçada (mais longo); acertos e avisos pela amostra
    function medidasCaca(j, p) {
      const c = j?.caca, area = c?.areaId || amostrasCaca.filter((a) => a.heroi === p?.id).at(-1)?.area;
      if (!p || !area || c?.dungeon) return null;
      const s = { seg: 0, basico: 0, magia: 0, danoBasico: 0, danoMagia: 0, recebidos: 0, danoRecebido: 0, abates: 0, semMana: 0 };
      for (const a of amostrasCaca) if (a.heroi === p.id && a.area === area) for (const k in s) s[k] += a[k] || 0;
      const r = c?.areaId === area ? c.resumo : null;
      const horasR = r?.inicio && r?.fim ? (r.fim - r.inicio) / 3.6e6 : 0, comR = horasR >= 0.1, segA = s.seg, comA = segA >= 60;
      if (!comR && !comA) return null;
      const porH = (n) => n / segA * 3600;
      const abatesR = Object.values(r?.abates || {}).reduce((x, v) => x + (+v || 0), 0);
      const ult = j?.ultima;
      const M = {
        area, nomeArea: nomeDaArea(area) || area, minutos: Math.max(1, Math.round(Math.max(horasR * 60, segA / 60))), amostra: comA,
        causadoH: comR ? (+r.danoCausado || 0) / horasR : porH(s.danoBasico + s.danoMagia),
        recebidoH: comR ? (+r.danoRecebido || 0) / horasR : porH(s.danoRecebido),
        abatesH: comR ? abatesR / horasR : porH(s.abates),
        acertosH: comA ? porH(s.basico + s.magia) : 0,
        recebidosH: comA ? porH(s.recebidos) : 0,
        semManaMin: comA ? s.semMana / segA * 60 : 0,
        parteBasico: s.danoBasico + s.danoMagia > 0 ? s.danoBasico / (s.danoBasico + s.danoMagia) : null,
        acertosPorAbate: s.abates >= 10 ? (s.basico + s.magia) / s.abates : null,
        semPocaoMana: r?.semPocoes?.recurso === 'mana', semPocaoVida: ['hp', 'vida'].includes(r?.semPocoes?.recurso),
        morreu: ult?.motivo === 'morreu' && ult?.areaId === area && Date.now() - (+ult.fim || 0) < 3 * 3.6e6,
      };
      M.pressao = p.hpMax ? M.recebidoH / p.hpMax : 0; // quantas vidas cheias o herói perde por hora
      return M;
    }
    // 📊 o que a caça mostra vira ajuste nos pesos (só em Caça, Economia e Equilíbrio, e só com o seu herói)
    const CALC_OBJ_CACA = ['caca', 'economia', 'equilibrio'];
    function calcSinais(p, s) {
      if (!p || CONFIG.calcUsarCaca === false || !s?.heroi || !CALC_OBJ_CACA.includes(s.obj)) return null;
      const M = medidasCaca(estadoJogo, p); if (!M) return null;
      const aj = { tal: {}, dom: {}, enc: {} }, txt = [], g = s.classe === 'guerreiro', um = (n) => fmtNum(Math.round(n * 10) / 10);
      const mais = (tipo, ops, v) => { for (const op of ops) aj[tipo][op] = (aj[tipo][op] || 0) + v; };
      if (M.semManaMin >= 0.5 || M.semPocaoMana) {
        const forte = M.semManaMin >= 3;
        mais('tal', ['mana-por-golpe'], forte ? 4 : 2); mais('tal', ['recuperacao-mana'], forte ? 3 : 2); if (!g) mais('tal', ['mana-maxima'], 1);
        mais('dom', ['gasto-mana'], 3); mais('dom', ['recuperacao', 'roubo'], 1); mais('enc', ['roubo-mana'], 2);
        txt.push(M.semManaMin >= 0.5 ? `fica sem mana (${um(M.semManaMin)} avisos por minuto): mais peso no que devolve mana` : 'a mana acabou durante a caça: mais peso no que devolve mana');
      }
      if (M.morreu || M.pressao >= 3 || M.semPocaoVida) {
        mais('tal', ['vida-por-golpe', 'defesa'], 2); mais('tal', ['vida-maxima', 'recuperacao-vida'], 1);
        mais('dom', ['dano-recebido'], 3); mais('dom', ['esquiva', 'roubo'], 1); mais('enc', ['menos-dano'], 2); mais('enc', ['roubo-vida'], 1);
        txt.push(M.morreu ? 'morreu nesta área há pouco: mais peso em vida e defesa' : M.semPocaoVida ? 'a vida apertou na caça: mais peso em vida e defesa' : `perde ${um(M.pressao)}× a vida máxima por hora: mais peso em vida e defesa`);
      } else if (M.pressao < 0.5 && M.minutos >= 10) {
        mais('tal', ['defesa', 'vida-maxima'], -9); mais('dom', ['dano-recebido', 'esquiva'], -9); mais('enc', ['menos-dano', 'esquiva'], -9);
        txt.push('quase não apanha aqui: defesa e vida máxima saem da conta');
      }
      if (M.acertosPorAbate && M.acertosPorAbate <= 1.5) {
        mais('tal', ['dano-basico', 'poder-magias'], -2); mais('dom', ['dano-basico', 'dano-magias', 'critico'], -2); mais('enc', ['mais-dano', 'critico'], -2); mais('enc', ['dano-em-area'], 1);
        txt.push(`cada monstro cai com ${um(M.acertosPorAbate)} acerto(s): mais dano quase não acelera a caça`);
      }
      return { M, aj, txt };
    }
    function htmlDadosCaca(sin, s) {
      if (!CALC_OBJ_CACA.includes(s.obj) || !s.heroi) return '';
      if (CONFIG.calcUsarCaca === false) return `<div class="ja-nota jc-dados">📊 Os dados da caça estão desligados: os pesos seguem só a trilha. <button type="button" class="bc-link" data-calc-acao="caca-on">usar os dados da caça</button></div>`;
      if (!sin) return `<div class="ja-nota jc-dados">📊 Ainda sem dados da caça nesta área: o bot junta enquanto o herói caça (alguns minutos) e ajusta os pesos ao que acontece com o seu herói.</div>`;
      return `<div class="ja-nota jc-dados">📊 Pela sua caça em <b>${esc(sin.M.nomeArea)}</b> (${fmt(sin.M.minutos)} min): ${sin.txt.length ? esc(sin.txt.join('; ')) + '. Os pesos com borda azul já vêm ajustados.' : 'nada fora do normal, os pesos seguem a trilha.'} <button type="button" class="bc-link" data-calc-acao="caca-off">não usar</button></div>`;
    }
    // 📈 o que a sugestão (ou a simulação) muda na prática, com os números do herói e da caça
    const valTal = (op, n, classe) => { const d = CALC_TAL[op]; if (!d || !n) return 0; const i = Object.keys(CALC_CLASSES).indexOf(classe); return d[0][Math.max(0, i)] * n; };
    function pctDe(tipo, op, n) { const d = CALC_PCT[tipo]?.[op]; if (!d || !n) return 0; if (tipo !== 'enc') return d[0] * n; let s = 0; for (let k = 0; k < n; k++) s += d[0] * Math.pow(0.97, k); return s * fatorEncanto(op); }
    function calcGanho(tipo, P, p, s, M) {
      const L = [], a = P.atual, b = P.sug, cl = s.classe;
      const linha = (nome, x, y, un = '', nota = '', menos = false) => { if (Math.abs(x) < 1e-9 && Math.abs(y) < 1e-9) return; L.push({ nome, x, y, un, nota, menos }); };
      const umAcerto = M?.acertosPorAbate && M.acertosPorAbate <= 1.5;
      if (tipo === 'tal') {
        const t = (op, o) => valTal(op, +o[op] || 0, cl);
        if (p?.hpMax) linha('Vida máxima', p.hpMax, p.hpMax - t('vida-maxima', a) + t('vida-maxima', b));
        if (p?.manaMax) linha('Mana máxima', p.manaMax, p.manaMax - t('mana-maxima', a) + t('mana-maxima', b));
        const atr = atributosDoHeroi(p);
        if (atr) {
          linha('Ataque por golpe (ataque básico)', atr.ataque + t('dano-basico', a), atr.ataque + t('dano-basico', b), '', `${atr.arma ? atr.arma + ' e nível' : 'nível'}: ${fmt(atr.ataque)}; o resto é dos talentos` + (umAcerto ? ' · os monstros daqui já caem com 1 acerto' : ''));
          linha('Defesa por golpe de perto', atr.defesa + t('defesa', a), atr.defesa + t('defesa', b), '', `itens: ${fmt(atr.defesa)}; o resto é dos talentos`);
          if (atr.poderMagico) linha('Poder mágico (força das magias)', atr.poderMagico, atr.poderMagico, '', `${atr.livro ? atr.livro + ', ' : ''}itens e nível; os talentos de magia somam dano à parte`);
        } else linha('Dano a mais no ataque básico', t('dano-basico', a), t('dano-basico', b), ' /acerto', umAcerto ? 'os monstros daqui já caem com 1 acerto' : '');
        linha('Dano a mais nas magias', t('poder-magias', a), t('poder-magias', b), ' /acerto');
        if (M?.amostra) {
          const vida = (o) => M.acertosH * t('vida-por-golpe', o) + M.abatesH * t('vida-por-abate', o) + 3600 * t('recuperacao-vida', o);
          const mana = (o) => M.acertosH * t('mana-por-golpe', o) + 3600 * t('recuperacao-mana', o);
          linha('Vida que volta por hora', vida(a), vida(b), '', `dos talentos; você perde ~${fmt(Math.round(M.recebidoH))}/h`);
          linha('Mana que volta por hora', mana(a), mana(b), '', M.semManaMin >= 0.5 ? `dos talentos; fica sem mana ${fmtNum(Math.round(M.semManaMin * 10) / 10)}×/min` : 'dos talentos');
          linha('Dano que a defesa segura por hora', M.recebidosH * t('defesa', a), M.recebidosH * t('defesa', b), '', 'no máximo: golpe que já não tira vida não conta');
        } else {
          linha('Vida por acerto', t('vida-por-golpe', a), t('vida-por-golpe', b));
          linha('Mana por acerto', t('mana-por-golpe', a), t('mana-por-golpe', b));
          linha('Vida por abate', t('vida-por-abate', a), t('vida-por-abate', b));
          linha('Recuperação de vida', t('recuperacao-vida', a), t('recuperacao-vida', b), ' /s');
          linha('Recuperação de mana', t('recuperacao-mana', a), t('recuperacao-mana', b), ' /s');
          linha('Defesa por golpe recebido', t('defesa', a), t('defesa', b));
        }
        linha('Vida a mais em cada poção', t('pocoes', a), t('pocoes', b));
        linha('Cura a mais na magia de cura', t('forca-cura', a), t('forca-cura', b));
      } else if (M) {
        const pc = (op, o) => pctDe(tipo, op, +o[op] || 0), pb = M.parteBasico ?? 0.5;
        const fDano = (o) => tipo === 'dom' ? pb * (1 + pc('dano-basico', o) / 100) + (1 - pb) * (1 + pc('dano-magias', o) / 100) : 1 + pc('mais-dano', o) / 100;
        const fRec = (o) => Math.max(0.05, 1 - pc(tipo === 'dom' ? 'dano-recebido' : 'menos-dano', o) / 100);
        const rv = (o) => pc(tipo === 'dom' ? 'roubo' : 'roubo-vida', o), rm = (o) => tipo === 'dom' ? (+o.roubo || 0) * 0.025 : pc('roubo-mana', o);
        const da = M.causadoH, db = M.causadoH * fDano(b) / fDano(a);
        linha('Dano causado por hora', da, db, '', umAcerto ? 'os monstros daqui já caem com 1 acerto: dano a mais pouco vira XP' : '');
        linha('Dano recebido por hora', M.recebidoH, M.recebidoH * fRec(b) / fRec(a), '', '', true);
        linha('Vida do roubo por hora', da * rv(a) / 100, db * rv(b) / 100);
        linha('Mana do roubo por hora', da * rm(a) / 100, db * rm(b) / 100);
      }
      for (const l of linhasDaFicha(tipo, P, p, cl)) L.push(l);
      return L;
    }
    function htmlGanho(tipo, P, p, s, M) {
      if (!P.total) return '';
      const L = calcGanho(tipo, P, p, s, M);
      const nota = M?.amostra || (M && tipo !== 'tal') ? `Por hora: medido em ${fmt(M.minutos)} min de caça em ${esc(M.nomeArea)} (estimativa: o jogo arredonda e os monstros variam).` : 'Com o herói caçando por alguns minutos, aqui aparece também o efeito por hora (vida, mana e dano).';
      if (!L.length) return tipo === 'tal' ? '' : `<div class="ja-nota">📈 ${nota}</div>`;
      const v = (n) => Math.abs(n) >= 100 ? fmt(Math.round(n)) : fmtNum(Math.round(n * 10) / 10);
      let h = `<details class="jc-ganho"${calcGanhoAberto ? ' open' : ''}><summary class="jc-g jc-h"><span>📈 Na prática</span><span>agora</span><span>${P.simula ? 'simulado' : 'sugerido'}</span></summary>`;
      for (const l of L) {
        const igual = Math.abs(l.y - l.x) < 1e-6, melhor = l.menos ? l.y < l.x : l.y > l.x;
        h += `<div class="jc-g"><span>${esc(l.nome)}${l.nota ? `<small>${esc(l.nota)}</small>` : ''}</span><span>${v(l.x)}${esc(l.un)}</span><span class="${igual ? '' : melhor ? 'jc-mais' : 'jc-menos'}">${v(l.y)}${esc(l.un)}</span></div>`;
      }
      return h + `<div class="ja-nota">${nota}</div></details>`;
    }
    // ---------- ⚔️ equipamento e Ficha do herói (para a Calculadora) ----------
    // Ataque, Defesa e Poder mágico: a mesma conta da aba Herói do jogo (classe, nível e itens equipados).
    const ATR_CLASSE = { guerreiro: { ataque: [10, 1.2], defesa: [10, 3.5], magia: [0, 0.3] }, arqueiro: { ataque: [10, 1.2], defesa: [10, 1.2], magia: [0, 1] }, mago: { ataque: [10, 0], defesa: [10, 0.5], magia: [0, 0.9] } };
    const ATR_MULT_ATAQUE = { guerreiro: 1, arqueiro: 0.72, mago: 1.65 }, ATR_MULT_ESCUDO = { guerreiro: 1, arqueiro: 0.7, mago: 0 };
    function atributosDoHeroi(p) {
      const R = fichaJogo?.R, cl = p?.classe, n = +p?.nivel || 1, A = ATR_CLASSE[cl];
      if (!R || !A || !p.equipamento) return null;
      const arred = (e) => Math.ceil(e - 0.5 - 1e-9) || 0, porNivel = ([b, k], nv) => arred(b + k * (nv - 1));
      const base = { ataque: porNivel(A.ataque, n), defesa: porNivel(A.defesa, n), magia: porNivel(A.magia, n) };
      const serve = (d) => d && (!d.classes || d.classes.includes(cl));
      const itens = Object.values(p.equipamento).map((id) => id && R[id]).filter(serve);
      const arma = serve(p.equipamento.arma && R[p.equipamento.arma]) ? R[p.equipamento.arma] : null;
      let ataque = 0;
      if (arma) {
        if (arma.dano) { const r = (nv) => porNivel(ATR_CLASSE.arqueiro.ataque, nv) + 4, f = r(n) / r(arma.nivel ?? 1); ataque = (Math.floor(arma.dano.min * f) + Math.floor(arma.dano.max * f)) / 2; }
        else { const t = n + 7, k = Math.floor((Math.sqrt(2 * t + 2025) + 5) / 10); ataque = Math.floor((t + 1000) / k) + 50 * k - 450 + Math.floor(1.2 * (arma.ataque ?? 0) * (base.ataque + 4) / 28); }
        ataque *= ATR_MULT_ATAQUE[cl];
      }
      const mao = itens.find((d) => d.slot === 'mao-secundaria');
      let bloq = 0;
      if (mao?.defesa) bloq = Math.floor((mao.defesa + (arma?.modDefesa ?? 0)) * (base.defesa + 10) / 40);
      else if (arma?.defesa && arma.familia === 'corpo-a-corpo') bloq = Math.floor(arma.defesa * (base.ataque + 10) / 40);
      bloq = Math.floor(bloq * ATR_MULT_ESCUDO[cl]);
      const arm = itens.reduce((s, d) => s + (d.armadura ?? 0), 0);
      return {
        ataque: Math.round(ataque), defesa: Math.round((Math.floor(bloq / 2) + bloq) / 2 + (arm / 2 + Math.max(arm / 2, arm - 1)) / 2),
        poderMagico: Math.round(base.magia + itens.reduce((s, d) => s + (d.poderMagico ?? 0), 0)), arma: arma?.nome || null, livro: mao?.poderMagico ? mao.nome : null,
      };
    }
    // a Ficha do herói do jogo (só leitura): cada atributo somado de itens, gemas, talentos, Domínio e Encantos, com o teto
    let calcFicha = null;
    async function lerFichaSomada(p) {
      if (!p?.id) return null;
      if (calcFicha?.heroi === p.id && Date.now() - calcFicha.em < 60000) return calcFicha;
      const j = await lerJson(`/api/v1/personagens/${encodeURIComponent(p.id)}/tudo-somado`).catch(() => null);
      if (Array.isArray(j?.linhas)) calcFicha = { heroi: p.id, em: Date.now(), linhas: j.linhas };
      return calcFicha;
    }
    const SISTEMA_FICHA = { tal: 'talentos', dom: 'dominio', enc: 'encantos' };
    const FICHA_IDS = {
      tal: { 'dano-basico': ['dano-basico'], 'poder-magias': ['poder-magias'], 'vida-por-golpe': ['vida-por-golpe'], 'mana-por-golpe': ['mana-por-golpe'], 'vida-maxima': ['vida-maxima'], 'mana-maxima': ['mana-maxima'],
        defesa: ['defesa'], 'vida-por-abate': ['vida-por-abate'], 'recuperacao-vida': ['vida-por-segundo'], 'recuperacao-mana': ['mana-por-segundo'], pocoes: ['pocao-vida'], 'forca-cura': ['forca-cura'] },
      dom: { velocidade: ['velocidade'], critico: ['critico'], 'dano-basico': ['dano-basico-pct'], 'golpe-duplo': ['golpe-duplo'], recarga: ['recarga'], 'dano-magias': ['dano-magias'], 'gasto-mana': ['gasto-mana'],
        'pocoes-e-cura': ['forca-pocoes', 'forca-cura-pct'], 'dano-recebido': ['pele-grossa'], esquiva: ['esquiva'], roubo: ['roubo-vida', 'roubo-mana'], recuperacao: ['recuperacao-vida', 'recuperacao-mana'] },
    };
    const idsFicha = (tipo, op) => FICHA_IDS[tipo]?.[op] || (tipo === 'enc' ? ['encanto-' + op] : []);
    const NOMES_FICHA = { 'dano-basico': 'Dano do ataque básico', 'dano-basico-pct': 'Dano do ataque', critico: 'Crítico', velocidade: 'Velocidade', 'golpe-duplo': 'Golpe duplo', 'poder-magias': 'Poder das magias', 'dano-magias': 'Dano das magias',
      recarga: 'Recarga', 'gasto-mana': 'Gasto de mana', defesa: 'Defesa por golpe', 'pele-grossa': 'Pele grossa', esquiva: 'Esquiva', 'roubo-vida': 'Roubo de vida', 'roubo-mana': 'Roubo de mana', 'vida-por-golpe': 'Vida por acerto',
      'mana-por-golpe': 'Mana por acerto', 'vida-por-segundo': 'Recuperação de vida', 'mana-por-segundo': 'Recuperação de mana', 'recuperacao-vida': 'Tiques de vida mais rápidos', 'recuperacao-mana': 'Tiques de mana mais rápidos',
      'vida-por-abate': 'Vida por abate', 'vida-maxima': 'Vida máxima', 'mana-maxima': 'Mana máxima', 'pocao-vida': 'Poção de vida', 'forca-pocoes': 'Força das poções', 'forca-cura': 'Força da cura', 'forca-cura-pct': 'Força da cura',
      'encanto-mais-dano': 'Mais dano (encanto)', 'encanto-critico': 'Crítico (encanto)', 'encanto-dano-em-area': 'Dano em área (encanto)', 'encanto-paralisar': 'Paralisar (encanto)', 'encanto-menos-dano': 'Menos dano (encanto)',
      'encanto-esquiva': 'Esquiva (encanto)', 'encanto-devolver': 'Devolver dano (encanto)', 'encanto-roubo-vida': 'Roubo de vida (encanto)', 'encanto-roubo-mana': 'Roubo de mana (encanto)' };
    const FONTES_FICHA = { talentos: 'talentos', dominio: 'Domínio', itens: 'itens', gemas: 'gemas', anel: 'Anel do Caçador', encantos: 'Encantos' };
    const linhaFicha = (p, id) => (calcFicha?.heroi === p?.id ? calcFicha.linhas.find((l) => l.id === id) : null) || null;
    const parteFicha = (L, fonte) => (L?.partes || []).filter((x) => x.fonte === fonte).reduce((s, x) => s + (+x.valor || 0), 0);
    const brutoFicha = (L) => (L?.partes || []).reduce((s, x) => s + (+x.valor || 0), 0);
    // quanto N pontos de uma opção somam numa linha da Ficha (na unidade da Ficha: % viram fração)
    function contribFicha(tipo, op, n, id, cl) {
      if (!n) return 0;
      if (tipo === 'tal') return valTal(op, n, cl);
      if (tipo === 'dom') return n * (id === 'roubo-mana' ? 0.025 : CALC_PCT.dom[op]?.[0] || 0) / 100;
      return pctDe('enc', op, n) / 100;
    }
    // encantos: a calculadora estima a curva; com a Ficha, acerta a escala pelo valor exato dos pontos que você tem
    function fatorEncanto(op) {
      const p = estadoJogo?.personagem, a = +p?.encantos?.pontos?.[op] || 0, d = CALC_PCT.enc[op];
      const parte = parteFicha(linhaFicha(p, 'encanto-' + op), 'encantos');
      if (!a || !parte || !d) return 1;
      let s = 0; for (let k = 0; k < a; k++) s += d[0] * Math.pow(0.97, k);
      return s ? (parte * 100) / s : 1;
    }
    // teto da Ficha: quantos pontos ainda valem antes de a soma (itens, gemas e o resto) passar do teto
    function maxPeloTeto(tipo, op, p, cl) {
      const ids = idsFicha(tipo, op); if (ids.length !== 1) return null;
      const L = linhaFicha(p, ids[0]); if (!L || L.teto == null) return null;
      const sobra = L.teto - (brutoFicha(L) - parteFicha(L, SISTEMA_FICHA[tipo]));
      let n = 0; while (n < 300 && contribFicha(tipo, op, n + 1, ids[0], cl) <= sobra + 1e-9) n++;
      return n >= 300 ? null : n;
    }
    // linhas da Ficha que a aba mexe: agora × com a sugestão/simulação, com o teto
    function linhasDaFicha(tipo, P, p, cl, pular) {
      const L = [], vistos = new Set(), v = (n, pct) => pct ? fmtNum(Math.round(n * 1000) / 10) + '%' : (Math.abs(n) >= 100 ? fmt(Math.round(n)) : fmtNum(Math.round(n * 100) / 100));
      for (const [op] of OPCOES_ANCIAO[tipo]) {
        const na = +P.atual[op] || 0, nb = +P.sug[op] || 0;
        if (!na && !nb) continue;
        for (const id of idsFicha(tipo, op)) {
          if (vistos.has(id) || pular?.has(id)) continue;
          const F = linhaFicha(p, id);
          if (tipo === 'tal' && F?.teto == null) continue; // nos talentos, só as linhas com teto (o resto já está acima)
          vistos.add(id);
          const pct = F ? F.unidade === 'porcento' : tipo !== 'tal';
          const minha = F ? parteFicha(F, SISTEMA_FICHA[tipo]) : contribFicha(tipo, op, na, id, cl);
          const bruto = F ? brutoFicha(F) : minha, novo = bruto - minha + contribFicha(tipo, op, nb, id, cl), teto = F?.teto;
          const x = teto != null ? Math.min(teto, bruto) : bruto, y = teto != null ? Math.min(teto, novo) : novo;
          const de = F ? [...new Set(F.partes.map((q) => FONTES_FICHA[q.fonte] || q.fonte))].join(', ') : '';
          const nota = [de && `de ${de}`, teto != null && `teto ${v(teto, pct)}`, teto != null && novo > teto + 1e-9 && `passa do teto: ${v(novo - teto, pct)} não vale`].filter(Boolean).join(' · ');
          L.push({ nome: NOMES_FICHA[id] || id, x: pct ? x * 100 : x, y: pct ? y * 100 : y, un: pct ? '%' : '', nota, menos: false });
        }
      }
      return L;
    }
    let calcSimOn = false, calcSim = { tal: null, dom: null, enc: null }, calcGanhoAberto = false;
    let calcSel = null, calcAba = 'tal', calcRodando = false;
    function calcSelecao(p) {
      if (!calcSel) calcSel = { obj: CONFIG.calcObjetivo || 'caca', classe: CALC_CLASSES[p?.classe] ? p.classe : 'mago', faixa: faixaDoNivel(+p?.nivel || 1), heroi: true };
      if (calcSel.heroi && p) { if (CALC_CLASSES[p.classe]) calcSel.classe = p.classe; calcSel.faixa = faixaDoNivel(+p.nivel || 1); }
      return calcSel;
    }
    // o plano: pontos de cada sistema (os do herói) distribuídos pelos pesos
    function calcPlano(p, s, info, usarSim = true) {
      const sin = calcSinais(p, s);
      const ap = p?.aperfeicoamentos || {}, dm = p?.dominio || {}, en = p?.encantos || {};
      const soma = (o) => Object.values(o || {}).reduce((a, v) => a + (+v || 0), 0);
      const atual = { tal: { ...(ap.graus || {}) }, dom: { ...(dm.pontos || {}) }, enc: { ...(en.pontos || {}) } };
      const livres = { tal: +ap.pontosLivres || 0, dom: +dm.livres || 0, enc: +en.livres || 0 };
      const plano = {};
      for (const tipo of ['tal', 'dom', 'enc']) {
        const total = soma(atual[tipo]) + livres[tipo];
        const limites = {}; for (const [op, , , lim0] of OPCOES_ANCIAO[tipo]) { const l = info?.[tipo]?.[op]?.limite || lim0; if (l) limites[op] = l; }
        for (const [op] of OPCOES_ANCIAO[tipo]) { const m = maxPeloTeto(tipo, op, p, s.classe); if (m != null && (limites[op] == null || m < limites[op])) limites[op] = m; } // 🧱 teto da Ficha do herói
        const pesos = calcPesos(tipo, s, sin);
        const sugCalc = tipo === 'enc' && s.obj === 'arena' ? { ...atual.enc } : calcDistribuir(tipo, total, pesos, limites);
        const simula = !!(usarSim && calcSimOn && calcSim[tipo] && !(tipo === 'enc' && s.obj === 'arena'));
        const sug = simula ? Object.fromEntries(Object.entries(calcSim[tipo]).filter(([, n]) => n > 0)) : sugCalc;
        const tirar = {}, por = {};
        for (const op of CALC_TODOS(tipo)) { const d = (sug[op] || 0) - (+atual[tipo][op] || 0); if (d < 0) tirar[op] = -d; if (d > 0) por[op] = d; }
        plano[tipo] = { total, livres: livres[tipo], atual: atual[tipo], sug, pesos, limites, tirar, por, nTirar: soma(tirar), nPor: soma(por), simula, soma: soma(sug), dados: sin?.aj?.[tipo] || {} };
      }
      plano.sin = sin;
      return plano;
    }
    function htmlCalculadora(p) {
      const O = location.origin, info = infoAnciao || { tal: {}, dom: {}, enc: {} }, s = calcSelecao(p), plano = calcPlano(p, s, info), P = plano[calcAba];
      const opt = (obj, v) => Object.entries(obj).map(([k, n]) => `<option value="${k}"${k === v ? ' selected' : ''}>${esc(n)}</option>`).join('');
      let h = `<button type="button" class="botao botao--secundario botao--pequeno ja-voltar" data-ja="voltar">‹ Voltar</button>`;
      h += `<div class="oficina texto-contornado jc-calc">`
        + `<div class="jc-sel"><label>Objetivo<select data-calc="obj">${opt(CALC_OBJ, s.obj)}</select></label>`
        + `<label>Classe<select data-calc="classe">${opt(CALC_CLASSES, s.classe)}</select></label>`
        + `<label>Faixa<select data-calc="faixa">${opt(Object.fromEntries(CALC_FAIXAS.map((f) => [f[0], f[1]])), s.faixa)}</select></label></div>`
        + `<div class="ja-nota">${s.heroi && p ? `Do seu herói: ${esc(CALC_CLASSES[p.classe] || p.classe || '?')}, nível ${fmt(+p.nivel || 0)}. ` : '<button type="button" class="bc-link" data-calc-heroi>↺ usar o meu herói</button> '}Os pesos começam pelas trilhas do próprio Ancião (medidas pelo jogo); mude o peso de qualquer linha (0 = não põe ponto). A faixa de nível ajusta o que recupera sozinho (mais no começo, menos do 130 em diante).</div>`;
      h += `<div class="categorias" role="tablist" style="grid-template-columns:repeat(3,1fr)">${['tal', 'dom', 'enc'].map((k) => `<button type="button" role="tab" aria-selected="${k === calcAba}" class="categorias__item texto-contornado" data-calc-aba="${k}"><img class="categorias__icone" alt="" src="${O}${ABAS_ANCIAO[k].img}"><span class="categorias__nome">${ABAS_ANCIAO[k].nome}${plano[k].nTirar + plano[k].nPor ? ' •' : ' ✓'}</span></button>`).join('')}</div>`;
      const A = ABAS_ANCIAO[calcAba];
      h += `<div class="oficina__topo oficina__topo--linha"><span class="oficina__rotulo">Pontos: <span class="texto-ouro">${fmt(P.total)}</span>${P.livres ? ` · ${fmt(P.livres)} livre${P.livres > 1 ? 's' : ''}` : ''}</span><span class="oficina__rotulo texto-apagado">${P.simula && P.total !== P.soma ? `${P.total > P.soma ? 'sobram' : 'passou'} ${fmt(Math.abs(P.total - P.soma))} · ` : ''}${P.nTirar + P.nPor ? `muda ${fmt(Math.max(P.nTirar, P.nPor))}` : P.simula ? 'igual ao que você tem' : 'igual à sugestão ✓'}</span></div>`;
      if (calcAba === 'enc') h += `<div class="ja-nota">${s.obj === 'arena' ? '⚔️ Os encantos valem só contra a área e o chefe escolhidos no Ancião — na Arena não contam, então a calculadora não mexe neles.' : 'Os encantos valem só contra a área e o chefe escolhidos no Ancião, e cada ponto no mesmo encanto rende um pouco menos (o efeito é estimado).'}</div>`;
      if (calcAba === 'dom' && !P.total) h += `<div class="ja-nota">Você ainda não tem pontos de Domínio: eles vêm das 5 primeiras masmorras, até o nível 90.</div>`;
      h += htmlDadosCaca(plano.sin, s);
      h += `<div class="jc-tab"><div class="jc-l jc-h"><span></span><span>Opção</span><span title="0 = não põe ponto">Peso</span><span>Atual</span><span>${P.simula ? 'Simulado' : 'Sugerido'}</span></div>`;
      for (const [op, nome] of OPCOES_ANCIAO[calcAba]) {
        const a = +P.atual[op] || 0, sg = P.sug[op] || 0, lim = P.limites[op], d = sg - a;
        h += `<div class="jc-l${d ? ' jc-muda' : ''}"><img alt="" src="${O}/assets/${A.pasta}/${op}.webp"><span class="jc-n">${esc(info[calcAba]?.[op]?.nome || nome)}<small>${esc(calcEfeito(calcAba, op, sg, s.classe)) || '—'}</small></span>`
          + `<input type="number" min="0" max="9" step="1"${P.dados[op] ? ` class="jc-pd" title="📊 peso ${P.dados[op] > 0 ? 'aumentado' : 'diminuído'} pelos dados da caça"` : ''} data-calc-peso="${op}" value="${P.pesos[op] || 0}"${calcAba === 'enc' && s.obj === 'arena' ? ' disabled' : ''}>`
          + `<span>${a}${lim ? `<small>/${lim}</small>` : ''}</span>${P.simula ? `<span class="jc-sim"><button type="button" data-calc-sim="${op}" data-d="-1"${sg <= 0 ? ' disabled' : ''}>−</button><b class="${d > 0 ? 'jc-mais' : d < 0 ? 'jc-menos' : ''}">${sg}</b><button type="button" data-calc-sim="${op}" data-d="1"${P.soma >= P.total || (lim != null && sg >= lim) ? ' disabled' : ''}>+</button></span>` : `<span class="${d > 0 ? 'jc-mais' : d < 0 ? 'jc-menos' : ''}">${sg}${d ? ` <small>(${d > 0 ? '+' : '−'}${Math.abs(d)})</small>` : ''}</span>`}</div>`;
      }
      h += `</div>`;
      h += htmlGanho(calcAba, P, p, s, plano.sin?.M || (s.heroi ? medidasCaca(estadoJogo, p) : null));
      const livresTot = ['tal', 'dom', 'enc'].reduce((a, k) => a + plano[k].livres, 0);
      const pontosPor = ['tal', 'dom', 'enc'].reduce((a, k) => a + Math.min(plano[k].livres, plano[k].nPor), 0);
      const P2 = plano[calcAba];
      h += `<div class="bancada__botoes jc-acoes">`
        + `<button type="button" class="botao botao--secundario" data-calc-acao="pesos" title="Volta os pesos desta combinação para os da trilha">↺ Pesos</button>`
        + `<button type="button" class="botao botao--secundario" data-calc-acao="simular" title="Escolha à mão quantos pontos vão em cada opção (com − e +) e veja o efeito antes de aplicar">${calcSimOn ? '✏️ Parar' : '✏️ Simular'}</button>`
        + (calcSimOn ? `<button type="button" class="botao botao--secundario" data-calc-acao="sugestao" title="Começa a simulação desta aba pela sugestão da calculadora">↺ Sugestão</button>` : '')
        + `<button type="button" class="botao" data-calc-acao="livres"${!pontosPor || calcRodando || !p ? ' disabled' : ''} title="Põe os pontos livres onde a sugestão pede mais (não tira nada, não custa ouro)">${calcRodando ? '⏳' : pontosPor ? `Pôr ${fmt(pontosPor)} livre${pontosPor === 1 ? '' : 's'}` : 'Sem pontos livres'}</button>`
        + `<button type="button" class="botao bancada__acao" data-calc-acao="refazer"${(P2.simula && P2.soma !== P2.total) || !(P2.nTirar + P2.nPor) || calcRodando || !p || (calcAba === 'enc' && s.obj === 'arena') ? ' disabled' : ''} title="Tira e põe pontos até ficar igual à sugestão (tirar pode custar ouro; pede confirmação)">${calcRodando ? '⏳' : `Refazer ${A.nome}`}</button></div>`;
      if (!livresTot && !(P2.nTirar + P2.nPor)) h += `<div class="ja-nota">Os seus ${A.nome.toLowerCase()} já estão como a sugestão para este objetivo.</div>`;
      h += `</div>`;
      return h;
    }
    async function calcPost(caminho, corpo) {
      const id = idPersonagem();
      const r = await fetch(`/api/v1/personagens/${encodeURIComponent(id)}/${caminho}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify(corpo) });
      const j = await r.json().catch(() => null);
      if (!r.ok) throw new Error(j?.error?.message || `o jogo recusou (${r.status})`);
      return j;
    }
    // aplica: 'livres' só põe pontos livres (de graça); 'refazer' tira o que sobra e põe o que falta no sistema aberto
    async function calcAplicar(modo) {
      if (calcRodando) return;
      const p = (await lerEstadoDoJogo(0).catch(() => null))?.personagem;
      if (!p || !idPersonagem()) { msgAnciao = '❌ não deu para ler o herói'; return renderJanelaAnciao(Infinity); }
      const s = calcSelecao(p), plano = calcPlano(p, s, infoAnciao);
      const tipos = modo === 'livres' ? ['tal', 'dom', 'enc'] : [calcAba];
      if (modo === 'refazer') {
        const P = plano[calcAba], A = ABAS_ANCIAO[calcAba], nome = (op) => OPCOES_ANCIAO[calcAba].find((o) => o[0] === op)?.[1] || op;
        const gratis = calcAba === 'tal' ? !p.aperfeicoamentos?.tirouGratis : calcAba === 'dom' ? !p.dominio?.tirouGratis : !!p.encantos?.refazerGratis;
        const lista = (o, sinal) => Object.entries(o).map(([op, n]) => `  ${sinal}${n} ${nome(op)}`).join('\n');
        if (!confirm(`Refazer ${A.nome} para ${calcSimOn ? 'a sua simulação' : '«' + CALC_OBJ[s.obj].replace(/^\S+\s/, '') + '»'}?\n\n${P.nTirar ? `Tirar:\n${lista(P.tirar, '−')}\n\n` : ''}${P.nPor ? `Pôr:\n${lista(P.por, '+')}\n\n` : ''}${P.nTirar ? (calcAba === 'enc' ? (gratis ? 'O jogo deixa refazer os encantos de graça desta vez.' : 'Refazer os encantos pode custar — o jogo desconta o que cobrar.') : `${gratis ? 'O primeiro ponto tirado é de graça; os outros custam' : 'Cada ponto tirado custa'} ouro (o jogo desconta do seu ouro; o valor sobe com o nível).`) : 'Só põe pontos livres, sem custo.'}`)) return;
      }
      calcRodando = true; let feitos = 0, erro = '';
      msgAnciao = '⏳ aplicando os pontos…'; renderJanelaAnciao(Infinity);
      try {
        for (const tipo of tipos) {
          const P = plano[tipo];
          if (tipo === 'enc') {
            if (s.obj === 'arena') continue;
            const pontos = { ...P.atual };
            if (modo === 'refazer') { for (const op in pontos) if (!P.sug[op]) delete pontos[op]; Object.assign(pontos, P.sug); }
            else { let livres = P.livres; for (const [op, n] of Object.entries(P.por).sort((a, b) => b[1] - a[1])) { const k = Math.min(n, livres); if (k > 0) { pontos[op] = (+pontos[op] || 0) + k; livres -= k; } } }
            const antes = JSON.stringify(P.atual), depois = JSON.stringify(pontos);
            if (antes !== depois) { await calcPost('encantos', { pontos, area: p.encantos?.area ?? null, chefe: p.encantos?.chefe ?? null }); feitos++; }
            continue;
          }
          const [rotaPor, rotaTirar, campo] = tipo === 'tal' ? ['talentos/comprar', 'talentos/tirar', 'talento'] : ['dominio/por', 'dominio/tirar', 'opcao'];
          if (modo === 'refazer') for (const [op, n] of Object.entries(P.tirar)) for (let k = 0; k < n; k++) { await calcPost(rotaTirar, { [campo]: op }); feitos++; await sleep(150); }
          let livres = modo === 'refazer' ? Infinity : P.livres;
          for (const [op, n] of Object.entries(P.por).sort((a, b) => b[1] - a[1])) for (let k = 0; k < n && livres > 0; k++, livres--) { await calcPost(rotaPor, { [campo]: op }); feitos++; await sleep(150); }
        }
      } catch (e) { erro = e.message; }
      calcRodando = false; estadoJogo = null; calcFicha = null;
      msgAnciao = erro ? `❌ parou depois de ${feitos} mudança${feitos === 1 ? '' : 's'}: ${erro}` : feitos ? `✅ pronto: ${feitos} mudança${feitos === 1 ? '' : 's'} aplicada${feitos === 1 ? '' : 's'}` : 'nada para mudar';
      status('🧮 calculadora: ' + msgAnciao.slice(2));
      await renderJanelaAnciao(0);
    }
    function calcEventos(raiz) {
      raiz.addEventListener('change', (e) => {
        const el = e.target;
        if (el.dataset.calc) { const s = calcSel; s[el.dataset.calc] = el.value; if (el.dataset.calc !== 'obj') s.heroi = false; else { CONFIG.calcObjetivo = el.value; guardarCfg('calcObjetivo'); } return renderJanelaAnciao(Infinity); }
        if (el.dataset.calcPeso) {
          const s = calcSel, k = calcChave(s), v = Math.max(0, Math.min(9, +el.value || 0));
          const base = calcPesos(calcAba, { ...s, semVoce: true }, calcSinais(estadoJogo?.personagem, s))[el.dataset.calcPeso];
          CONFIG.calcPesos = { ...(CONFIG.calcPesos || {}) }; const c = (CONFIG.calcPesos[k] = { ...(CONFIG.calcPesos[k] || {}) }); c[calcAba] = { ...(c[calcAba] || {}) };
          if (v === base) delete c[calcAba][el.dataset.calcPeso]; else c[calcAba][el.dataset.calcPeso] = v;
          guardarCfg('calcPesos'); return renderJanelaAnciao(Infinity);
        }
      });
      raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-calc-aba],[data-calc-acao],[data-calc-heroi],[data-calc-sim]'); if (!b || b.disabled) return;
        e.stopPropagation();
        if (b.dataset.calcAba) { calcAba = b.dataset.calcAba; return renderJanelaAnciao(Infinity); }
        if (b.hasAttribute('data-calc-heroi')) { calcSel.heroi = true; return renderJanelaAnciao(Infinity); }
        if (b.dataset.calcSim) { const o = (calcSim[calcAba] = { ...(calcSim[calcAba] || {}) }); o[b.dataset.calcSim] = Math.max(0, (o[b.dataset.calcSim] || 0) + (+b.dataset.d || 0)); return renderJanelaAnciao(Infinity); }
        const a = b.dataset.calcAcao;
        if (a === 'simular' || a === 'sugestao') {
          const pl = calcPlano(estadoJogo?.personagem, calcSel, infoAnciao, false);
          if (a === 'simular') { calcSimOn = !calcSimOn; if (calcSimOn) for (const t of ['tal', 'dom', 'enc']) calcSim[t] = { ...pl[t].sug }; }
          else calcSim[calcAba] = { ...pl[calcAba].sug };
          return renderJanelaAnciao(Infinity);
        }
        if (a === 'caca-on' || a === 'caca-off') { CONFIG.calcUsarCaca = a === 'caca-on'; guardarCfg('calcUsarCaca'); return renderJanelaAnciao(Infinity); }
        if (a === 'pesos') { const k = calcChave(calcSel); if (CONFIG.calcPesos?.[k]) { CONFIG.calcPesos = { ...CONFIG.calcPesos }; const c = { ...CONFIG.calcPesos[k] }; delete c[calcAba]; CONFIG.calcPesos[k] = c; guardarCfg('calcPesos'); } return renderJanelaAnciao(Infinity); }
        if (a === 'livres' || a === 'refazer') calcAplicar(a);
      }, true);
    }
    const atalhoAnciao = fazAtalho('bot-calibia-anciao', 'Ancião: magias, talentos, domínio e encantos (arraste para mudar de lugar)', 'posAnciao', [() => innerWidth - 80, () => innerHeight - 670], () => abrirJanelaAnciao());
    atalhoAnciao.innerHTML = `<img src="${IMG_ANCIAO}" alt="" style="position:absolute;inset:5px 6px 14px;width:calc(100% - 12px);height:calc(100% - 19px);object-fit:contain;image-rendering:pixelated">`
      + `<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Ancião</span>`;
    // ---------- 👘 janela do Guarda-roupa (Ferreiro) ----------
    // As mesmas consultas e ações da tela do jogo (/api/v1/guarda-roupa/{id}…): peças da mochila que viram aparência,
    // coleções em andamento (da conta), aparências para decidir e guardadas, e vestir. Tudo que gasta peça ou não tem
    // volta pede confirmação dentro da janela. Quantas cópias uma coleção pede vem da mesma conta do jogo (montarContaDoJogo).
    const IMG_GUARDA = location.origin + '/assets/itens/manto-aureo.webp';
    const NOMES_LUGAR = { arma: 'Arma', 'mao-secundaria': 'Mão secundária', cabeca: 'Cabeça', armadura: 'Armadura', pernas: 'Pernas', pes: 'Pés' };
    const CLASSES_PLURAL = { guerreiro: 'guerreiros', arqueiro: 'arqueiros', mago: 'magos' };
    const NOME_CLASSE = { guerreiro: 'Guerreiro', arqueiro: 'Arqueiro', mago: 'Mago' };
    const ABAS_GUARDA = [['mochila', 'Da mochila'], ['andamento', 'Em andamento'], ['decidir', 'Para decidir'], ['guardadas', 'Guardadas'], ['visual', 'Só na minha tela']];
    let janelaGuarda = null, abaGuarda = 'mochila', dadosGuarda = null, msgGuarda = '', mesaGuarda = null, mexendoGuarda = false, timerGuarda = 0;
    const defJogo = (id) => fichaJogo?.R?.[id];
    const pecaViraAparencia = (b) => { const d = defJogo(b); return !!(d && d.slot && !d.base && !d.lendario && !d.exclusivo && !d.raroDoBau && !d.enfeite && d.tipo !== 'anel' && d.tipo !== 'amuleto' && defJogo('ap-' + b)); };
    const ehAparencia = (id) => { const d = defJogo(id); return d?.tipo === 'aparencia' && !!d.aparencia; };
    const aparenciaDaClasse = (id, cl) => { const d = defJogo(id); return ehAparencia(id) && (!d.classes || d.classes.includes(cl)); };
    const classesDaAparencia = (id) => { const c = defJogo(id)?.classes; return !c || c.length > 1 ? 'Todas as classes' : NOME_CLASSE[c[0]] || c[0]; };
    const nomeGuarda = (id) => defJogo(id)?.nome || nomesJogo?.[id] || id;
    function copiasDaColecao(peca) {
      const c = dadosGuarda?.gr?.colecoes?.find((x) => x.peca === peca);
      if (c?.pede) return c.pede;
      try { return dadosGuarda?.cp ? dadosGuarda.cp(defJogo(peca)?.nivel ?? 1) : null; } catch { return null; }
    }
    function pecasQueViramAparencia(p) { // as peças iguais da mochila, juntas pela peça de base (como o Converter do jogo)
      const m = new Map(), mexida = new Set();
      for (const [k, q] of Object.entries(p?.bolsa || {})) {
        const d = defJogo(k);
        if (!(q > 0) || !d || d.lendario) continue;
        const b = d.base ?? k;
        if (!pecaViraAparencia(b)) continue;
        m.set(b, (m.get(b) || 0) + q);
        if ((d.melhoria || 0) > 0 || (d.grau || 0) > 0) mexida.add(b);
      }
      return [...m].map(([peca, tem]) => ({ peca, tem, mexida: mexida.has(peca) })).sort((a, b) => (defJogo(b.peca).nivel || 0) - (defJogo(a.peca).nivel || 0) || a.peca.localeCompare(b.peca));
    }
    const HTML_JANELA_GUARDA = `
      <style>
        .jg{--px:calc(100cqw / 768);font-family:"Jersey 15",system-ui,sans-serif;color:#f4efe6;background:#1b130d;min-height:100%;box-sizing:border-box}
        .jg .tela__conteudo{height:auto;min-height:0;overflow:visible}.jg .painel--conteudo{overflow:visible;max-height:none;padding:calc(14 * var(--px)) calc(16 * var(--px)) calc(18 * var(--px))}
        .jg .titulo-tela{cursor:move;user-select:none}
        .jg .jg-x{background:none;border:0;color:#f4efe6;font:inherit;font-size:calc(40 * var(--px));line-height:1;cursor:pointer;padding:0 calc(10 * var(--px));text-shadow:0 2px 0 #000}.jg .jg-x:hover{color:#ffd36b}
        .jg .titulo-tela__ouro{display:flex;align-items:center;gap:calc(6 * var(--px))}
        .jg .npc-faixa__balao{cursor:default;text-align:left}.jg .npc-faixa__fala{min-height:2.4em}
        .jg .jg-abas{display:flex;flex-wrap:wrap;gap:calc(6 * var(--px));margin-bottom:calc(10 * var(--px))}
        .jg .jg-aba{flex:1 1 40%;cursor:pointer;font:inherit;font-size:calc(26 * var(--px));color:#f4efe6;background:#2a2118;border:2px solid #5a4526;border-radius:calc(10 * var(--px));padding:calc(6 * var(--px)) calc(8 * var(--px))}
        .jg .jg-aba[aria-selected=true]{background:#5a4526;border-color:#ffd36b;color:#ffd36b}
        .jg .jg-l{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:calc(10 * var(--px));padding:calc(8 * var(--px));border-radius:calc(10 * var(--px));background:#0004;margin-bottom:calc(6 * var(--px))}
        .jg .jg-l.jg-uso{outline:2px solid #6fbf5a}
        .jg .jg-img{width:calc(64 * var(--px));height:calc(64 * var(--px));display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;background:#2a2118;border:2px solid #5a4526;border-radius:calc(8 * var(--px));position:relative}
        .jg .jg-img img{max-width:88%;max-height:88%;object-fit:contain;image-rendering:pixelated}
        .jg [data-jg-vis] .jg-l{padding:calc(6 * var(--px)) calc(8 * var(--px));gap:calc(10 * var(--px))}
        .jg [data-jg-vis] .jg-img{width:calc(84 * var(--px));height:calc(84 * var(--px))}
        .jg [data-jg-vis] .jg-img img{width:92%;height:92%;max-width:none;max-height:none;object-fit:contain}
        .jg [data-jg-vis] .jg-bt{display:grid;grid-auto-rows:1fr;gap:calc(4 * var(--px));min-width:calc(118 * var(--px))}
        .jg [data-jg-vis] .jg-bt .botao{font-size:calc(20 * var(--px));line-height:1.15;min-height:0;height:auto;padding:calc(5 * var(--px)) calc(10 * var(--px));width:100%;box-sizing:border-box}
        .jg .jg-img b{position:absolute;right:2px;bottom:0;font-size:calc(22 * var(--px));text-shadow:0 1px 2px #000,0 0 3px #000}
        .jg .jg-t{display:grid;gap:calc(3 * var(--px));min-width:0;font-size:calc(26 * var(--px))}
        .jg .jg-t small{font-size:calc(22 * var(--px));opacity:.75}
        .jg .jg-t .barra-progresso{height:calc(24 * var(--px))}
        .jg .jg-bt{display:flex;flex-direction:column;gap:calc(4 * var(--px))}
        .jg .jg-bt .botao{font-size:calc(22 * var(--px));padding:calc(6 * var(--px)) calc(12 * var(--px));white-space:nowrap}
        .jg .jg-auto{display:flex;align-items:center;gap:calc(4 * var(--px));font-size:calc(20 * var(--px));cursor:pointer;white-space:nowrap}
        .jg .jv-pick{border:2px solid #ffd36b;border-radius:calc(10 * var(--px));padding:calc(8 * var(--px));margin-bottom:calc(10 * var(--px));background:#0005}
        .jg .jv-topo{display:flex;justify-content:space-between;align-items:center;gap:calc(8 * var(--px));font-size:calc(26 * var(--px));margin-bottom:calc(6 * var(--px))}
        .jg .jv-pick input[type=search],.jg .jv-senha input{width:100%;box-sizing:border-box;font:inherit;font-size:calc(24 * var(--px));color:#f4efe6;background:#2a2118;border:2px solid #5a4526;border-radius:calc(8 * var(--px));padding:calc(4 * var(--px)) calc(8 * var(--px));margin:calc(6 * var(--px)) 0}
        .jg .jv-ficha .fc{display:flex;gap:6px}.jg .jv-ficha .fc .ld{flex:1;min-width:0;background:#1a140e;border:1px solid #8a6a2f66;border-radius:8px;padding:6px 7px;font-size:calc(22 * var(--px))}.jg .jv-ficha .fc .ld.este{border-color:#ffb347aa}.jg .jv-ficha .fc .rt{font-size:calc(20 * var(--px));opacity:.65;margin:2px 0 3px}.jg .jv-ficha .fc .ld.este>.rt:first-child{color:#ffb347;opacity:1}.jg .jv-ficha .fc .ti{display:flex;align-items:center;gap:6px;font-weight:700;color:#ffd36b;margin-bottom:4px}.jg .jv-ficha .fc .ti img{width:28px;height:28px;object-fit:contain;image-rendering:pixelated;background:#2a2118;border-radius:5px;flex:none}.jg .jv-ficha .fc table{width:100%;border-collapse:collapse}.jg .jv-ficha .fc td{padding:1px 2px;vertical-align:top}.jg .jv-ficha .fc td:nth-child(2){text-align:right;font-weight:700;white-space:nowrap}.jg .jv-ficha .fc td:nth-child(3){text-align:right;white-space:nowrap;width:1%}.jg .jv-ficha .fc tr.perde{opacity:.55}.jg .jv-ficha .fc small{opacity:.6;font-size:calc(20 * var(--px))}.jg .jv-ficha .fc .mais{color:#7dff9a;font-weight:700}.jg .jv-ficha .fc .menos{color:#ff8a8a;font-weight:700}.jg .jv-ficha .fc .ok{color:#7dff9a}.jg .jv-ficha .fc .no{color:#ff8a8a}.jg .jv-ficha .fc .tx2{opacity:.8;margin-top:2px}.jg .jv-ficha .fc .tx2.av{color:#ffcf7a}.jg .jv-ficha .fc .pd{margin-top:3px}.jg .jv-ficha .fc .pd b{color:#ffb347}.jg .jv-ficha .fc .pd small{display:block}.jg .jv-ficha .fc .sl{display:flex;flex-wrap:wrap;gap:3px;margin:3px 0}.jg .jv-ficha .fc .sl span{font-size:calc(20 * var(--px));background:#3a2c1a;border-radius:4px;padding:0 4px}.jg .jv-ficha{grid-column:1/-1;font-size:calc(22 * var(--px));line-height:1.35}.jg .jv-ficha .tp{display:flex;align-items:center;gap:calc(10 * var(--px));margin-bottom:calc(8 * var(--px))}.jg .jv-ficha .tp img{width:calc(80 * var(--px));height:calc(80 * var(--px));object-fit:contain;image-rendering:pixelated;background:radial-gradient(#4a3a26,#1a140e);border-radius:calc(10 * var(--px));flex:none}.jg .jv-ficha .tp b{display:block;color:#ffd36b;font-size:calc(26 * var(--px))}.jg .jv-ficha .tp small{opacity:.75}.jg .jv-ficha .vd{display:inline-block;margin:calc(4 * var(--px)) 0;font-weight:700}.jg .jv-ficha .vd.me{color:#7dff9a}.jg .jv-ficha .vd.pi,.jg .jv-ficha .vd.cl{color:#ff8a8a}.jg .jv-ficha .vd.ig{color:#ffd36b}.jg .jv-ficha .bts{display:flex;gap:calc(8 * var(--px));margin-top:calc(10 * var(--px))}.jg .jv-ficha .bts .botao{flex:1}.jg .jv-it .lj{position:absolute;top:calc(4 * var(--px));right:calc(4 * var(--px));font-size:calc(18 * var(--px));line-height:1;background:#0008;border-radius:calc(5 * var(--px));padding:calc(2 * var(--px))}.jg .jv-it{position:relative}.jg .jv-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(120 * var(--px)),1fr));gap:calc(6 * var(--px));max-height:calc(640 * var(--px));overflow:auto;overscroll-behavior:contain}
        .jg .jv-it{display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;font:inherit;font-size:calc(19 * var(--px));color:#f4efe6;background:#2a2118;border:2px solid #5a4526;border-radius:calc(8 * var(--px));padding:calc(4 * var(--px));min-width:0}
        .jg .jv-it:hover{border-color:#ffd36b}.jg .jv-it img{width:100%;height:calc(84 * var(--px));object-fit:contain;image-rendering:pixelated}
        .jg .jv-it span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .jg .jv-mais{grid-column:1/-1;font-size:calc(20 * var(--px));opacity:.75;text-align:center;padding:calc(4 * var(--px))}
        .jg [data-jg-skins] .js{background:transparent;padding:0;min-height:0}.jg details.jg-sec{border:1px solid #8a6a2f88;border-radius:calc(10 * var(--px));padding:0 calc(10 * var(--px));margin-top:calc(12 * var(--px));background:#0003}.jg details.jg-sec>summary{cursor:pointer;list-style:none;margin:0;padding:calc(10 * var(--px)) 0}.jg details.jg-sec>summary::-webkit-details-marker{display:none}.jg details.jg-sec>summary::before{content:'▸ '}.jg details.jg-sec[open]>summary::before{content:'▾ '}.jg details.jg-sec[open]{padding-bottom:calc(10 * var(--px))}.jg [data-jg-skins] .js > h3{display:none}
        .jg .jg-auto input{width:calc(22 * var(--px));height:calc(22 * var(--px));margin:0;accent-color:#ffd36b}
        .jg .jg-vazio{opacity:.7;text-align:center;padding:calc(20 * var(--px)) 0;font-size:calc(24 * var(--px))}
        .jg .jg-sub{font-size:calc(26 * var(--px));color:#ffd36b;margin:calc(12 * var(--px)) 0 calc(6 * var(--px))}
        .jg .jg-nota{font-size:calc(22 * var(--px));opacity:.7;margin-top:calc(8 * var(--px))}
        .jg .jg-mesa{position:sticky;bottom:0;z-index:2;margin-top:calc(8 * var(--px));background:#2a2118;border:2px solid #ffd36b;border-radius:calc(10 * var(--px));padding:calc(10 * var(--px));font-size:calc(24 * var(--px))}
        .jg .jg-mesa p{margin:0 0 calc(8 * var(--px))}
        .jg .jg-qtd{display:flex;align-items:center;gap:calc(8 * var(--px));margin-bottom:calc(8 * var(--px))}
        .jg .jg-qtd b{min-width:3em;text-align:center;font-size:calc(30 * var(--px))}
        .jg .jg-qtd .botao{padding:calc(4 * var(--px)) calc(14 * var(--px))}
        .jg .jg-mesa .bancada__botoes{display:flex;gap:calc(8 * var(--px))}.jg .jg-mesa .bancada__botoes .botao{flex:1}
      </style>
      <div class="jg"><main class="tela__conteudo tela__conteudo--paineis">
        <header class="painel titulo-tela titulo-tela--ouro" data-jg-arrastar><button type="button" class="jg-x" data-jg="fechar" title="Fechar">✕</button><h1 class="titulo-tela__texto texto-contornado">Guarda-roupa</h1><span class="titulo-tela__ouro texto-ouro texto-contornado" title="Seu ouro"><span data-jg="ouro">—</span><img alt="" src="${location.origin}/assets/ui/ouro.png?v=2"><button type="button" class="jg-x" data-jg="ler" title="Ler de novo">↻</button></span></header>
        <div class="npc-faixa"><img class="npc-faixa__retrato" alt="Guarda-roupa" src="${IMG_GUARDA}" style="image-rendering:pixelated;object-fit:contain"><div class="npc-faixa__balao texto-contornado"><span class="npc-faixa__nome">Bot Calibia</span><span class="npc-faixa__fala" data-jg="fala">lendo…</span><span class="npc-faixa__ver-mais" data-jg="lido"></span></div></div>
        <section class="painel painel--conteudo" data-jg="slot"></section>
      </main></div>`;
    async function abrirJanelaGuarda() {
      if (janelaGuarda) { fecharJanelaGuarda(); return; } // o ícone abre e fecha
      msgGuarda = ''; mesaGuarda = null;
      const id = 'bot-calibia-janela-guarda', p = stats.posJanelas?.[id];
      document.getElementById(id)?.remove();
      const raiz = document.createElement('div');
      raiz.id = id;
      raiz.style.cssText = `position:fixed;z-index:2147483647;width:${p?.w || 380}px;max-height:88vh;overflow:auto;overscroll-behavior:contain;resize:horizontal;min-width:280px;container-type:inline-size;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;left:${p ? Math.max(0, Math.min(p.x, innerWidth - 100)) : Math.max(0, innerWidth - 760)}px;top:${p ? Math.max(0, Math.min(p.y, innerHeight - 40)) : 60}px`;
      raiz.innerHTML = HTML_JANELA_GUARDA;
      document.body.appendChild(raiz); caberNaTela(raiz);
      janelaGuarda = { raiz };
      const guardar = () => { (stats.posJanelas ||= {})[id] = { x: raiz.offsetLeft, y: raiz.offsetTop, w: raiz.offsetWidth }; persistir(); };
      raiz.querySelector('[data-jg-arrastar]').style.touchAction = 'none'; raiz.querySelector('[data-jg-arrastar]').addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        const dx = e.clientX - raiz.offsetLeft, dy = e.clientY - raiz.offsetTop;
        const mover = (ev) => { raiz.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 100)) + 'px'; raiz.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; };
        const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); guardar(); caberNaTela(raiz); };
        addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
      });
      let t = 0, w0 = raiz.offsetWidth;
      if (window.ResizeObserver) new ResizeObserver(() => { if (Math.abs(raiz.offsetWidth - w0) > 2) { w0 = raiz.offsetWidth; clearTimeout(t); t = setTimeout(guardar, 400); } }).observe(raiz);
      raiz.addEventListener('change', (e) => { const cx = e.target.closest('[data-jg-auto]'); if (cx) marcarColecaoAuto(cx.dataset.jgAuto, cx.checked); });
      raiz.addEventListener('input', (e) => { if (e.target.matches?.('[data-jv="busca"]')) { buscaImg = e.target.value; fichaImg = null; renderGradeImg(); } });
      raiz.addEventListener('toggle', (e) => { if (e.target.matches?.('details[data-jg-sec="skins"]')) skinsSecAberta = e.target.open; }, true);
      raiz.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches?.('[data-jv="senha"]')) raiz.querySelector('[data-jv="entrar"]')?.click(); });
      raiz.addEventListener('error', (e) => { if (e.target.closest?.('.jv-it')) e.target.closest('.jv-it').remove(); }, true); // imagem que o jogo não tem: some da grade
      raiz.addEventListener('click', (e) => {
        const jv = e.target.closest('[data-jv],[data-jv-alvo],[data-jv-tirar],[data-jv-virar],[data-jv-cat],[data-jv-img],[data-jv-ficha]');
        if (jv && !jv.matches('input')) return cliqueImagensJogo(jv);
        const b = e.target.closest('[data-jg],[data-jg-aba],[data-jg-mesa]');
        if (!b || b.disabled) return;
        const k = b.dataset.jg;
        if (k === 'fechar') return fecharJanelaGuarda();
        if (k === 'ler') return lerJanelaGuarda(0);
        if (b.dataset.jgAba) { if (abaGuarda === 'visual') soltarSkinsEmbutida(); abaGuarda = b.dataset.jgAba; mesaGuarda = null; msgGuarda = ''; escolhendoImg = null; raiz.scrollTop = 0; return renderJanelaGuarda(); }
        if (b.dataset.jgMesa) { // abre a confirmação: tipo|id|extra
          const [tipo, alvo, extra] = b.dataset.jgMesa.split('|');
          mesaGuarda = { tipo, alvo, extra, qtd: tipo === 'entregar' ? +extra || 1 : 1 };
          msgGuarda = ''; return renderJanelaGuarda();
        }
        if (k === 'menos' || k === 'mais' || k === 'max') {
          const m = mesaGuarda; if (!m) return;
          const lim = +m.extra || 1;
          m.qtd = k === 'max' ? lim : Math.max(1, Math.min(lim, m.qtd + (k === 'mais' ? 1 : -1)));
          return renderJanelaGuarda();
        }
        if (k === 'cancelar') { mesaGuarda = null; return renderJanelaGuarda(); }
        if (k === 'confirmar') return confirmarGuarda();
        if (k === 'vender') return abrirItemNoMercado(b.dataset.item);
      });
      renderJanelaGuarda();
      lerJanelaGuarda(0);
      clearInterval(timerGuarda); timerGuarda = setInterval(() => { if (!mesaGuarda && !mexendoGuarda) lerJanelaGuarda(60000); }, 60000);
    }
    function fecharJanelaGuarda() { clearInterval(timerGuarda); soltarSkinsEmbutida(); escolhendoImg = null; if (!janelaGuarda) return; janelaGuarda.raiz.remove(); janelaGuarda = null; }
    // 🖼️ aba "Só na minha tela": as imagens do jogo (com senha) e, embaixo, as skins, joias e conjuntos (a antiga janela Skins)
    let contGuarda = {};
    let skinsSecAberta = false; // a seção "Skins, joias e conjuntos" do Guarda-roupa
    function renderVisualGuarda(forcar) {
      if (!janelaGuarda) return;
      const R = janelaGuarda.raiz, slot = R.querySelector('[data-jg="slot"]');
      R.querySelector('[data-jg="fala"]').textContent = msgGuarda || 'Só na sua tela: skins e imagens do jogo no herói, no mascote e nas peças.';
      if (!forcar && slot.querySelector('[data-jg-vis]')) return; // já montada: não apaga a busca nem a rolagem
      slot.innerHTML = '<div class="jg-abas" role="tablist">' + ABAS_GUARDA.map(([k, n]) => `<button type="button" role="tab" class="jg-aba texto-contornado" aria-selected="${abaGuarda === k}" data-jg-aba="${k}">${n}${k === 'visual' ? ` (${fmt(nVisuais())})` : contGuarda[k] != null ? ` (${fmt(contGuarda[k])})` : ''}</button>`).join('') + '</div>'
        + '<div data-jg-vis></div><details class="jg-sec" data-jg-sec="skins"' + (skinsSecAberta ? ' open' : '') + '><summary class="jg-sub texto-contornado">Skins, joias e conjuntos</summary><div data-jg-skins></div></details>';
      renderImagensJogo();
      montarSkinsEmbutida(slot.querySelector('[data-jg-skins]'));
    }
    function soltarSkinsEmbutida() { if (janelaSkins?.embutida) janelaSkins = null; }
    async function abrirItemNoMercado(id) {
      if (!janelaMercado) await abrirJanelaMercado();
      itemAbertoMercado = id; abaMercado = 'itens'; renderJanelaMercado();
    }
    async function lerJanelaGuarda(idade = 15000) {
      if (!janelaGuarda) return;
      const id = idPersonagem();
      if (!id) { msgGuarda = 'Não achei o herói. Abra o jogo e tente de novo.'; return renderJanelaGuarda(); }
      try {
        await carregarFichaDoJogo().catch(() => null);
        const [j, gr, cp] = await Promise.all([
          lerEstadoDoJogo(idade),
          fetch(`/api/v1/guarda-roupa/${encodeURIComponent(id)}`, { credentials: 'include' }).then(async (r) => { const x = await r.json().catch(() => null); if (!r.ok) throw new Error(x?.error?.message || x?.message || `o jogo recusou (${r.status})`); return x; }),
          montarCopiasDoGuarda(),
        ]);
        if (!j?.personagem) throw new Error('não consegui ler o herói');
        dadosGuarda = { p: j.personagem, gr: gr || { guardadas: [], daLoja: [], colecoes: [] }, cp, em: Date.now() };
      } catch (e) { msgGuarda = '⚠️ ' + e.message; }
      renderJanelaGuarda();
    }
    function montarCopiasDoGuarda() { // Bpe(nível) do jogo: quantas cópias a coleção de uma peça pede
      return montarContaDoJogo('copias', 'Math.max(2,Math.round(150*', (fn) => { for (let n = 1; n <= 500; n += 3) fn(n); });
    }
    function barraGuarda(feitas, pede) {
      if (!pede || pede >= 999) return '<small>Esta coleção abre quando a peça cair numa área.</small>';
      const pc = Math.max(0, Math.min(100, feitas / pede * 100));
      return `<span class="barra-progresso barra-progresso--ouro"><span class="barra-progresso__cheio" style="width:${pc}%"></span><span class="barra-progresso__texto texto-contornado">${fmt(feitas)} de ${fmt(pede)}</span></span>`;
    }
    const imgGuarda = (id, qtd) => `<span class="jg-img"><img alt="" src="${esc(imgItemJogo(id))}" onerror="this.style.visibility='hidden'">${qtd > 1 ? `<b>${fmt(qtd)}</b>` : ''}</span>`;
    function renderJanelaGuarda() {
      if (!janelaGuarda) return;
      const R = janelaGuarda.raiz, q = (k) => R.querySelector(`[data-jg="${k}"]`), slot = q('slot');
      const D = dadosGuarda, p = D?.p, gr = D?.gr;
      q('ouro').textContent = p ? fmt(p.ouro) : '—';
      q('lido').textContent = D ? `lido às ${new Date(D.em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : '';
      if (abaGuarda === 'visual') return renderVisualGuarda();
      if (!D) { q('fala').textContent = msgGuarda || 'Abrindo o guarda-roupa…'; slot.innerHTML = ''; return; }
      const entregues = (peca) => gr.colecoes?.find((c) => c.peca === peca)?.entregues ?? 0;
      const mochila = pecasQueViramAparencia(p);
      const andamento = [...(gr.colecoes || [])].sort((a, b) => b.entregues / b.pede - a.entregues / a.pede || a.peca.localeCompare(b.peca));
      const naBolsa = Object.entries(p.bolsa || {}).filter(([k, n]) => n > 0 && ehAparencia(k));
      const decidir = [...(gr.daLoja || []).map((x) => ({ de: 'loja', compra: x.id, aparencia: x.aparencia, vendeEm: x.vendeEm, qtd: 1 })), ...naBolsa.map(([k, n]) => ({ de: 'heroi', aparencia: k, qtd: n }))];
      const guardadas = (gr.guardadas || []).filter((a) => aparenciaDaClasse(a, p.classe));
      const cont = { mochila: mochila.length, andamento: andamento.length, decidir: decidir.reduce((t, x) => t + x.qtd, 0), guardadas: guardadas.length, visual: nVisuais() };
      contGuarda = cont;
      const falas = {
        mochila: p.nivel < 30 ? 'O Converter abre no nível 30: peças iguais que sobram viram aparência.'
          : mochila.length ? `${mochila.length} ${mochila.length > 1 ? 'peças da mochila viram' : 'peça da mochila vira'} aparência. As cópias vão para a coleção da conta.` : 'Nada na mochila vira aparência agora. Lendários, únicos, anéis e amuletos não viram.',
        andamento: andamento.length ? `${andamento.length} ${andamento.length > 1 ? 'coleções começadas' : 'coleção começada'} na conta. Quando uma completa, a aparência vai para "Para decidir".` : 'Nenhuma coleção começada. Entregue cópias de uma peça na aba Da mochila.',
        decidir: decidir.length ? 'Guarde para usar o visual (para sempre, na conta toda) ou venda no Mercado.' : 'Nada para decidir. As aparências do Converter, do Mercado e da Loja chegam aqui.',
        guardadas: guardadas.length ? `Aparências guardadas para ${CLASSES_PLURAL[p.classe] || 'esta classe'}. Vale na hora, em qualquer lugar, até caçando.` : 'Nenhuma aparência guardada para esta classe ainda.',
      };
      q('fala').textContent = msgGuarda || falas[abaGuarda];
      let h = '<div class="jg-abas" role="tablist">' + ABAS_GUARDA.map(([k, n]) => `<button type="button" role="tab" class="jg-aba texto-contornado" aria-selected="${abaGuarda === k}" data-jg-aba="${k}">${n} (${fmt(cont[k])})</button>`).join('') + '</div>';
      const ocupado = mexendoGuarda ? ' disabled' : '';
      const caixaAuto = (peca, pede) => (pede && pede < 999 && p.nivel >= 30 ? `<label class="jg-auto texto-contornado" title="Na hora de vender, as cópias desta peça que iriam ao Comerciante vêm para esta coleção, até completar. Peças com + ou ★ e as que o bot guarda não entram."><input type="checkbox" data-jg-auto="${esc(peca)}"${colecoesAuto.includes(peca) ? ' checked' : ''}>entregar sozinho</label>` : '');
      if (abaGuarda === 'mochila') {
        h += mochila.length ? mochila.map((x) => {
          const pede = copiasDaColecao(x.peca), feitas = entregues(x.peca), ap = 'ap-' + x.peca, max = pede && pede < 999 ? Math.max(1, Math.min(x.tem, pede - feitas)) : 0;
          return `<div class="jg-l">${imgGuarda(ap, x.tem)}<div class="jg-t"><span>${esc(nomeGuarda(x.peca))}</span>${barraGuarda(feitas, pede)}<small>Na mochila: ${fmt(x.tem)} · ${esc(classesDaAparencia(ap))}${x.mexida ? ' · tem peça com + ou grau' : ''}</small></div>`
            + `<div class="jg-bt"><button type="button" class="botao" data-jg-mesa="entregar|${esc(x.peca)}|${max}"${!max || p.nivel < 30 ? ' disabled' : ''}${ocupado}>Entregar</button>${caixaAuto(x.peca, pede)}</div></div>`;
        }).join('') : `<div class="jg-vazio">${esc(falas.mochila)}</div>`;
      } else if (abaGuarda === 'andamento') {
        h += andamento.length ? andamento.map((c) => {
          const tem = mochila.find((x) => x.peca === c.peca)?.tem || 0;
          return `<div class="jg-l">${imgGuarda('ap-' + c.peca)}<div class="jg-t"><span>${esc(nomeGuarda(c.peca))}</span>${barraGuarda(c.entregues, c.pede)}<small>${tem ? `Na mochila: ${fmt(tem)} · ` : ''}faltam ${fmt(Math.max(0, c.pede - c.entregues))} · ${esc(classesDaAparencia('ap-' + c.peca))}</small></div><div class="jg-bt">${caixaAuto(c.peca, c.pede)}</div></div>`;
        }).join('') : `<div class="jg-vazio">${esc(falas.andamento)}</div>`;
        const soMarcadas = colecoesAuto.filter((b) => !andamento.some((c) => c.peca === b));
        if (soMarcadas.length) h += '<div class="jg-sub texto-contornado">Marcadas, ainda sem cópias entregues</div>' + soMarcadas.map((b) => `<div class="jg-l">${imgGuarda('ap-' + b)}<div class="jg-t"><span>${esc(nomeGuarda(b))}</span>${barraGuarda(0, copiasDaColecao(b))}</div><div class="jg-bt">${caixaAuto(b, 1)}</div></div>`).join('');
        h += '<div class="jg-nota">“Entregar sozinho”: na hora de vender, o bot leva para a coleção as cópias que iriam ao Comerciante. As com + ou ★ e as que ele guarda não entram.</div>';
      } else if (abaGuarda === 'decidir') {
        const agora = Date.now(), ja = new Set(gr.guardadas || []);
        h += decidir.length ? decidir.map((x) => {
          const d = defJogo(x.aparencia), daCl = aparenciaDaClasse(x.aparencia, p.classe), tem = ja.has(x.aparencia);
          const origem = x.de === 'loja' ? (String(x.compra).startsWith('colecao:') ? 'da coleção' : 'da Loja') : 'na mochila';
          const bGuardar = `<button type="button" class="botao" data-jg-mesa="guardar|${esc(x.de === 'loja' ? x.compra : x.aparencia)}|${x.de}"${tem || !daCl ? ' disabled' : ''}${ocupado}>${tem ? 'Você já tem' : daCl ? 'Guardar' : 'Só o ' + esc(classesDaAparencia(x.aparencia))}</button>`;
          let bVender;
          if (x.de === 'loja' && x.vendeEm > agora) bVender = `<button type="button" class="botao botao--secundario" disabled>Vende em ${Math.ceil((x.vendeEm - agora) / 864e5)} d</button>`;
          else if (p.nivel < 15) bVender = '<button type="button" class="botao botao--secundario" disabled>Mercado no nível 15</button>';
          else if (x.de === 'loja') bVender = `<button type="button" class="botao botao--secundario" data-jg-mesa="levar|${esc(x.compra)}|"${ocupado}>Levar p/ vender</button>`;
          else bVender = `<button type="button" class="botao botao--secundario" data-jg="vender" data-item="${esc(x.aparencia)}">Vender no Mercado</button>`;
          return `<div class="jg-l">${imgGuarda(x.aparencia, x.qtd)}<div class="jg-t"><span>${esc(d?.nome || x.aparencia)}</span><small>${esc(NOMES_LUGAR[d?.aparencia?.lugar] || '')} · ${esc(classesDaAparencia(x.aparencia))} · ${origem}${d?.aparencia?.animada ? ' · animada' : ''}</small></div><div class="jg-bt">${bGuardar}${bVender}</div></div>`;
        }).join('') : `<div class="jg-vazio">${esc(falas.decidir)}</div>`;
      } else {
        const uso = p.aparenciasNosLugares || {};
        h += guardadas.length ? guardadas.map((a) => {
          const d = defJogo(a), lugar = d?.aparencia?.lugar, usando = uso[lugar] === a, semPeca = !p.equipamento?.[lugar];
          const b = usando ? `<button type="button" class="botao botao--secundario" data-jg-mesa="tirar|${esc(lugar)}|"${ocupado}>Tirar</button>` : `<button type="button" class="botao" data-jg-mesa="vestir|${esc(a)}|${esc(lugar)}"${semPeca ? ' disabled' : ''}${ocupado}>${semPeca ? 'Equipe algo em ' + esc(NOMES_LUGAR[lugar] || lugar) : 'Usar'}</button>`;
          return `<div class="jg-l${usando ? ' jg-uso' : ''}">${imgGuarda(a)}<div class="jg-t"><span>${esc(d?.nome || a)}</span><small>${esc(NOMES_LUGAR[lugar] || lugar || '')}${usando ? ' · em uso' : ''}${d?.aparencia?.animada ? ' · animada' : ''}</small></div><div class="jg-bt">${b}</div></div>`;
        }).join('') : `<div class="jg-vazio">${esc(falas.guardadas)}</div>`;
        const vestidas = Object.entries(uso).filter(([, a]) => a && !guardadas.includes(a));
        if (vestidas.length) {
          h += '<div class="jg-sub texto-contornado">Usando agora (Loja, Tom e outras)</div>' + vestidas.map(([l, a]) => `<div class="jg-l jg-uso">${imgGuarda(a)}<div class="jg-t"><span>${esc(nomeGuarda(a))}</span><small>${esc(NOMES_LUGAR[l] || l)} · por cima de ${esc(nomeGuarda((p.equipamento?.[l] || '').replace(/\+\d+$/, '')) || 'nada')}</small></div><span></span></div>`).join('') + '<div class="jg-nota">Para trocar ou tirar estas, use o Herói no jogo.</div>';
        }
        h += '<div class="jg-nota">Trocar a peça mantém a aparência. Aparece no Herói e no seu perfil.</div>';
      }
      if (mesaGuarda) h += mesaHtmlGuarda(p);
      slot.innerHTML = h;
    }
    function mesaHtmlGuarda(p) {
      const m = mesaGuarda, nome = (id) => esc(nomeGuarda(id));
      let txt = '', qtd = '';
      if (m.tipo === 'entregar') {
        const nova = !dadosGuarda.gr.colecoes?.some((c) => c.peca === m.alvo), mexida = pecasQueViramAparencia(p).find((x) => x.peca === m.alvo)?.mexida;
        txt = `${nova ? 'Isto começa uma coleção nova desta peça. ' : ''}${fmt(m.qtd)} ${m.qtd > 1 ? `cópias de ${nome(m.alvo)} saem da mochila e vão para a coleção da conta. Elas não voltam.` : `cópia de ${nome(m.alvo)} sai da mochila e vai para a coleção da conta. Ela não volta.`}${mexida ? ' Peças com + ou grau também entram, e o + e o grau se perdem: tire as gemas antes.' : ''}`;
        qtd = `<div class="jg-qtd"><button type="button" class="botao" data-jg="menos">−</button><b class="texto-contornado">${fmt(m.qtd)}</b><button type="button" class="botao" data-jg="mais">+</button><button type="button" class="botao botao--secundario" data-jg="max">máx. ${fmt(+m.extra)}</button></div>`;
      } else if (m.tipo === 'guardar') {
        const ap = m.extra === 'loja' ? dadosGuarda.gr.daLoja?.find((x) => x.id === m.alvo)?.aparencia : m.alvo;
        txt = `${nome(ap)} vai para o guarda-roupa da conta, para todos os seus ${CLASSES_PLURAL[p.classe] || 'heróis'}. Guardar não tem volta: ela não pode mais ser vendida.`;
      } else if (m.tipo === 'levar') {
        const ap = dadosGuarda.gr.daLoja?.find((x) => x.id === m.alvo)?.aparencia;
        txt = `${nome(ap)} sai do guarda-roupa da conta e vai para a mochila de ${esc(p.nome || 'seu herói')}, para anunciar no Mercado. Ela não volta para a conta.`;
      } else if (m.tipo === 'vestir') txt = `${esc(NOMES_LUGAR[m.extra] || m.extra)} passa a aparecer como ${nome(m.alvo)}. Só muda o visual, e dá para tirar quando quiser.`;
      else if (m.tipo === 'tirar') txt = `Tirar a aparência de ${esc(NOMES_LUGAR[m.alvo] || m.alvo)}? A peça equipada volta a aparecer.`;
      return `<div class="jg-mesa"><p>${txt}</p>${qtd}<div class="bancada__botoes"><button type="button" class="botao botao--secundario" data-jg="cancelar">Cancelar</button><button type="button" class="botao" data-jg="confirmar"${mexendoGuarda ? ' disabled' : ''}>${m.tipo === 'entregar' ? `Entregar ${fmt(m.qtd)}` : m.tipo === 'guardar' ? 'Guardar para sempre' : m.tipo === 'levar' ? 'Levar' : m.tipo === 'tirar' ? 'Tirar' : 'Usar'}</button></div></div>`;
    }
    async function confirmarGuarda() {
      const m = mesaGuarda, id = idPersonagem();
      if (!m || !id || mexendoGuarda) return;
      let caminho, corpo;
      if (m.tipo === 'entregar') { caminho = 'entregar'; corpo = { peca: m.alvo, quantidade: m.qtd }; }
      else if (m.tipo === 'guardar') { caminho = 'guardar'; corpo = m.extra === 'loja' ? { compra: m.alvo } : { aparencia: m.alvo }; }
      else if (m.tipo === 'levar') { caminho = 'levar'; corpo = { compra: m.alvo }; }
      else if (m.tipo === 'vestir') { caminho = 'vestir'; corpo = { lugar: m.extra, aparencia: m.alvo }; }
      else { caminho = 'vestir'; corpo = { lugar: m.alvo, aparencia: null }; }
      mexendoGuarda = true; msgGuarda = '⏳ falando com o Ferreiro…'; renderJanelaGuarda();
      const antes = dadosGuarda.gr.colecoes?.find((c) => c.peca === m.alvo)?.entregues ?? 0;
      try {
        const r = await fetch(`/api/v1/guarda-roupa/${encodeURIComponent(id)}/${caminho}`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify(corpo) });
        const j = await r.json().catch(() => null);
        estadoJogo = null;
        if (!r.ok) throw new Error(j?.error?.message || j?.message || `o jogo recusou (${r.status})`);
        const per = j?.personagem || (j?.bolsa ? j : null);
        if (per) dadosGuarda.p = per;
        if (j?.guardaRoupa) dadosGuarda.gr = j.guardaRoupa;
        if (m.tipo === 'entregar') {
          if (j?.novas?.length) msgGuarda = `✅ Pronto! A coleção completou${j.novas.length > 1 ? ` ${j.novas.length} vezes` : ''}: ${nomeGuarda(j.novas[0])} está em "Para decidir".`;
          else { const c = dadosGuarda.gr.colecoes?.find((x) => x.peca === m.alvo); msgGuarda = `✅ Entregue! ${fmt(Math.max(m.qtd, (c?.entregues ?? 0) - antes))} ${m.qtd > 1 ? 'cópias' : 'cópia'}. Coleção: ${fmt(c?.entregues ?? 0)} de ${fmt(c?.pede ?? 0)}.`; }
        } else msgGuarda = { guardar: '✅ Guardada no guarda-roupa da conta.', levar: '✅ Foi para a mochila: já dá para vender no Mercado.', vestir: '✅ Pronto! A aparência já aparece no herói.', tirar: '✅ A peça equipada voltou a aparecer.' }[m.tipo];
        mesaGuarda = null;
        if (!per || !j?.guardaRoupa) setTimeout(() => lerJanelaGuarda(0), 300);
      } catch (e) { msgGuarda = '⚠️ ' + e.message; }
      mexendoGuarda = false;
      renderJanelaGuarda();
    }
    // 🔁 na hora de vender: as cópias das coleções marcadas que iriam ao Comerciante vão para a coleção da conta
    // (POST guarda-roupa/{id}/entregar, a mesma chamada do botão Entregar). Só entrega o que o bot já ia vender: se a
    // mochila tem uma cópia dessa peça que o bot guarda (com + ou ★, travada, na lista "nunca vende", na reserva da
    // Chave ou do Ferreiro), não mexe nessa peça, porque o jogo pode levar qualquer cópia. Nunca passa do que falta.
    async function entregarNasColecoes(itens) {
      const id = idPersonagem();
      const p = id && (await lerEstadoDoJogo(0))?.personagem;
      if (!p?.bolsa || p.naDungeon || (p.nivel || 0) < 30) return { qtd: 0 };
      await carregarFichaDoJogo().catch(() => null);
      const vende = new Set(decidirVenda(itens).vender), travados = new Set(p.itensTravados || []);
      const porPeca = new Map(), naoMexe = new Set();
      for (const [k, q] of Object.entries(p.bolsa)) {
        const d = defJogo(k);
        if (!(q > 0) || !d || d.lendario) continue;
        const b = d.base ?? k;
        if (!colecoesAuto.includes(b) || !pecaViraAparencia(b)) continue;
        if (!vende.has(k) || travados.has(k)) { naoMexe.add(b); continue; }
        porPeca.set(b, (porPeca.get(b) || 0) + Math.min(q, itens.find((x) => x.nome === k)?.copias || 0));
      }
      const alvos = [...porPeca].filter(([b, n]) => n > 0 && !naoMexe.has(b));
      if (!alvos.length) return { qtd: 0 };
      let gr = await fetch(`/api/v1/guarda-roupa/${encodeURIComponent(id)}`, { credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      if (!gr) throw new Error('não deu para ler o guarda-roupa');
      const cp = await montarCopiasDoGuarda();
      let qtd = 0; const novas = [], pecas = [];
      for (const [b, n] of alvos) {
        const c = gr.colecoes?.find((x) => x.peca === b);
        let pede = c?.pede; if (!pede && cp) try { pede = cp(defJogo(b)?.nivel ?? 1); } catch {}
        if (!pede || pede >= 999) continue; // coleção que ainda não abriu (ou sem como saber quantas pede)
        const leva = Math.min(n, pede - (c?.entregues ?? 0));
        if (leva <= 0) continue;
        const r = await fetch(`/api/v1/guarda-roupa/${encodeURIComponent(id)}/entregar`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chaveUnica() }, body: JSON.stringify({ peca: b, quantidade: leva }) });
        const j = await r.json().catch(() => null);
        estadoJogo = null;
        if (!r.ok) throw new Error(`${nomeGuarda(b)}: ` + (j?.error?.message || j?.message || `o jogo recusou (${r.status})`));
        if (j?.guardaRoupa) gr = j.guardaRoupa;
        qtd += leva; pecas.push(nomeGuarda(b)); novas.push(...(j?.novas || []));
      }
      if (janelaGuarda && qtd) lerJanelaGuarda(0);
      if (qtd) { stats.guardados = (stats.guardados || 0) + qtd; persistir(); }
      const msg = qtd ? `👘 entregou ${qtd} cópia${qtd > 1 ? 's' : ''} (${pecas.join(', ')})${novas.length ? ` · coleção completa: ${novas.map(nomeGuarda).join(', ')} em "Para decidir"` : ''}` : '';
      return { qtd, msg };
    }
    function marcarColecaoAuto(peca, ligar) {
      colecoesAuto = colecoesAuto.filter((x) => x !== peca);
      if (ligar) colecoesAuto.push(peca);
      persistir();
      msgGuarda = ligar ? `🔁 ${nomeGuarda(peca)}: na hora de vender, as cópias que iriam ao Comerciante vêm para esta coleção.` : `${nomeGuarda(peca)}: o bot volta a vender as cópias ao Comerciante.`;
      renderJanelaGuarda();
    }
    // ---------- ⚔️ Batalhas: Arena, Abismo, Chefe do Mundo e os ajustes (poções, cura, ataques, kit, postura) de cada luta ----------
    // Tudo pelo servidor do jogo (/arena, /abismo, /mundo, /combate), sem abrir telas. Nada liga sozinho: cada parte tem a sua caixinha.
    const batalhas = Object.assign({ arena: false, arenaAlvo: 'fraco', arenaInscrever: false, abismo: false, abismoAteAndar: 0, abismoOuroMin: 0, mundoSala: false, mundoPreparo: false, ajustes: {}, log: [] }, salvo.batalhas);
    let janelaBat = null, abaBat = 'arena', ctxBat = 'caca', msgBat = '', infoBat = {}, mexendoBat = false, rascunhoBat = {}, timerBat = 0;
    const CTX_BAT = { caca: 'Caça', desafio: 'Masmorras e chefes', arena: 'Arena', abismo: 'Abismo', mundo: 'Chefe do Mundo' };
    // ícones do próprio jogo (Arena → Inscritos, Abismo → Lanterna do Ceifador, Cidade → Vigia da Fenda, Menu → Automação de combate e Ajustes)
    const IMG_BAT = { batalhas: '/assets/ui/arena-desafio.webp', arena: '/assets/ui/arena-inscritos.webp', abismo: '/assets/itens/lanterna-do-ceifador.webp', mundo: '/assets/cidade/vigia-da-fenda.webp',
      ajustes: '/assets/ui/engrenagem.png', caca: '/assets/magias/golpe-brutal.webp', desafio: '/assets/ui/arena-defesa.webp' };
    const icBat = (k) => `<img class="jb-ic" src="${location.origin}${IMG_BAT[k]}" alt="">`;
    const POSTURAS_BAT = { defensiva: 'Defensiva', equilibrada: 'Equilibrada', agressiva: 'Agressiva' };
    const ALVOS_ARENA = { fraco: 'o de menos pontos', forte: 'o de mais pontos (vale mais)', nivel: 'o de nível mais baixo' };
    const ATAQUES_BAT = { golpe: 'Golpe', forte: 'Golpe forte', area: 'Área' };
    // as magias de ataque de cada classe, na ordem do jogo: [nome, id, mana, nível em que libera]
    const MAGIAS_BAT = {
      guerreiro: { golpe: [['Golpe Brutal', 'golpe-brutal', 10, 1], ['Lâmina Furiosa', 'lamina-furiosa', 25, 20], ['Lâmina Trovejante', 'lamina-trovejante', 33, 60], ['Golpe do Titã', 'golpe-do-tita', 43, 100]],
        forte: [['Quebra-Escudos', 'quebra-escudos', 30, 30], ['Aniquilação', 'aniquilacao', 45, 70], ['Aniquilação Suprema', 'aniquilacao-suprema', 55, 110]],
        area: [['Redemoinho', 'redemoinho', 20, 10], ['Ciclone de Aço', 'ciclone-de-aco', 33, 40], ['Tempestade de Lâminas', 'tempestade-de-laminas', 48, 80]] },
      arqueiro: { golpe: [['Lança Etérea', 'lanca-eterea', 13, 1], ['Raio Sagrado', 'raio-sagrado', 13, 20], ['Raio Sagrado Intenso', 'raio-sagrado-intenso', 20, 60], ['Lança Celestial', 'lanca-celestial', 26, 100]],
        forte: [['Disparo Certeiro', 'disparo-certeiro', 26, 30], ['Flecha do Juízo', 'flecha-do-juizo', 46, 70], ['Julgamento Divino', 'julgamento-divino', 65, 110]],
        area: [['Chuva de Flechas', 'chuva-de-flechas', 20, 10], ['Caldeira Divina', 'caldeira-divina', 39, 40], ['Fúria dos Céus', 'furia-dos-ceus', 52, 80]] },
      mago: { golpe: [['Labareda', 'labareda', 23, 1], ['Labareda Intensa', 'labareda-intensa', 27, 20], ['Lança de Fogo', 'lanca-de-fogo', 41, 60], ['Fogo Primordial', 'fogo-primordial', 57, 100]],
        forte: [['Relâmpago', 'relampago', 38, 30], ['Fúria do Trovão', 'furia-do-trovao', 50, 70], ['Ira dos Céus', 'ira-dos-ceus', 66, 110]],
        area: [['Onda de Fogo', 'onda-de-fogo', 15, 10], ['Tormenta Arcana', 'tormenta-arcana', 45, 40], ['Núcleo do Inferno', 'nucleo-do-inferno', 60, 80]] },
    };
    // cura e ultimate (a ultimate não gasta mana fixa: sai sozinha com 30% da mana, na conta do guerreiro)
    MAGIAS_BAT.guerreiro.cura = [['Fôlego de Batalha', 'folego-de-batalha', 60, 1], ['Sangue de Ferro', 'sangue-de-ferro', 70, 25], ['Coração Indomável', 'coracao-indomavel', 85, 50], ['Vigor do Titã', 'vigor-do-tita', 105, 90]];
    MAGIAS_BAT.arqueiro.cura = [['Cura Leve', 'cura-leve', 20, 1], ['Cura Intensa', 'cura-intensa', 35, 25], ['Cura Divina', 'cura-divina', 50, 50], ['Salvação', 'salvacao', 70, 90]];
    MAGIAS_BAT.mago.cura = [['Cura Leve', 'cura-leve', 20, 1], ['Cura Intensa', 'cura-intensa', 35, 25], ['Cura Máxima', 'cura-maxima', 50, 50], ['Renascer', 'renascer', 70, 90]];
    for (const [cl, nome, id] of [['guerreiro', 'Fúria do Titã', 'furia-do-tita'], ['arqueiro', 'Sentença', 'sentenca'], ['mago', 'Ruína Arcana', 'ruina-arcana']])
      MAGIAS_BAT[cl].ultimate = [35, 65, 95, 120].map((nv, i) => [`${nome} ${'I'.repeat(i + 1).replace('IIII', 'IV')}`, `${id}-${i + 1}`, 0, nv]);
    const MANA_CLASSE_BAT = { guerreiro: 5, arqueiro: 15, mago: 30 };
    const batLigada = () => batalhas.arena || batalhas.arenaInscrever || batalhas.abismo || batalhas.mundoSala || batalhas.mundoPreparo;
    function logBat(txt) { batalhas.log.unshift({ em: Date.now(), txt }); batalhas.log.length = Math.min(batalhas.log.length, 30); persistir(); status(txt); }
    async function apiBat(metodo, caminho, corpo) {
      const chave = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
      const r = await fetch('/api/v1' + caminho, { method: metodo, credentials: 'include', headers: { 'Content-Type': 'application/json', 'Idempotency-Key': chave }, body: corpo === undefined ? undefined : JSON.stringify(corpo) });
      const j = await r.json().catch(() => null);
      if (!r.ok) throw new Error(j?.error?.message || `o jogo recusou (${r.status})`);
      return j;
    }
    async function lerBatalhas() {
      const id = idPersonagem(); if (!id) throw new Error('o herói ainda não carregou');
      const q = encodeURIComponent(id), ok = (p) => p.catch(() => null);
      const [arena, abismo, mundo, caca, desafio, est] = await Promise.all([lerJson(`/api/v1/arena/${q}`), lerJson(`/api/v1/personagens/${q}/abismo`), lerJson(`/api/v1/mundo/${q}`),
        lerJson(`/api/v1/personagens/${q}/combate`), lerJson(`/api/v1/personagens/${q}/combate/desafio`), lerEstadoDoJogo(0)].map(ok));
      infoBat = { arena, abismo, mundo, caca, desafio, p: est?.personagem || null, em: Date.now() };
      return infoBat;
    }
    const copiaBat = (o) => (o == null ? o : JSON.parse(JSON.stringify(o)));
    // ajustes de uma luta: os que você salvou aqui (Arena e Abismo vão junto com cada luta) ou os que o jogo guardou
    function ajusteDe(ctx) {
      const i = infoBat, meu = batalhas.ajustes[ctx];
      if (ctx === 'caca') return i.caca ? { config: i.caca } : null;
      if (ctx === 'desafio') return i.desafio ? { config: i.desafio } : null;
      if (ctx === 'arena') return meu || (i.arena?.config ? { config: i.arena.config, kit: i.arena.kit, postura: i.arena.postura || 'equilibrada' } : null);
      if (ctx === 'abismo') return meu || (i.abismo?.config ? { config: i.abismo.config, kit: i.abismo.kit } : null);
      if (ctx === 'mundo') return i.mundo?.preparo ? { config: i.mundo.preparo.config, kit: i.mundo.preparo.kit, postura: i.mundo.preparo.postura || 'equilibrada' } : meu || null;
      return null;
    }
    function escolherAdversario(lista) {
      const L = lista.slice();
      if (batalhas.arenaAlvo === 'forte') L.sort((a, b) => b.pontos - a.pontos);
      else if (batalhas.arenaAlvo === 'nivel') L.sort((a, b) => a.nivel - b.nivel || a.pontos - b.pontos);
      else L.sort((a, b) => a.pontos - b.pontos);
      return L[0];
    }
    async function lutarArena(manual) {
      const a = infoBat.arena, q = encodeURIComponent(idPersonagem());
      if (!a?.estado) throw new Error('não li a Arena');
      if (a.motivo) throw new Error(a.motivo);
      const st = a.estado;
      if (st.lutasHoje >= st.lutasPorDia) throw new Error(`as ${st.lutasPorDia} lutas de hoje já foram`);
      if (!a.adversarios?.length) throw new Error('nenhum adversário na lista agora');
      const aj = ajusteDe('arena'), alvo = escolherAdversario(a.adversarios);
      if (!aj?.config || !aj.kit) throw new Error('faltam os ajustes da Arena (aba Ajustes)');
      const r = await apiBat('POST', `/arena/${q}/lutar`, { kit: aj.kit, config: aj.config, postura: aj.postura || 'equilibrada', alvo: alvo.id });
      const st2 = r?.info?.estado || r?.estado;
      if (r?.info) infoBat.arena = r.info;
      const venceu = st2 ? st2.vitorias > st.vitorias : null;
      logBat(`🏟️ Arena: ${venceu == null ? 'lutou com' : venceu ? 'venceu' : 'perdeu para'} ${alvo.nome} (${alvo.classe}, nv ${alvo.nivel}, ${fmt(alvo.pontos)} pts)${st2 ? ` · ${st2.lutasHoje}/${st2.lutasPorDia} hoje` : ''}${manual ? '' : ' · sozinho'}`);
    }
    async function inscreverArena() {
      const a = infoBat.arena, aj = ajusteDe('arena');
      if (!a?.estado || a.motivo || a.estado.inscrito || !aj?.config) return false;
      const r = await apiBat('POST', `/arena/${encodeURIComponent(idPersonagem())}/inscrever`, { kit: aj.kit, config: aj.config, postura: aj.postura || 'equilibrada' });
      if (r?.estado) infoBat.arena = r;
      logBat('🏟️ Arena: inscrito, agora outros heróis podem desafiar você (a defesa usa os ajustes da Arena)');
      return true;
    }
    function podeDescerAbismo() {
      const p = infoBat.p, ab = p?.abismo, aj = ajusteDe('abismo');
      if (!ab) return 'não li o Abismo';
      if (infoBat.abismo?.motivo) return infoBat.abismo.motivo;
      if ((p.nivel || 0) < (ab.nivelMinimo || 0)) return `o Abismo é a partir do nível ${ab.nivelMinimo}`;
      if (ab.descidasHoje >= ab.descidasPorDia) return `as ${ab.descidasPorDia} descidas de hoje já foram`;
      if (batalhas.abismoAteAndar > 0 && ab.proximoAndar > batalhas.abismoAteAndar) return `o próximo andar (${ab.proximoAndar}) passa do limite (${batalhas.abismoAteAndar})`;
      if (ab.entrada && (p.ouro || 0) - ab.entrada.ouro < (batalhas.abismoOuroMin || 0)) return `a entrada (${fmt(ab.entrada.ouro)} de ouro) deixaria menos que o ouro guardado`;
      if (ab.entrada && (p.marcas || 0) < ab.entrada.marcas) return `faltam marcas para a entrada (${fmt(ab.entrada.marcas)})`;
      if (!aj?.kit || !aj.config) return 'faltam os ajustes do Abismo (aba Ajustes)';
      if (!aj.kit.vida) return 'o kit do Abismo está sem frascos de vida';
      if (emLuta() || p.naDungeon) return 'o herói já está numa luta';
      return '';
    }
    async function descerAbismo(manual) {
      const nao = podeDescerAbismo(); if (nao) throw new Error(nao);
      const aj = ajusteDe('abismo'), ab = infoBat.p.abismo;
      await apiBat('POST', `/personagens/${encodeURIComponent(idPersonagem())}/abismo/descer`, { kit: aj.kit, config: aj.config });
      retomarCaca = true; persistir(); // terminada a descida, o bot volta para a caça
      logBat(`🕳️ Abismo: desceu para o andar ${ab.proximoAndar} (descida ${ab.descidasHoje + 1}/${ab.descidasPorDia})${manual ? '' : ' · sozinho'}`);
    }
    async function salasDoMundo() {
      const s = await lerJson(`/api/v1/mundo/${encodeURIComponent(idPersonagem())}/salas`).catch(() => null);
      return Array.isArray(s) ? s : s?.salas || [];
    }
    async function entrarSalaMundo() {
      const m = infoBat.mundo, q = encodeURIComponent(idPersonagem()), cl = infoBat.p?.classe;
      if (!m?.semana || m.motivo) throw new Error(m?.motivo || 'não li o Chefe do Mundo');
      if (m.sala) throw new Error('o herói já está numa sala');
      if (Date.now() >= m.semana.trava) throw new Error('a preparação desta semana já travou');
      const livres = (await salasDoMundo()).filter((s) => s.aberta !== false && (s.membros?.length || 0) < 3)
        .sort((a, b) => Number(b.membros.every((x) => x.classe !== cl)) - Number(a.membros.every((x) => x.classe !== cl)) || b.membros.length - a.membros.length);
      let r;
      if (livres.length) { r = await apiBat('POST', `/mundo/${q}/entrar`, { sala: livres[0].id }); logBat(`🌍 Chefe do Mundo: entrou na sala de ${livres[0].membros?.[0]?.nome || '?'} (${livres[0].membros.length + 1}/3)`); }
      else { r = await apiBat('POST', `/mundo/${q}/salas`, { aberta: true }); logBat('🌍 Chefe do Mundo: nenhuma sala com vaga, criou uma sala aberta'); }
      if (r?.semana) infoBat.mundo = r;
    }
    async function salvarPreparoMundo(aj) {
      const m = infoBat.mundo;
      if (!m?.semana || m.motivo) throw new Error(m?.motivo || 'não li o Chefe do Mundo');
      if (Date.now() >= m.semana.trava) throw new Error('a preparação desta semana já travou');
      aj = aj || ajusteDe('mundo');
      if (!aj?.config || !aj.kit) throw new Error('faltam os ajustes do Chefe do Mundo');
      const r = await apiBat('POST', `/mundo/${encodeURIComponent(idPersonagem())}/preparo`, { postura: aj.postura || 'equilibrada', kit: aj.kit, config: aj.config, doacao: m.preparo?.doacao ?? null });
      if (r?.semana) infoBat.mundo = r;
      logBat(`🌍 Chefe do Mundo: preparação salva (${POSTURAS_BAT[aj.postura] || aj.postura}, ${aj.kit.vida} vida / ${aj.kit.mana} mana)`);
    }
    // tarefa: a cada 10 min faz o que estiver marcado (uma luta da Arena por vez)
    async function cuidarDasBatalhas() {
      await lerBatalhas();
      const feitos = [], tenta = async (nome, fn) => { try { await fn(); } catch (e) { feitos.push(`${nome}: ${e.message}`); } };
      const a = infoBat.arena;
      if (batalhas.arenaInscrever && a?.estado && !a.motivo && !a.estado.inscrito) await tenta('arena', inscreverArena);
      if (batalhas.arena && a?.estado && !a.motivo && a.estado.lutasHoje < a.estado.lutasPorDia) await tenta('arena', () => lutarArena(false));
      const m = infoBat.mundo, antesDaTrava = m?.semana && !m.motivo && Date.now() < m.semana.trava;
      if (batalhas.mundoSala && antesDaTrava && !m.sala) await tenta('chefe do mundo', entrarSalaMundo);
      if (batalhas.mundoPreparo && antesDaTrava && !infoBat.mundo?.preparo?.salvo) await tenta('chefe do mundo', () => salvarPreparoMundo());
      if (batalhas.abismo && !podeDescerAbismo()) await tenta('abismo', () => descerAbismo(false)); // por último: a descida tira o herói da caça
      if (feitos.length) status(`⚔️ batalhas: ${feitos.join(' · ')}`);
      if (janelaBat) renderJanelaBat();
    }
    const ligarBatalhas = () => { if (batLigada()) ligar('batalhas', 30000); else desligar('batalhas', true); };

    // ---------- janela ----------
    const HTML_JANELA_BAT = `
      <style>
        .jb{--px:calc(100cqw / 768);font-family:"Jersey 15",system-ui,sans-serif;color:#f4efe6;background:#1b130d;min-height:100%;box-sizing:border-box}
        .jb .tela__conteudo{height:auto;min-height:0;overflow:visible}.jb .painel--conteudo{overflow:visible;max-height:none;overscroll-behavior:auto;padding:calc(14 * var(--px)) calc(16 * var(--px)) calc(18 * var(--px))}
        .jb .titulo-tela{cursor:move;user-select:none;touch-action:none}
        .jb .jb-x{background:none;border:0;color:#f4efe6;font:inherit;font-size:calc(40 * var(--px));line-height:1;cursor:pointer;padding:0 calc(10 * var(--px));text-shadow:0 2px 0 #000}.jb .jb-x:hover{color:#ffd36b}
        .jb .titulo-tela__texto{display:flex;align-items:center;gap:calc(10 * var(--px))}.jb .titulo-tela__texto .jb-ic{width:calc(48 * var(--px));height:calc(48 * var(--px))}
        .jb .titulo-tela__ouro{display:flex;align-items:center;gap:calc(6 * var(--px))}
        .jb .npc-faixa__retrato{image-rendering:pixelated;object-fit:contain}
        .jb .npc-faixa__balao{cursor:default;text-align:left}.jb .npc-faixa__fala{min-height:2.4em}
        .jb .jb-abas{display:flex;flex-wrap:wrap;gap:calc(6 * var(--px));margin-bottom:calc(10 * var(--px))}
        .jb .jb-aba{flex:1 1 22%;display:flex;align-items:center;justify-content:center;gap:calc(6 * var(--px));cursor:pointer;font:inherit;font-size:calc(26 * var(--px));color:#f4efe6;background:#2a2118;border:2px solid #5a4526;border-radius:calc(10 * var(--px));padding:calc(6 * var(--px)) calc(8 * var(--px))}
        .jb .jb-aba[aria-selected=true]{background:#5a4526;border-color:#ffd36b;color:#ffd36b}
        .jb .jb-abas--ctx .jb-aba{flex:1 1 30%;font-size:calc(23 * var(--px))}
        .jb .jb-ic{width:calc(40 * var(--px));height:calc(40 * var(--px));object-fit:contain;image-rendering:pixelated;flex:none;vertical-align:middle}
        .jb .jb-l{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:calc(10 * var(--px));padding:calc(8 * var(--px)) calc(12 * var(--px));border-radius:calc(10 * var(--px));background:#0004;margin-bottom:calc(6 * var(--px));font-size:calc(26 * var(--px))}
        .jb .jb-l small{display:block;opacity:.75;font-size:calc(22 * var(--px))}
        .jb .jb-l > span:last-child,.jb .jb-l > b{display:flex;align-items:center;gap:calc(6 * var(--px));justify-self:end;text-align:right}
        .jb .jb-l input[type=checkbox]{width:calc(30 * var(--px));height:calc(30 * var(--px));margin:0;accent-color:#ffd36b;flex:none}
        .jb .jb-l input[type=number],.jb .jb-l select{font:inherit;font-size:calc(24 * var(--px));color:#f4efe6;background:#2a2118;border:2px solid #5a4526;border-radius:calc(8 * var(--px));padding:calc(3 * var(--px)) calc(8 * var(--px))}
        .jb .jb-l input[type=number]{width:4.5em}.jb .jb-l select{max-width:calc(380 * var(--px))}
        .jb .jb-sub{font-size:calc(28 * var(--px));color:#ffd36b;margin:calc(16 * var(--px)) 0 calc(8 * var(--px))}
        .jb .jb-nota{font-size:calc(22 * var(--px));opacity:.75;margin:calc(6 * var(--px)) calc(4 * var(--px))}
        .jb .jb-aviso{font-size:calc(24 * var(--px));background:#3a1d12;border:2px solid #a8572f;border-radius:calc(10 * var(--px));padding:calc(8 * var(--px)) calc(12 * var(--px));margin-bottom:calc(8 * var(--px))}
        .jb .jb-aviso.ok{background:#1d3a14;border-color:#6fbf5a}
        .jb .jb-acoes{display:flex;flex-wrap:wrap;gap:calc(8 * var(--px));margin-top:calc(12 * var(--px))}.jb .jb-acoes .botao{flex:1 1 40%;font-size:calc(26 * var(--px))}
        .jb .jb-ad{display:flex;justify-content:space-between;gap:calc(8 * var(--px));font-size:calc(24 * var(--px));padding:calc(6 * var(--px)) calc(12 * var(--px));border-radius:calc(8 * var(--px));background:#0003;margin-bottom:calc(4 * var(--px))}
        .jb .jb-ad.alvo{color:#ffd36b;outline:2px solid #ffd36b88}
        .jb .jb-mag-t{display:flex;align-items:center;gap:calc(12 * var(--px));min-width:0}.jb .jb-mag-t > span{display:grid;gap:calc(2 * var(--px));min-width:0}
        .jb .jb-mag-t b{font-size:calc(30 * var(--px))}.jb .jb-mag-t small{color:#ffd36b;opacity:.9}.jb .jb-mag-t select{margin-top:calc(4 * var(--px))}
        .jb .jb-mag-ic{width:calc(72 * var(--px));height:calc(72 * var(--px));image-rendering:pixelated;border:2px solid #5a4526;border-radius:calc(8 * var(--px));background:#2a2118;flex:none}
        .jb .jb-mag-t small.jb-mag-lim{color:#f4efe6;opacity:.75;display:flex;align-items:center;gap:calc(6 * var(--px));flex-wrap:wrap}
        .jb .jb-mag.trava{opacity:.55}.jb .jb-mag.trava .jb-mag-ic{filter:grayscale(1)}
        .jb .jb-chave{position:relative;display:inline-block;width:calc(72 * var(--px));height:calc(38 * var(--px));flex:none;cursor:pointer}
        .jb .jb-l .jb-chave input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer}
        .jb .jb-chave i{position:absolute;inset:0;border-radius:999px;background:#4a3f35;border:2px solid #2a2118;transition:background .15s;pointer-events:none}
        .jb .jb-chave i::after{content:'';position:absolute;top:calc(3 * var(--px));left:calc(4 * var(--px));width:calc(28 * var(--px));height:calc(28 * var(--px));border-radius:50%;background:#e8e2d6;transition:left .15s}
        .jb .jb-chave input:checked + i{background:#3fae3a}.jb .jb-chave input:checked + i::after{left:calc(38 * var(--px))}
        .jb .jb-chave input:disabled + i{opacity:.5}
        .jb .jb-log{font-size:calc(22 * var(--px));opacity:.85;padding:calc(4 * var(--px)) calc(12 * var(--px))}
      </style>
      <div class="jb"><main class="tela__conteudo tela__conteudo--paineis">
        <header class="painel titulo-tela titulo-tela--ouro" data-jb-arrastar><button type="button" class="jb-x" data-jb="fechar" title="Fechar">✕</button><h1 class="titulo-tela__texto texto-contornado"><img class="jb-ic" src="${location.origin}/assets/ui/arena-desafio.webp" alt="">Batalhas</h1><span class="titulo-tela__ouro texto-ouro texto-contornado" title="Seu ouro"><span data-jb="ouro">—</span><img alt="" src="${location.origin}/assets/ui/ouro.png?v=2"><button type="button" class="jb-x" data-jb="ler" title="Ler de novo">↻</button></span></header>
        <div class="npc-faixa"><img class="npc-faixa__retrato" alt="" data-jb="retrato" src="${location.origin}/assets/cidade/vigia-da-fenda.webp"><div class="npc-faixa__balao texto-contornado"><span class="npc-faixa__nome">Bot Calibia</span><span class="npc-faixa__fala" data-jb="fala">lendo…</span><span class="npc-faixa__ver-mais" data-jb="lido"></span></div></div>
        <section class="painel painel--conteudo texto-contornado" data-jb="slot"></section>
      </main></div>`;
    function htmlAjustesBat(ctx) {
      const aj = rascunhoBat[ctx] || (rascunhoBat[ctx] = copiaBat(ajusteDe(ctx)));
      if (!aj?.config) return `<p class="jb-nota">Ainda não li os ajustes desta luta${ctx === 'arena' || ctx === 'abismo' || ctx === 'mundo' ? ' (ela pode estar acima do nível do herói)' : ''}. Toque em ↻.</p>`;
      const c = aj.config, chk = (path, v) => `<input type="checkbox" data-jb-c="${path}"${v ? ' checked' : ''}>`, num = (path, v, max = 100) => `<input type="number" min="0" max="${max}" step="1" data-jb-c="${path}" value="${+v || 0}">`;
      let h = '';
      const pocao = (k, nome, lim) => { if (!c[k]) return; h += `<div class="jb-l"><span>${c[k].item ? `<img class="jb-ic" src="${location.origin}/assets/itens/${esc(c[k].item)}.webp" alt="" style="vertical-align:middle"> ` : ''}${nome}<small>bebe quando ${lim === 'limiarHp' ? 'a vida' : 'a mana'} fica abaixo de</small></span><span>${num(`config.${k}.${lim}`, c[k][lim])}% ${chk(`config.${k}.ativo`, c[k].ativo)}</span></div>`; };
      pocao('pocaoVida', 'Poção de vida', 'limiarHp'); pocao('pocaoForteVida', 'Poção forte de vida', 'limiarHp');
      pocao('pocaoMana', 'Poção de mana', 'limiarMana'); pocao('pocaoForteMana', 'Poção forte de mana', 'limiarMana');
      // cartão de uma magia, como na Automação do jogo: imagem, nome, mana, cadeado e a chave
      const pM = infoBat.p, sabeM = new Set(pM?.magias || []), clsM = String(pM?.classe || '').toLowerCase();
      const cartaoMagia = (linha, rotulo, path, ativo, extra = '') => {
        const todas = MAGIAS_BAT[clsM]?.[linha] || [], minhas = todas.filter((m) => sabeM.has(m[1]));
        const usa = linha === 'ultimate' ? minhas.at(-1) : minhas.find((m) => m[1] === c.estagios?.[linha]) || minhas.at(-1), m = usa || todas[0];
        const trava = !usa && m, nvOk = m && (+pM?.nivel || 0) >= m[3];
        const mana = linha === 'ultimate' ? `Sai sozinha · ${Math.floor((+pM?.manaMax || 0) * 0.3 * 5 / (MANA_CLASSE_BAT[clsM] || 5))} de mana` : m ? `${m[2]} de mana` : '';
        const qual = linha !== 'ultimate' && minhas.length > 1 ? `<select data-jb-c="config.estagios.${linha}">${minhas.map((x) => `<option value="${x[1]}"${x === usa ? ' selected' : ''}>${esc(x[0])} · ${x[2]} de mana</option>`).join('')}</select>` : '';
        return `<div class="jb-l jb-mag${trava ? ' trava' : ''}"><span class="jb-mag-t">${m ? `<img class="jb-mag-ic" src="${location.origin}/assets/magias/${m[1]}.webp" alt="">` : ''}<span><small>${rotulo}</small><b>${m ? esc(m[0]) : rotulo}</b>`
          + `<small>${trava ? (nvOk ? '🔒 aprenda no Ancião, na Cidade' : `🔒 libera no nível ${m[3]}, no Ancião`) : mana}</small>${trava ? '' : extra}${qual}</span></span>`
          + `<label class="jb-chave"><input type="checkbox"${path && !trava ? ` data-jb-c="${path}"` : ''}${ativo && !trava ? ' checked' : ''}${trava || !path ? ' disabled' : ''}><i></i></label></div>`;
      };
      if (c.cura) h += '<div class="jb-sub">Cura</div>' + cartaoMagia('cura', 'Cura', 'config.cura.ativo', c.cura.ativo,
        `<small class="jb-mag-lim">usa quando a vida fica abaixo de ${num('config.cura.limiarHp', c.cura.limiarHp)}%</small>`);
      if (c.ataques?.length) h += '<div class="jb-sub">Quais ataques usar</div><p class="jb-nota">Ligue os que quiser: o jogo escolhe a ordem.</p>';
      for (const [n, at] of (c.ataques || []).entries()) h += cartaoMagia(at.linha, ATAQUES_BAT[at.linha] || at.linha, `config.ataques.${n}.ativo`, at.ativo);
      h += cartaoMagia('ultimate', 'Ultimate', 'config.ultimate.ativo', c.ultimate?.ativo)
        .replace('</span></span><label', `${(infoBat.p?.magias || []).some((x) => /^(furia-do-tita|sentenca|ruina-arcana)-\d$/.test(x)) ? '<small class="jb-mag-lim">Com 2 ou mais monstros com bastante vida; na masmorra e no Abismo, no chefe.</small>' : ''}</span></span><label`);
      if (c.manaMinima) h += `<div class="jb-l"><span>🔒 Mana mínima<small>abaixo disto, só o ataque básico (guarda mana para a cura)</small></span><span>${num('config.manaMinima.valor', c.manaMinima.valor, 100000)} ${chk('config.manaMinima.ativo', c.manaMinima.ativo)}</span></div>`;
      // os frascos de cada luta, com a imagem do jogo: Arena (grandes), Abismo (espectrais) e Chefe do Mundo (do mundo)
      const FRASCOS = { arena: ['pocao-grande-de-vida', 'pocao-grande-de-mana'], abismo: ['frasco-espectral-vida', 'frasco-espectral-mana'], mundo: ['pocao-de-vida-do-mundo', 'pocao-de-mana-do-mundo'] }[ctx];
      const icF = (i) => FRASCOS ? `<img class="jb-ic" src="${location.origin}/assets/itens/${FRASCOS[i]}.webp" alt="" style="vertical-align:middle"> ` : '';
      if (aj.kit) h += `<div class="jb-sub">${FRASCOS ? `<img class="jb-ic" src="${location.origin}/assets/itens/${FRASCOS[0]}.webp" alt="" style="vertical-align:middle"> ` : '🎒 '}Kit (frascos levados para a luta)</div><div class="jb-l"><span>${icF(0)}Frascos de vida</span>${num('kit.vida', aj.kit.vida, 1000)}</div><div class="jb-l"><span>${icF(1)}Frascos de mana</span>${num('kit.mana', aj.kit.mana, 1000)}</div>`
        + (ctx === 'abismo' ? '<p class="jb-nota">No Abismo são 80 frascos divididos entre vida e mana, de 5 em 5.</p>' : '');
      if (aj.postura !== undefined) h += `<div class="jb-l"><span>🛡️ Postura</span><select data-jb-c="postura">${Object.entries(POSTURAS_BAT).map(([k, n]) => `<option value="${k}"${k === aj.postura ? ' selected' : ''}>${n}</option>`).join('')}</select></div>`;
      const onde = { caca: 'salva no jogo: vale para a caça', desafio: 'salva no jogo: vale para masmorras e chefes do Tom', arena: 'fica no bot: vai junto em cada luta da Arena e na inscrição', abismo: 'fica no bot: vai junto em cada descida', mundo: 'salva no jogo como a preparação da semana' }[ctx];
      return h + `<p class="jb-nota">${onde}.</p><div class="jb-acoes"><button type="button" class="botao" data-jb="salvar-aj"${mexendoBat ? ' disabled' : ''}>💾 Salvar</button><button type="button" class="botao botao--secundario" data-jb="descartar-aj">↺ Descartar</button></div>`;
    }
    function renderJanelaBat() {
      if (!janelaBat) return;
      const R = janelaBat.raiz, q = (k) => R.querySelector(`[data-jb="${k}"]`), slot = q('slot'), i = infoBat, cx = (k, v) => `<input type="checkbox" data-jb-o="${k}"${v ? ' checked' : ''}>`;
      const FALAS = { arena: 'Arena: o bot luta por você e escolhe o adversário.', abismo: 'Abismo: o bot desce nas descidas do dia e volta para a caça.', mundo: 'Chefe do Mundo: o bot deixa a sala e a preparação prontas antes da trava.', ajustes: 'Ajustes: poções, cura, magias e kit de cada luta.' };
      q('fala').textContent = msgBat || (i.em ? FALAS[abaBat] : 'Lendo as batalhas…');
      q('lido').textContent = i.em ? `lido às ${new Date(i.em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : '';
      q('ouro').textContent = i.p ? fmt(i.p.ouro) : '—';
      q('retrato').src = location.origin + (abaBat === 'abismo' ? '/assets/cidade/ceifador.webp' : abaBat === 'ajustes' ? '/assets/cidade/anciao.webp' : '/assets/cidade/vigia-da-fenda.webp');
      const abas = { arena: 'Arena', abismo: 'Abismo', mundo: 'Chefe do Mundo', ajustes: 'Ajustes' };
      let h = `<div class="jb-abas">${Object.entries(abas).map(([k, n]) => `<button type="button" class="jb-aba" aria-selected="${k === abaBat}" data-jb-aba="${k}">${icBat(k)}${n}</button>`).join('')}</div>`;
      if (!i.em) h += '<p class="jb-nota">Lendo…</p>';
      else if (abaBat === 'arena') {
        const a = i.arena, st = a?.estado;
        h += st ? `<div class="jb-l"><span>Lutas hoje</span><b>${st.lutasHoje}/${st.lutasPorDia}</b></div><div class="jb-l"><span>Vitórias · derrotas</span><b>${fmt(st.vitorias)} · ${fmt(st.derrotas)}</b></div><div class="jb-l"><span>Inscrito (pode ser desafiado)</span><b>${st.inscrito ? 'sim' : 'não'}</b></div>` : '<p class="jb-nota">Não consegui ler a Arena.</p>';
        if (a?.motivo) h += `<div class="jb-aviso">${esc(a.motivo)}</div>`;
        h += `<div class="jb-sub">🤖 O bot</div><div class="jb-l"><span>Lutar sozinho<small>todas as lutas do dia, uma a cada 10 min</small></span>${cx('arena', batalhas.arena)}</div>`
          + `<div class="jb-l"><span>Adversário</span><select data-jb-o="arenaAlvo">${Object.entries(ALVOS_ARENA).map(([k, n]) => `<option value="${k}"${k === batalhas.arenaAlvo ? ' selected' : ''}>${n}</option>`).join('')}</select></div>`
          + `<div class="jb-l"><span>Ficar inscrito<small>outros heróis desafiam você; a defesa usa os ajustes da Arena</small></span>${cx('arenaInscrever', batalhas.arenaInscrever)}</div>`;
        if (a?.adversarios?.length) {
          const alvo = escolherAdversario(a.adversarios), ordem = [alvo, ...a.adversarios.filter((x) => x !== alvo)].slice(0, 10);
          h += `<div class="jb-sub">Adversários de agora (${a.adversarios.length})</div>` + ordem.map((x) => `<div class="jb-ad${x === alvo ? ' alvo' : ''}"><span>${x === alvo ? '➤ ' : ''}${esc(x.nome)} · ${esc(x.classe)} nv ${x.nivel}</span><span>${fmt(x.pontos)} pts · ${esc(x.liga || '')}</span></div>`).join('');
        }
        h += `<div class="jb-acoes"><button type="button" class="botao" data-jb="lutar"${mexendoBat || !st || a.motivo || st.lutasHoje >= st.lutasPorDia ? ' disabled' : ''}>⚔️ Lutar agora (➤)</button></div>`;
      } else if (abaBat === 'abismo') {
        const ab = i.p?.abismo, nao = podeDescerAbismo();
        h += ab ? `<div class="jb-l"><span>Descidas hoje</span><b>${ab.descidasHoje}/${ab.descidasPorDia}</b></div><div class="jb-l"><span>Próximo andar</span><b>${ab.proximoAndar ?? '—'}</b></div>`
          + (ab.entrada ? `<div class="jb-l"><span>Entrada</span><b>${fmt(ab.entrada.ouro)} ouro · ${fmt(ab.entrada.marcas)} marcas</b></div>` : '') : '';
        h += `<div class="jb-aviso${nao ? '' : ' ok'}">${nao ? 'Agora não desce: ' + esc(nao) : 'Pode descer agora.'}</div>`;
        h += `<div class="jb-sub">🤖 O bot</div><div class="jb-l"><span>Descer sozinho<small>as descidas do dia; depois volta para a caça</small></span>${cx('abismo', batalhas.abismo)}</div>`
          + `<div class="jb-l"><span>Até o andar<small>0 = sem limite</small></span><input type="number" min="0" max="9999" data-jb-o="abismoAteAndar" value="${+batalhas.abismoAteAndar || 0}"></div>`
          + `<div class="jb-l"><span>Guardar ouro<small>não paga a entrada se ficar com menos que isto</small></span><input type="number" min="0" step="1000" data-jb-o="abismoOuroMin" value="${+batalhas.abismoOuroMin || 0}"></div>`
          + `<div class="jb-acoes"><button type="button" class="botao" data-jb="descer"${mexendoBat || nao ? ' disabled' : ''}>🕳️ Descer agora</button></div>`;
      } else if (abaBat === 'mundo') {
        const m = i.mundo;
        if (m?.semana) {
          const quando = (t) => new Date(t).toLocaleString('pt-BR', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
          h += `<div class="jb-l"><span>Chefe da semana</span><b>${esc(m.semana.chefe?.nome || '?')}</b></div><div class="jb-l"><span>Trava da preparação</span><b>${quando(m.semana.trava)}</b></div><div class="jb-l"><span>Luta</span><b>${quando(m.semana.luta)}</b></div>`
            + `<div class="jb-l"><span>Sala</span><b>${m.sala ? `${m.sala.membros?.length || 0}/3 · ${esc((m.sala.membros || []).map((x) => x.nome).join(', '))}` : 'sem sala'}</b></div>`
            + `<div class="jb-l"><span>Preparação</span><b>${m.preparo?.salvo ? `salva · ${POSTURAS_BAT[m.preparo.postura] || m.preparo.postura}` : 'não salva'}</b></div>`;
        } else h += '<p class="jb-nota">Não consegui ler o Chefe do Mundo.</p>';
        if (m?.motivo) h += `<div class="jb-aviso">${esc(m.motivo)}</div>`;
        h += `<div class="jb-sub">🤖 O bot (antes da trava)</div><div class="jb-l"><span>Entrar numa sala<small>com vaga, de preferência sem outro herói da sua classe; sem vaga, cria uma aberta</small></span>${cx('mundoSala', batalhas.mundoSala)}</div>`
          + `<div class="jb-l"><span>Salvar a preparação<small>com os ajustes do Chefe do Mundo (aba Ajustes)</small></span>${cx('mundoPreparo', batalhas.mundoPreparo)}</div>`
          + '<p class="jb-nota">A luta corre sozinha no servidor na hora marcada; o bot só deixa tudo pronto.</p>'
          + `<div class="jb-acoes"><button type="button" class="botao" data-jb="sala"${mexendoBat || !m?.semana || m.motivo || m.sala ? ' disabled' : ''}>🚪 Entrar numa sala</button><button type="button" class="botao" data-jb="preparo"${mexendoBat || !m?.semana || m.motivo ? ' disabled' : ''}>💾 Salvar preparação</button></div>`;
      } else {
        h += `<div class="jb-abas jb-abas--ctx">${Object.entries(CTX_BAT).map(([k, n]) => `<button type="button" class="jb-aba" aria-selected="${k === ctxBat}" data-jb-ctx="${k}">${icBat(k)}${n}</button>`).join('')}</div>` + htmlAjustesBat(ctxBat);
      }
      if (batalhas.log.length) h += '<div class="jb-sub">📜 Últimas</div>' + batalhas.log.slice(0, 8).map((l) => `<div class="jb-log">${new Date(l.em).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })} · ${esc(l.txt)}</div>`).join('');
      const topo = janelaBat.raiz.scrollTop;
      slot.innerHTML = h;
      janelaBat.raiz.scrollTop = topo;
    }
    async function acaoBat(fn, ok) {
      if (mexendoBat) return;
      if (ocupado) { msgBat = 'O bot está ocupado com outra tarefa; tente de novo em instantes.'; return renderJanelaBat(); }
      mexendoBat = true; msgBat = '…'; renderJanelaBat();
      try { await fn(); msgBat = ok ?? 'Feito.'; } catch (e) { msgBat = '❌ ' + e.message; }
      mexendoBat = false;
      await lerBatalhas().catch(() => {}); renderJanelaBat();
    }
    function mudarRascunhoBat(path, v) {
      const aj = rascunhoBat[ctxBat]; if (!aj) return;
      const k = path.split('.'); let o = aj;
      for (const x of k.slice(0, -1)) { if (o[x] == null) { if (x !== 'estagios' && x !== 'ultimate') return; o[x] = {}; } o = o[x]; }
      o[k.at(-1)] = v;
    }
    async function salvarAjustesBat() {
      const ctx = ctxBat, aj = copiaBat(rascunhoBat[ctx]), q = encodeURIComponent(idPersonagem());
      if (!aj?.config) throw new Error('nada para salvar');
      if (ctx === 'caca') await apiBat('PUT', `/personagens/${q}/combate`, aj.config);
      else if (ctx === 'desafio') await apiBat('PUT', `/personagens/${q}/combate/desafio`, aj.config);
      else if (ctx === 'mundo') await salvarPreparoMundo(aj);
      else { batalhas.ajustes[ctx] = aj; persistir(); }
      delete rascunhoBat[ctx];
      if (ctx !== 'mundo') logBat(`🧪 ajustes de ${CTX_BAT[ctx]} salvos`);
    }
    async function abrirJanelaBat() {
      if (janelaBat) { fecharJanelaBat(); return; } // o ícone abre e fecha
      msgBat = ''; rascunhoBat = {};
      const id = 'bot-calibia-janela-batalhas', p = stats.posJanelas?.[id];
      document.getElementById(id)?.remove();
      const raiz = document.createElement('div');
      raiz.id = id;
      raiz.style.cssText = `position:fixed;z-index:2147483647;width:${p?.w || 380}px;max-height:88vh;overflow:auto;overscroll-behavior:contain;resize:horizontal;min-width:280px;container-type:inline-size;border:2px solid #8a6a2f;border-radius:10px;box-shadow:0 6px 20px #0008;left:${p ? Math.max(0, Math.min(p.x, innerWidth - 100)) : Math.max(0, innerWidth - 700)}px;top:${p ? Math.max(0, Math.min(p.y, innerHeight - 40)) : 60}px`;
      raiz.innerHTML = HTML_JANELA_BAT;
      document.body.appendChild(raiz); caberNaTela(raiz);
      janelaBat = { raiz };
      const guardar = () => { (stats.posJanelas ||= {})[id] = { x: raiz.offsetLeft, y: raiz.offsetTop, w: raiz.offsetWidth }; persistir(); };
      raiz.querySelector('[data-jb-arrastar]').addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        const dx = e.clientX - raiz.offsetLeft, dy = e.clientY - raiz.offsetTop;
        const mover = (ev) => { raiz.style.left = Math.max(0, Math.min(ev.clientX - dx, innerWidth - 100)) + 'px'; raiz.style.top = Math.max(0, Math.min(ev.clientY - dy, innerHeight - 40)) + 'px'; };
        const soltar = () => { removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); removeEventListener('pointercancel', soltar); guardar(); caberNaTela(raiz); };
        addEventListener('pointermove', mover); addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
      });
      let t = 0, w0 = raiz.offsetWidth;
      if (window.ResizeObserver) new ResizeObserver(() => { if (Math.abs(raiz.offsetWidth - w0) > 2) { w0 = raiz.offsetWidth; clearTimeout(t); t = setTimeout(guardar, 400); } }).observe(raiz);
      raiz.addEventListener('change', (e) => {
        const o = e.target.closest('[data-jb-o]');
        if (o) {
          const k = o.dataset.jbO;
          batalhas[k] = o.type === 'checkbox' ? o.checked : o.type === 'number' ? Math.max(0, +o.value || 0) : o.value;
          persistir(); ligarBatalhas();
          msgBat = o.type === 'checkbox' ? (o.checked ? '✅ Ligado: o bot cuida disto a cada 10 minutos.' : 'Desligado.') : 'Salvo.';
          return renderJanelaBat();
        }
        const c = e.target.closest('[data-jb-c]');
        if (c) mudarRascunhoBat(c.dataset.jbC, c.type === 'checkbox' ? c.checked : c.type === 'number' ? Math.max(0, Math.round(+c.value || 0)) : c.value);
      });
      raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-jb],[data-jb-aba],[data-jb-ctx]');
        if (!b || b.disabled) return;
        if (b.dataset.jbAba) { abaBat = b.dataset.jbAba; msgBat = ''; raiz.scrollTop = 0; return renderJanelaBat(); }
        if (b.dataset.jbCtx) { ctxBat = b.dataset.jbCtx; msgBat = ''; return renderJanelaBat(); }
        const k = b.dataset.jb;
        if (k === 'fechar') return fecharJanelaBat();
        if (k === 'ler') { msgBat = ''; rascunhoBat = {}; return acaoBat(() => Promise.resolve(), ''); }
        if (k === 'lutar') return acaoBat(() => lutarArena(true), batalhas.log[0]?.txt);
        if (k === 'descer') return acaoBat(() => descerAbismo(true), 'Descendo: acompanhe a luta na tela do jogo.');
        if (k === 'sala') return acaoBat(entrarSalaMundo, 'Pronto.');
        if (k === 'preparo') return acaoBat(() => salvarPreparoMundo(), 'Preparação salva.');
        if (k === 'salvar-aj') return acaoBat(salvarAjustesBat, `Ajustes de ${CTX_BAT[ctxBat]} salvos.`);
        if (k === 'descartar-aj') { delete rascunhoBat[ctxBat]; msgBat = 'Voltou ao que estava salvo.'; return renderJanelaBat(); }
      });
      renderJanelaBat();
      acaoBat(() => Promise.resolve(), '');
      clearInterval(timerBat); timerBat = setInterval(() => { if (!mexendoBat && !Object.keys(rascunhoBat).length) lerBatalhas().then(renderJanelaBat).catch(() => {}); }, 120000);
    }
    function fecharJanelaBat() { clearInterval(timerBat); if (!janelaBat) return; janelaBat.raiz.remove(); janelaBat = null; }
    const atalhoBat = fazAtalho('bot-calibia-batalhas', 'Batalhas: Arena, Abismo, Chefe do Mundo e os ajustes de cada luta (arraste para mudar de lugar)', 'posBatalhas', [() => innerWidth - 80, () => innerHeight - 880], () => abrirJanelaBat());
    atalhoBat.innerHTML = `<img src="${location.origin}${IMG_BAT.batalhas}" alt="" style="position:absolute;inset:5px 6px 14px;width:calc(100% - 12px);height:calc(100% - 19px);object-fit:contain;image-rendering:pixelated">`
      + '<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 9px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Batalhas</span>';
    ligarBatalhas();

    const atalhoGuarda = fazAtalho('bot-calibia-guarda', 'Guarda-roupa: coleções, aparências e o que vestir (arraste para mudar de lugar)', 'posGuarda', [() => innerWidth - 80, () => innerHeight - 810], () => abrirJanelaGuarda());
    atalhoGuarda.innerHTML = `<img src="${IMG_GUARDA}" alt="" style="position:absolute;inset:5px 6px 14px;width:calc(100% - 12px);height:calc(100% - 19px);object-fit:contain;image-rendering:pixelated">`
      + `<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 9px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Guarda</span>`;
    const atalhoChat = fazAtalho('bot-calibia-chat', 'Chat (arraste para mudar de lugar)', 'posChat', [() => innerWidth - 80, () => innerHeight - 600], () => abrirJanelaChat());
    function atualizarAtalhoChat() {
      const n = chatNaoLidas;
      const html = `<img src="${IMG_CHAT}" alt="" style="position:absolute;inset:7px 8px 14px;width:calc(100% - 16px);height:calc(100% - 21px);object-fit:contain;image-rendering:pixelated">`
        + (n ? `<span style="position:absolute;top:2px;right:2px;min-width:16px;height:16px;padding:0 3px;border-radius:8px;background:#c0392b;color:#fff;font:700 10px/16px system-ui,sans-serif;text-align:center;box-sizing:border-box">${n > 99 ? '99+' : n}</span>` : '')
        + `<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Chat</span>`;
      if (atalhoChat.dataset.html !== html) { atalhoChat.dataset.html = html; atalhoChat.innerHTML = html; }
    }
    let janelaChat = null, desenhouChat = '';
    const HTML_JANELA_CHAT = `<style>.jx{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;height:100%;display:flex;flex-direction:column}.jx h3{margin:0 0 6px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move;flex:none}.jx .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.jx .lista{flex:1;min-height:200px;max-height:60vh;overflow-y:auto;padding-right:4px}.jx .m{display:flex;gap:7px;margin-top:6px}.jx .m img.r{flex:none;width:30px;height:30px;border-radius:50%;background:#1a140e;object-fit:cover;border:1px solid #8a6a2f66}.jx .c{flex:1;min-width:0}.jx .l{display:flex;flex-wrap:wrap;align-items:baseline;gap:5px;font-size:11px}.jx .n{font-weight:700;color:#ffd36b;cursor:pointer;font-size:12px}.jx .n.pat{color:#e89cff}.jx .t{opacity:.6}.jx .h{margin-left:auto;opacity:.55}.jx .tx{white-space:pre-wrap;word-break:break-word;background:#3a2c1a66;border-radius:0 8px 8px 8px;padding:3px 7px;margin-top:2px;display:inline-block;max-width:100%}.jx .m.eu{flex-direction:row-reverse}.jx .m.eu .tx{background:#2f5a3a;border-radius:8px 0 8px 8px}.jx .m.eu .l{flex-direction:row-reverse}.jx .m.eu .c{text-align:right}.jx .m.ment .tx{outline:1px solid #ffd36b}.jx form{display:flex;gap:6px;margin-top:8px;flex:none}.jx input{flex:1;min-width:0;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;padding:6px 8px}.jx button.env{border:0;border-radius:6px;background:#c9a04a;color:#2a2118;font-weight:700;padding:0 12px;cursor:pointer}.jx button.env:disabled{opacity:.5}.jx .st{font-size:11px;opacity:.7;margin-top:4px;flex:none}.jx .abas{display:flex;gap:4px;margin-bottom:6px;flex:none}.jx .abas button{flex:1;border:1px solid #8a6a2f;border-radius:6px;background:#1a140e;color:#c9b48a;font:inherit;font-size:12px;padding:4px;cursor:pointer}.jx .abas button.on{background:#3a2c1a;color:#ffd36b;font-weight:700}.jx .an{display:flex;gap:7px;align-items:center;background:#1a140e;border:1px solid #8a6a2f55;border-radius:8px;padding:5px 7px;margin-top:4px}.jx .an img.it{width:34px;height:34px;object-fit:contain;image-rendering:pixelated;flex:none;background:#2a2118;border-radius:6px}.jx .an .lado{font-size:10px;font-weight:700;padding:0 5px;border-radius:4px}.jx .an .lado.venda{background:#2f5a3a;color:#bff5c9}.jx .an .lado.pedido{background:#2f3f6a;color:#c9d8ff}.jx .an .pr{color:#ffd36b;font-weight:700}</style>
      <div class="jx"><h3><span style="display:flex;align-items:center;gap:6px"><img src="${IMG_CHAT}" alt="" style="width:24px;height:24px;object-fit:contain">Chat de todos</span><span><button class="x" data-jx="fixar" title="Fixar a janela neste lugar (ela reabre aqui quando o jogo carrega)">📌</button><button class="x" data-jx="fechar" title="Fechar">✕</button></span></h3><div class="abas" data-jx="abas"><button type="button" data-aba="conversa" class="on">💬 Conversa</button><button type="button" data-aba="anuncios">📢 Anúncios <span data-jx="nanun"></span></button></div><div class="lista" data-jx="lista"><div class="st">abrindo o chat do jogo…</div></div><form data-jx="form"><input data-jx="campo" maxlength="200" placeholder="Escreva para todos..." autocomplete="off"><button class="env" type="submit">Enviar</button></form><div class="st" data-jx="status">Clique num nome para responder com @.</div></div>`;
    async function abrirJanelaChat() {
      if (janelaChat) { janelaChat.win?.focus(); return; }
      janelaChat = await criarJanela('bot-calibia-janela-chat', 380, 560, HTML_JANELA_CHAT, () => { janelaChat = null; soltarChatDoJogo(); }, { naPagina: chatFixo });
      marcarChatFixo();
      chatNaoLidas = 0; desenhouChat = ''; abaChat = 'conversa';
      nomesDoJogo().then(() => { desenhouChat = ''; }); // nomes dos itens dos anúncios
      const q = (k) => janelaChat.raiz.querySelector(`[data-jx="${k}"]`);
      janelaChat.raiz.addEventListener('click', (e) => {
        if (e.target.closest('[data-jx="fechar"]')) return fecharJanelaChat();
        if (e.target.closest('[data-jx="fixar"]')) return alternarChatFixo();
        const ab = e.target.closest('[data-aba]'); if (ab) { abaChat = ab.dataset.aba; for (const b of janelaChat.raiz.querySelectorAll('[data-aba]')) b.classList.toggle('on', b === ab); janelaChat.raiz.querySelector('[data-jx="form"]').style.display = abaChat === 'anuncios' ? 'none' : ''; desenhouChat = ''; renderJanelaChat(); return; }
        const n = e.target.closest('[data-nome]'); if (n) { const c = q('campo'); c.value = `@${n.dataset.nome} ` + c.value.replace(/^@\S+\s*/, ''); c.focus(); }
      });
      q('form').addEventListener('submit', async (e) => {
        e.preventDefault(); const c = q('campo'), botao = janelaChat.raiz.querySelector('.env'); const texto = c.value;
        if (!texto.trim()) return;
        botao.disabled = true; q('status').textContent = 'enviando…';
        const ok = await enviarNoChat(texto);
        if (janelaChat) { botao.disabled = false; if (ok) c.value = ''; q('status').textContent = ok ? 'enviada ✓' : 'não foi — veja o status do bot'; }
      });
      manterChatAberto(); renderJanelaChat();
    }
    function marcarChatFixo() {
      if (!janelaChat) return;
      const r = janelaChat.raiz, b = r.querySelector('[data-jx="fixar"]');
      if (b) { b.style.opacity = chatFixo ? '1' : '.45'; b.title = chatFixo ? 'Fixada: clique para soltar' : 'Fixar a janela neste lugar (ela reabre aqui quando o jogo carrega)'; }
      if (!janelaChat.win) { r.dataset.fixo = chatFixo ? '1' : ''; r.style.resize = chatFixo ? 'none' : 'both'; const h = r.querySelector('h3'); if (h) h.style.cursor = chatFixo ? 'default' : 'move'; }
    }
    async function alternarChatFixo() {
      chatFixo = !chatFixo; persistir();
      if (chatFixo && janelaChat?.win) { fecharJanelaChat(); await abrirJanelaChat(); } // janela própria → presa dentro da página
      marcarChatFixo(); status(chatFixo ? 'chat: janela fixada neste lugar 📌' : 'chat: janela solta');
    }
    if (chatFixo) setTimeout(() => abrirJanelaChat(), 1500); // fixada: reabre no mesmo lugar
    function soltarChatDoJogo() {
      document.getElementById(estiloChat.id)?.remove();
      if (abriuChatDoJogo) { const b = $$('.chat-na-caca__botao').find(visivel); if (b?.getAttribute('aria-pressed') === 'true') b.click(); abriuChatDoJogo = false; }
    }
    function fecharJanelaChat() { if (!janelaChat) return; if (janelaChat.win) janelaChat.win.close(); else janelaChat.raiz.remove(); janelaChat = null; soltarChatDoJogo(); }
    function renderAnunciosNaLista(lista, forcar) {
      const ch = 'a' + anunciosChat.length + (anunciosChat.at(-1)?.id || '') + (chatWsAberto() ? 1 : 0);
      if (!forcar && lista.dataset.ch === ch) return; lista.dataset.ch = ch;
      return renderAnunciosChat(lista, true);
    }
    function atualizarAnunciosMercado() { if (janelaMercado && abaMercado === 'anuncios') { const l = janelaMercado.raiz.querySelector('[data-jm="lista"]'); if (l) renderAnunciosNaLista(l, false); } }
    function renderAnunciosChat(lista, sempre) {
      const chave = 'a' + anunciosChat.length + (anunciosChat.at(-1)?.id || '') + (chatWsAberto() ? 1 : 0); if (!sempre && chave === desenhouChat) return; if (!sempre) desenhouChat = chave;
      const noFim = lista.scrollHeight - lista.scrollTop - lista.clientHeight < 40;
      if (!anunciosChat.length) { lista.innerHTML = `<div class="st">${chatWsAberto() ? 'nenhum anúncio ainda — eles aparecem aqui quando alguém anuncia no chat' : 'os anúncios chegam pela conexão de chat do jogo: vá à aba Caça (ou abra o chat do jogo) uma vez'}</div>`; return; }
      const eu = meuNome();
      lista.innerHTML = anunciosChat.map((m) => {
        const it = m.item || {}, x = msgDoWs({ ...m, tipo: 'conversa', texto: m.texto ?? '' }) || {};
        const base = String(it.item || '').replace(/\+\d+$/, ''), mais = String(it.item || '').match(/\+\d+$/)?.[0] || '';
        const nomeItem = (nomesJogo?.[base] || base.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())) + (mais ? ' ' + mais : '');
        const img = `/assets/itens/${String(it.item || '').replace(/\+\d+$/, '')}.webp`;
        const venda = it.lado === 'venda', q = +it.quantidade || 1;
        return `<div class="m${m.nome === eu ? ' eu' : ''}"><img class="r" src="${esc(urlJogo(x.rosto))}" alt=""><div class="c"><div class="l"><span class="n${m.patrono ? ' pat' : ''}" data-nome="${esc(m.nome)}">${esc(m.nome)}</span><span class="t">${esc(x.nivel || '')}</span><span class="h">${esc(x.hora || '')}</span></div>`
          + `<div class="an" title="${venda ? 'Vende' : 'Procura'} ${esc(nomeItem)} no Mercado"><img class="it" src="${esc(urlJogo(img))}" alt="" onerror="this.style.visibility='hidden'"><div style="min-width:0"><div><span class="lado ${venda ? 'venda' : 'pedido'}">${venda ? 'VENDE' : 'PROCURA'}</span> ${esc(nomeItem)}</div><div><span class="pr">${fmt(+it.preco || 0)} ouro</span> <small style="opacity:.7">${venda ? (q > 1 ? `cada · ${fmt(q)} un.` : '· 1 un.') : `cada · faltam ${fmt(q)}`}</small></div></div></div>`
          + (m.texto ? `<div class="tx">${esc(m.texto)}</div>` : '') + `</div></div>`;
      }).join('');
      if (noFim) lista.scrollTop = lista.scrollHeight;
    }
    function renderJanelaChat() {
      if (!janelaChat) return;
      const lista = janelaChat.raiz.querySelector('[data-jx="lista"]'); if (!lista) return;
      const nAn = janelaChat.raiz.querySelector('[data-jx="nanun"]'); if (nAn) nAn.textContent = anunciosChat.length ? `(${anunciosChat.length})` : '';
      if (abaChat === 'anuncios') { renderAnunciosChat(lista); return; }
      const chave = 'c' + (mensagensChat.length ? mensagensChat[mensagensChat.length - 1].id + mensagensChat.length : ''); if (chave === desenhouChat) return; desenhouChat = chave;
      const noFim = lista.scrollHeight - lista.scrollTop - lista.clientHeight < 40;
      const eu = meuNome(), rx = eu ? new RegExp(`@${eu}\\b`, 'i') : null;
      lista.innerHTML = mensagensChat.map((x) => `<div class="m${x.minha ? ' eu' : ''}${rx && rx.test(x.texto) && !x.minha ? ' ment' : ''}"><img class="r" src="${esc(urlJogo(x.rosto))}" alt=""><div class="c"><div class="l"><span class="n${x.patrono ? ' pat' : ''}" data-nome="${esc(x.nome)}" title="Responder">${esc(x.nome)}</span><span class="t">${esc(x.nivel)}${x.titulo ? ' · ' + esc(x.titulo) : ''}</span><span class="h">${esc(x.hora)}</span></div><div class="tx">${esc(x.texto)}</div></div></div>`).join('') || '<div class="st">sem mensagens ainda — o chat abre quando o herói estiver na tela de caça</div>';
      if (noFim) lista.scrollTop = lista.scrollHeight;
    }

    // ---------- 🛡️ "O bot nunca vende": botão no detalhe do item da Mochila ----------
    const nuncaVender = (nome) => !!nome && CONFIG.espoliosProtegidos.some((x) => x.toLowerCase() === nome.trim().toLowerCase());
    function alternarNuncaVender(nome) {
      const lista = CONFIG.espoliosProtegidos.filter((x) => x.toLowerCase() !== nome.toLowerCase());
      const protegeu = lista.length === CONFIG.espoliosProtegidos.length;
      if (protegeu) lista.push(nome);
      CONFIG.espoliosProtegidos = lista;
      if (JSON.stringify(lista) === JSON.stringify(CONFIG_PADRAO.espoliosProtegidos)) delete configSalva.espoliosProtegidos; else configSalva.espoliosProtegidos = lista;
      persistir(); preencherConfig();
      status(protegeu ? `🛡️ ${nome}: o bot nunca vende` : `${nome}: o bot pode vender de novo`);
    }
    function marcarDetalheItem() {
      for (const d of $$('.detalhe-item').filter(visivel)) {
        const nomeEl = $('.detalhe-item__nome', d); if (!nomeEl) continue;
        const nome = nomeEl.innerText.trim(); if (!nome) continue;
        let b = $('.bc-nunca-vender', d);
        if (!b) {
          b = document.createElement('button'); b.type = 'button'; b.className = 'bc-nunca-vender';
          b.style.cssText = 'display:inline-flex;align-items:center;gap:4px;margin:4px 0;padding:2px 8px;border-radius:8px;border:1px solid #8a6a2f;font:600 12px system-ui,sans-serif;cursor:pointer';
          b.addEventListener('click', (e) => { e.stopPropagation(); alternarNuncaVender(b.dataset.nome); marcarDetalheItem(); });
          nomeEl.after(b);
        }
        const on = nuncaVender(nome);
        if (b.dataset.nome === nome && b.dataset.on === String(on)) continue;
        b.dataset.nome = nome; b.dataset.on = String(on);
        b.textContent = on ? '🛡️ O bot nunca vende' : '🛡️ Bot pode vender';
        b.title = on ? 'Clique para o bot poder vender de novo' : 'Clique para o bot nunca vender este item (nem no Mercado, nem no Ferreiro)';
        b.style.background = on ? '#2f6b2f' : '#2a2118'; b.style.color = on ? '#fff' : '#c9b48a';
      }
    }

    // ---------- ☕ Pedido de doação (Pix) — aparece de hora em hora ----------
    const PIX_COPIA_E_COLA = '00020126580014br.gov.bcb.pix0136f196b377-9bec-4b13-ac38-20eba505eef7520400005303986540568.005802BR5917ALBERTO RODRIGUES6009SAO PAULO62070503***630416F8';
    const PIX_CHAVE = 'f196b377-9bec-4b13-ac38-20eba505eef7';
    const PIX_QR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 49" shape-rendering="crispEdges" style="width:180px;height:180px;display:block;margin:8px auto;border-radius:6px"><rect width="49" height="49" fill="#fff"/><path fill="#000" d="M2 2h7v1h-7zM11 2h1v1h-1zM15 2h2v1h-2zM21 2h1v1h-1zM23 2h2v1h-2zM29 2h4v1h-4zM35 2h1v1h-1zM38 2h1v1h-1zM40 2h7v1h-7zM2 3h1v1h-1zM8 3h1v1h-1zM15 3h2v1h-2zM18 3h2v1h-2zM21 3h1v1h-1zM23 3h1v1h-1zM26 3h1v1h-1zM29 3h1v1h-1zM33 3h1v1h-1zM35 3h1v1h-1zM37 3h1v1h-1zM40 3h1v1h-1zM46 3h1v1h-1zM2 4h1v1h-1zM4 4h3v1h-3zM8 4h1v1h-1zM10 4h1v1h-1zM12 4h2v1h-2zM15 4h7v1h-7zM23 4h1v1h-1zM28 4h3v1h-3zM32 4h4v1h-4zM37 4h1v1h-1zM40 4h1v1h-1zM42 4h3v1h-3zM46 4h1v1h-1zM2 5h1v1h-1zM4 5h3v1h-3zM8 5h1v1h-1zM10 5h4v1h-4zM15 5h1v1h-1zM17 5h3v1h-3zM21 5h4v1h-4zM26 5h2v1h-2zM29 5h1v1h-1zM31 5h1v1h-1zM37 5h2v1h-2zM40 5h1v1h-1zM42 5h3v1h-3zM46 5h1v1h-1zM2 6h1v1h-1zM4 6h3v1h-3zM8 6h1v1h-1zM10 6h3v1h-3zM15 6h1v1h-1zM18 6h1v1h-1zM22 6h7v1h-7zM30 6h1v1h-1zM32 6h1v1h-1zM34 6h1v1h-1zM36 6h3v1h-3zM40 6h1v1h-1zM42 6h3v1h-3zM46 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h4v1h-4zM19 7h2v1h-2zM22 7h1v1h-1zM26 7h2v1h-2zM29 7h1v1h-1zM40 7h1v1h-1zM46 7h1v1h-1zM2 8h7v1h-7zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM20 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM38 8h1v1h-1zM40 8h7v1h-7zM10 9h2v1h-2zM14 9h1v1h-1zM16 9h1v1h-1zM18 9h1v1h-1zM22 9h1v1h-1zM26 9h2v1h-2zM30 9h1v1h-1zM32 9h1v1h-1zM34 9h1v1h-1zM2 10h1v1h-1zM4 10h5v1h-5zM12 10h1v1h-1zM17 10h1v1h-1zM22 10h5v1h-5zM28 10h1v1h-1zM31 10h1v1h-1zM34 10h1v1h-1zM38 10h1v1h-1zM40 10h5v1h-5zM4 11h4v1h-4zM9 11h3v1h-3zM22 11h1v1h-1zM24 11h1v1h-1zM26 11h1v1h-1zM30 11h1v1h-1zM34 11h2v1h-2zM38 11h1v1h-1zM41 11h1v1h-1zM43 11h4v1h-4zM3 12h3v1h-3zM7 12h3v1h-3zM11 12h1v1h-1zM13 12h1v1h-1zM15 12h2v1h-2zM18 12h1v1h-1zM20 12h1v1h-1zM22 12h2v1h-2zM26 12h1v1h-1zM28 12h1v1h-1zM30 12h1v1h-1zM32 12h3v1h-3zM36 12h1v1h-1zM38 12h4v1h-4zM3 13h2v1h-2zM6 13h1v1h-1zM9 13h1v1h-1zM12 13h7v1h-7zM20 13h2v1h-2zM26 13h4v1h-4zM31 13h2v1h-2zM34 13h1v1h-1zM38 13h2v1h-2zM43 13h2v1h-2zM6 14h1v1h-1zM8 14h2v1h-2zM11 14h3v1h-3zM15 14h2v1h-2zM20 14h1v1h-1zM23 14h1v1h-1zM25 14h1v1h-1zM27 14h1v1h-1zM29 14h3v1h-3zM33 14h1v1h-1zM36 14h2v1h-2zM40 14h2v1h-2zM2 15h2v1h-2zM6 15h2v1h-2zM9 15h2v1h-2zM13 15h2v1h-2zM16 15h1v1h-1zM18 15h2v1h-2zM23 15h2v1h-2zM26 15h2v1h-2zM29 15h3v1h-3zM33 15h1v1h-1zM35 15h1v1h-1zM38 15h2v1h-2zM44 15h3v1h-3zM2 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM12 16h5v1h-5zM20 16h2v1h-2zM23 16h1v1h-1zM25 16h1v1h-1zM28 16h1v1h-1zM31 16h3v1h-3zM35 16h3v1h-3zM40 16h1v1h-1zM42 16h1v1h-1zM44 16h1v1h-1zM2 17h2v1h-2zM5 17h3v1h-3zM10 17h4v1h-4zM16 17h3v1h-3zM21 17h1v1h-1zM23 17h2v1h-2zM29 17h2v1h-2zM32 17h8v1h-8zM41 17h2v1h-2zM44 17h1v1h-1zM46 17h1v1h-1zM5 18h1v1h-1zM7 18h4v1h-4zM12 18h2v1h-2zM15 18h2v1h-2zM18 18h4v1h-4zM23 18h1v1h-1zM26 18h1v1h-1zM35 18h3v1h-3zM40 18h1v1h-1zM43 18h1v1h-1zM45 18h1v1h-1zM2 19h1v1h-1zM4 19h2v1h-2zM9 19h2v1h-2zM12 19h1v1h-1zM14 19h1v1h-1zM18 19h1v1h-1zM24 19h2v1h-2zM28 19h1v1h-1zM30 19h4v1h-4zM35 19h1v1h-1zM38 19h1v1h-1zM45 19h2v1h-2zM3 20h1v1h-1zM5 20h2v1h-2zM8 20h2v1h-2zM14 20h4v1h-4zM20 20h1v1h-1zM22 20h3v1h-3zM26 20h1v1h-1zM28 20h1v1h-1zM31 20h1v1h-1zM35 20h1v1h-1zM39 20h1v1h-1zM43 20h2v1h-2zM7 21h1v1h-1zM11 21h3v1h-3zM15 21h1v1h-1zM17 21h1v1h-1zM21 21h1v1h-1zM25 21h1v1h-1zM28 21h1v1h-1zM30 21h2v1h-2zM33 21h3v1h-3zM37 21h3v1h-3zM42 21h1v1h-1zM45 21h1v1h-1zM3 22h1v1h-1zM6 22h6v1h-6zM15 22h2v1h-2zM18 22h1v1h-1zM22 22h5v1h-5zM29 22h1v1h-1zM31 22h3v1h-3zM35 22h1v1h-1zM38 22h6v1h-6zM45 22h1v1h-1zM2 23h5v1h-5zM10 23h1v1h-1zM12 23h1v1h-1zM15 23h1v1h-1zM18 23h3v1h-3zM22 23h1v1h-1zM26 23h3v1h-3zM32 23h2v1h-2zM35 23h1v1h-1zM38 23h1v1h-1zM42 23h1v1h-1zM44 23h3v1h-3zM5 24h2v1h-2zM8 24h1v1h-1zM10 24h3v1h-3zM14 24h2v1h-2zM17 24h1v1h-1zM22 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM28 24h2v1h-2zM31 24h1v1h-1zM35 24h1v1h-1zM38 24h1v1h-1zM40 24h1v1h-1zM42 24h1v1h-1zM44 24h1v1h-1zM2 25h1v1h-1zM5 25h2v1h-2zM10 25h1v1h-1zM12 25h1v1h-1zM14 25h1v1h-1zM22 25h1v1h-1zM26 25h5v1h-5zM32 25h1v1h-1zM35 25h4v1h-4zM42 25h1v1h-1zM44 25h3v1h-3zM2 26h1v1h-1zM4 26h1v1h-1zM6 26h5v1h-5zM12 26h2v1h-2zM15 26h1v1h-1zM17 26h3v1h-3zM21 26h6v1h-6zM28 26h1v1h-1zM31 26h1v1h-1zM34 26h2v1h-2zM38 26h6v1h-6zM5 27h2v1h-2zM9 27h4v1h-4zM15 27h4v1h-4zM20 27h3v1h-3zM24 27h1v1h-1zM26 27h2v1h-2zM30 27h1v1h-1zM33 27h1v1h-1zM35 27h1v1h-1zM39 27h1v1h-1zM41 27h1v1h-1zM43 27h4v1h-4zM4 28h1v1h-1zM6 28h4v1h-4zM11 28h1v1h-1zM14 28h1v1h-1zM16 28h1v1h-1zM22 28h1v1h-1zM24 28h1v1h-1zM28 28h1v1h-1zM32 28h1v1h-1zM34 28h1v1h-1zM36 28h1v1h-1zM39 28h2v1h-2zM2 29h1v1h-1zM4 29h3v1h-3zM15 29h1v1h-1zM17 29h2v1h-2zM25 29h2v1h-2zM31 29h2v1h-2zM34 29h1v1h-1zM36 29h2v1h-2zM39 29h1v1h-1zM41 29h2v1h-2zM44 29h3v1h-3zM2 30h4v1h-4zM7 30h2v1h-2zM10 30h1v1h-1zM13 30h1v1h-1zM15 30h1v1h-1zM17 30h3v1h-3zM21 30h1v1h-1zM23 30h1v1h-1zM25 30h1v1h-1zM27 30h1v1h-1zM29 30h1v1h-1zM31 30h3v1h-3zM37 30h2v1h-2zM42 30h2v1h-2zM2 31h3v1h-3zM11 31h3v1h-3zM15 31h2v1h-2zM18 31h3v1h-3zM22 31h1v1h-1zM24 31h1v1h-1zM26 31h2v1h-2zM29 31h1v1h-1zM34 31h2v1h-2zM37 31h3v1h-3zM41 31h1v1h-1zM43 31h2v1h-2zM46 31h1v1h-1zM2 32h2v1h-2zM5 32h4v1h-4zM10 32h1v1h-1zM13 32h1v1h-1zM23 32h1v1h-1zM25 32h2v1h-2zM28 32h1v1h-1zM30 32h2v1h-2zM36 32h2v1h-2zM41 32h4v1h-4zM46 32h1v1h-1zM2 33h1v1h-1zM4 33h3v1h-3zM14 33h4v1h-4zM24 33h2v1h-2zM27 33h1v1h-1zM30 33h1v1h-1zM32 33h4v1h-4zM37 33h5v1h-5zM43 33h3v1h-3zM2 34h1v1h-1zM6 34h1v1h-1zM8 34h3v1h-3zM13 34h1v1h-1zM15 34h1v1h-1zM17 34h1v1h-1zM19 34h2v1h-2zM22 34h2v1h-2zM25 34h3v1h-3zM30 34h1v1h-1zM35 34h1v1h-1zM41 34h1v1h-1zM2 35h1v1h-1zM5 35h3v1h-3zM11 35h2v1h-2zM14 35h3v1h-3zM18 35h3v1h-3zM22 35h5v1h-5zM28 35h1v1h-1zM32 35h1v1h-1zM35 35h1v1h-1zM37 35h2v1h-2zM40 35h1v1h-1zM42 35h2v1h-2zM45 35h2v1h-2zM6 36h1v1h-1zM8 36h5v1h-5zM14 36h2v1h-2zM17 36h1v1h-1zM20 36h1v1h-1zM23 36h3v1h-3zM28 36h2v1h-2zM35 36h1v1h-1zM41 36h2v1h-2zM3 37h4v1h-4zM10 37h5v1h-5zM17 37h4v1h-4zM22 37h2v1h-2zM26 37h1v1h-1zM30 37h4v1h-4zM35 37h7v1h-7zM44 37h2v1h-2zM2 38h1v1h-1zM5 38h2v1h-2zM8 38h2v1h-2zM11 38h1v1h-1zM13 38h2v1h-2zM17 38h1v1h-1zM21 38h7v1h-7zM29 38h1v1h-1zM32 38h3v1h-3zM38 38h5v1h-5zM10 39h2v1h-2zM14 39h1v1h-1zM16 39h1v1h-1zM18 39h1v1h-1zM20 39h3v1h-3zM26 39h1v1h-1zM29 39h4v1h-4zM34 39h3v1h-3zM38 39h1v1h-1zM42 39h1v1h-1zM44 39h3v1h-3zM2 40h7v1h-7zM11 40h5v1h-5zM17 40h3v1h-3zM21 40h2v1h-2zM24 40h1v1h-1zM26 40h2v1h-2zM29 40h1v1h-1zM33 40h2v1h-2zM37 40h2v1h-2zM40 40h1v1h-1zM42 40h1v1h-1zM44 40h1v1h-1zM2 41h1v1h-1zM8 41h1v1h-1zM10 41h1v1h-1zM13 41h1v1h-1zM16 41h4v1h-4zM22 41h1v1h-1zM26 41h1v1h-1zM29 41h2v1h-2zM35 41h1v1h-1zM38 41h1v1h-1zM42 41h1v1h-1zM44 41h2v1h-2zM2 42h1v1h-1zM4 42h3v1h-3zM8 42h1v1h-1zM10 42h1v1h-1zM12 42h6v1h-6zM20 42h1v1h-1zM22 42h5v1h-5zM28 42h1v1h-1zM32 42h2v1h-2zM35 42h1v1h-1zM38 42h6v1h-6zM2 43h1v1h-1zM4 43h3v1h-3zM8 43h1v1h-1zM10 43h9v1h-9zM22 43h3v1h-3zM26 43h2v1h-2zM29 43h2v1h-2zM32 43h1v1h-1zM35 43h1v1h-1zM41 43h2v1h-2zM44 43h1v1h-1zM2 44h1v1h-1zM4 44h3v1h-3zM8 44h1v1h-1zM10 44h1v1h-1zM12 44h1v1h-1zM16 44h4v1h-4zM23 44h1v1h-1zM26 44h1v1h-1zM28 44h1v1h-1zM30 44h1v1h-1zM34 44h1v1h-1zM36 44h1v1h-1zM43 44h3v1h-3zM2 45h1v1h-1zM8 45h1v1h-1zM11 45h1v1h-1zM15 45h1v1h-1zM18 45h1v1h-1zM22 45h2v1h-2zM25 45h1v1h-1zM30 45h1v1h-1zM34 45h3v1h-3zM38 45h2v1h-2zM44 45h1v1h-1zM2 46h7v1h-7zM10 46h1v1h-1zM13 46h1v1h-1zM16 46h2v1h-2zM21 46h1v1h-1zM23 46h1v1h-1zM26 46h3v1h-3zM32 46h2v1h-2zM37 46h1v1h-1zM39 46h1v1h-1zM43 46h1v1h-1zM45 46h1v1h-1z"/></svg>';
    const CHAVE_DOACAO = 'botCalibia.doacao';
    let avisoDoacao = null;
    function lerDoacao() { try { return +localStorage.getItem(CHAVE_DOACAO) || 0; } catch { return 0; } }
    function gravarDoacao(t) { try { localStorage.setItem(CHAVE_DOACAO, String(t)); } catch {} }
    if (!lerDoacao()) gravarDoacao(Date.now()); // primeira vez: só daqui a 1 h
    function fecharDoacao() { avisoDoacao?.remove(); avisoDoacao = null; }
    function mostrarDoacao() {
      if (avisoDoacao) return;
      gravarDoacao(Date.now());
      const d = document.createElement('div');
      d.id = 'bot-calibia-doacao';
      d.style.cssText = 'position:fixed;z-index:2147483647;left:50%;top:50%;transform:translate(-50%,-50%);width:300px;padding:14px 16px;background:#2a2118;color:#f3e6c8;border:2px solid #c9a24a;border-radius:12px;box-shadow:0 10px 40px #000c;font:14px/1.4 system-ui,sans-serif;text-align:center';
      d.innerHTML = '<div style="font-weight:700;font-size:16px;color:#f5c542">☕ Gostou do Bot Calibia?</div>'
        + '<div style="margin-top:6px">O bot é gratuito e feito nas horas vagas. Se ele te ajuda, considere uma doação de <b>R$ 68,00</b> via <b>Pix</b>. Isso ajuda a manter as atualizações. 💛</div>'
        + PIX_QR
        + '<button data-dz="copiar" style="width:100%;padding:7px;border:0;border-radius:8px;background:#3c8d3c;color:#fff;font-weight:700;cursor:pointer">📋 Copiar Pix de R$ 68,00 (copia e cola)</button>'
        + `<div style="margin-top:6px;font-size:11px;color:#c9b48a;word-break:break-all">Chave Pix: ${PIX_CHAVE}</div>`
        + '<div data-dz="msg" style="min-height:16px;font-size:12px;color:#8fd18f;margin-top:4px"></div>'
        + '<button data-dz="fechar" style="margin-top:4px;padding:5px 14px;border:1px solid #8a6a2f;border-radius:8px;background:transparent;color:#c9b48a;cursor:pointer">Agora não</button>';
      d.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-dz]'); if (!b) return;
        if (b.dataset.dz === 'fechar') return fecharDoacao();
        if (b.dataset.dz === 'copiar') {
          let ok = false;
          try { await navigator.clipboard.writeText(PIX_COPIA_E_COLA); ok = true; } catch {
            const t = document.createElement('textarea'); t.value = PIX_COPIA_E_COLA; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch {} t.remove();
          }
          d.querySelector('[data-dz="msg"]').textContent = ok ? 'Copiado! Cole no app do seu banco em Pix → Copia e Cola. Obrigado! 🙏' : 'Não consegui copiar — use o QR Code ou a chave acima.';
        }
      });
      document.body.appendChild(d);
      avisoDoacao = d;
    }
    function verDoacao() { if (CONFIG.pedirDoacao && !avisoDoacao && Date.now() - lerDoacao() >= 60 * 60000) mostrarDoacao(); }

    // ---------- 🤝 Convite: adicionar Skavazza (criador do bot) como amigo — uma vez por dia, até virar amigo ----------
    // Usa a lista de amigos do jogo (GET /amigos) e o mesmo pedido do botão "Adicionar" do jogo (POST /amigos {nome}).
    const AMIGO_DO_BOT = 'Skavazza';
    const CHAVE_AMIZADE = `botCalibia.amizade:${NOME_HEROI || '?'}`;
    let avisoAmizade = null, conferindoAmizade = false;
    function lerAmizade() { try { return JSON.parse(localStorage.getItem(CHAVE_AMIZADE)) || {}; } catch { return {}; } }
    function gravarAmizade(o) { try { localStorage.setItem(CHAVE_AMIZADE, JSON.stringify({ ...lerAmizade(), ...o })); } catch {} }
    if (!lerAmizade().ultimo) gravarAmizade({ ultimo: Date.now() - 24 * 3600000 + 30 * 60000 }); // primeira vez: daqui a 30 min
    function fecharAmizade() { avisoAmizade?.remove(); avisoAmizade = null; }
    async function jaEhAmigo() {
      const id = idPersonagem(); if (!id) return null;
      const j = await lerJson(`/api/v1/amigos?personagem=${encodeURIComponent(id)}`).catch(() => null);
      if (!Array.isArray(j?.lista)) return null;
      return j.lista.some((a) => (a.nome || '').toLowerCase() === AMIGO_DO_BOT.toLowerCase());
    }
    function mostrarAmizade() {
      if (avisoAmizade) return;
      gravarAmizade({ ultimo: Date.now() });
      const d = document.createElement('div');
      d.id = 'bot-calibia-amizade';
      d.style.cssText = 'position:fixed;z-index:2147483647;left:50%;top:50%;transform:translate(-50%,-50%);width:300px;padding:14px 16px;background:#2a2118;color:#f3e6c8;border:2px solid #c9a24a;border-radius:12px;box-shadow:0 10px 40px #000c;font:14px/1.4 system-ui,sans-serif;text-align:center';
      d.innerHTML = '<div style="font-weight:700;font-size:16px;color:#f5c542">🤝 Vamos ser amigos no jogo?</div>'
        + `<div style="margin-top:6px">Adicione o <b>${AMIGO_DO_BOT}</b>, criador do Bot Calibia, à sua lista de amigos. Assim dá para trocar <b>presentes</b> no jogo, e é uma forma de apoiar o bot. 🎁</div>`
        + `<button data-am="adicionar" style="width:100%;margin-top:10px;padding:7px;border:0;border-radius:8px;background:#3c8d3c;color:#fff;font-weight:700;cursor:pointer">➕ Adicionar ${AMIGO_DO_BOT} como amigo</button>`
        + `<button data-am="presente" style="width:100%;margin-top:6px;padding:7px;border:0;border-radius:8px;background:#8a5a1f;color:#fff;font-weight:700;cursor:pointer">🎁 Doar presente para ${AMIGO_DO_BOT}</button>`
        + '<div data-am="msg" style="min-height:16px;font-size:12px;color:#8fd18f;margin-top:4px"></div>'
        + '<button data-am="fechar" style="margin-top:4px;padding:5px 14px;border:1px solid #8a6a2f;border-radius:8px;background:transparent;color:#c9b48a;cursor:pointer">Agora não</button>';
      d.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-am]'); if (!b) return;
        if (b.dataset.am === 'fechar') return fecharAmizade();
        if (b.dataset.am === 'presente') { fecharAmizade(); return abrirPresente(); }
        if (b.dataset.am !== 'adicionar' || b.disabled) return;
        const msg = d.querySelector('[data-am="msg"]');
        b.disabled = true; msg.style.color = '#c9b48a'; msg.textContent = 'Adicionando…';
        let ok = false, erro = '';
        try {
          const r = await fetch('/api/v1/amigos', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: AMIGO_DO_BOT }) });
          const j = await r.json().catch(() => null);
          ok = r.ok; erro = j?.error?.message || '';
          if (!ok && (await jaEhAmigo())) ok = true;          // já era amigo
        } catch { erro = 'Sem conexão com o servidor.'; }
        if (ok) {
          gravarAmizade({ feito: true });
          msg.style.color = '#8fd18f'; msg.textContent = `Pronto! ${AMIGO_DO_BOT} está na sua lista de amigos. Obrigado! 🙏`;
          b.textContent = '✓ Adicionado'; setTimeout(fecharAmizade, 4000);
        } else {
          b.disabled = false;
          msg.style.color = '#e0a06a'; msg.textContent = `Não deu para adicionar${erro ? `: ${erro}` : ''}. Tente pela lista de amigos do jogo, com o nome ${AMIGO_DO_BOT}.`;
        }
      });
      document.body.appendChild(d);
      avisoAmizade = d;
    }
    // 🎁 Doar presente: abre Loja → Presentear com o Skavazza já procurado. Você escolhe o presente e confirma no jogo;
    // enquanto essa tela estiver aberta (até 15 min), o bot não roda tarefas que trocam de tela.
    function esperandoPresente() {
      if (!presenteAte) return false;
      const agora = Date.now();
      const naTela = visivel($('input[aria-label="Nome do personagem"]')) || /Escolha o presente|ainda dá para mandar \d+ presente/i.test(textoTela());
      if (naTela && agora - presenteDesde < 15 * 60000) presenteAte = Math.max(presenteAte, agora + 30000);
      if (agora < presenteAte) return true;
      presenteAte = 0; status('🎁 presente: o bot voltou às tarefas');
      return false;
    }
    async function abrirPresente() {
      presenteDesde = Date.now(); presenteAte = presenteDesde + 60000;
      status(`🎁 abrindo o presente para ${AMIGO_DO_BOT}…`);
      try {
        if (ocupado) await esperar(() => !ocupado, 30000);
        gv('aba-loja')?.click();
        const card = await esperar(() => clicavel(gv('servico-loja-presentear')) && gv('servico-loja-presentear'), 6000);
        if (!card) throw new Error('a Loja não abriu');
        const campo = () => { const i = $('input[aria-label="Nome do personagem"]'); return visivel(i) && i; };
        let inp = null;
        for (let i = 0; i < 3 && !inp; i++) {                // a Loja acabou de abrir: o 1º clique às vezes se perde
          await sleep(800);
          const c = gv('servico-loja-presentear'); if (clicavel(c)) c.click();
          inp = await esperar(campo, 3000);
        }
        if (!inp) throw new Error('a tela de presentear não abriu');
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(inp, AMIGO_DO_BOT);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        await sleep(300);
        if (inp.form?.requestSubmit) inp.form.requestSubmit(); else $$('button', inp.form || document).find((b) => /^Procurar$/i.test(b.innerText.trim()))?.click();
        status(`🎁 escolha o presente para ${AMIGO_DO_BOT} e confirme na Loja — o bot espera`);
      } catch (e) {
        status(`🎁 não consegui abrir o presente (${e.message}): vá em Loja → Presentear e procure ${AMIGO_DO_BOT}`);
      }
    }
    function verAmizade() {
      if (!CONFIG.pedirAmizade || avisoAmizade || avisoDoacao || conferindoAmizade) return;
      if (NOME_HEROI.toLowerCase() === AMIGO_DO_BOT.toLowerCase()) return;   // a própria conta do criador
      const a = lerAmizade();
      if (a.feito || Date.now() - (a.ultimo || 0) < 24 * 3600000) return;
      conferindoAmizade = true;
      jaEhAmigo().then((amigo) => {
        if (amigo) gravarAmizade({ feito: true });
        else if (amigo === false) mostrarAmizade();
        else gravarAmizade({ ultimo: Date.now() - 24 * 3600000 + 10 * 60000 }); // não deu para conferir: tenta em 10 min
      }).finally(() => { conferindoAmizade = false; });
    }

    // ---------- 🧙 Skins do herói: troca o desenho do seu herói (cena, retrato, tela do Herói) só na sua tela ----------
    // As skins ficam no repositório (skins/skins.json + imagens): uma skin nova aparece aqui sem atualizar o bot.
    const SKINS_BASE = 'https://raw.githubusercontent.com/skavazza/bot_calibia/main/';
    let skins = []; // chega do GitHub (skins/skins.json)
    const urlSkin = (p) => (/^(https?:|data:)/.test(p) ? p : SKINS_BASE + p);
    function carregarSkins() {
      if (typeof fetch !== 'function') return;
    fetch(SKINS_BASE + 'skins/skins.json?t=' + Math.floor(Date.now() / 600000)).then((r) => r.json())
        .then((l) => { if (Array.isArray(l) && l.length) { skins = l.filter((s) => s && s.id && s.corpo); desenhouSkins = ''; renderJanelaSkins(); } }).catch(() => {});
    }
    carregarSkins();
    let baseHeroi = '';
    function skinEscolhida() {
      const ij = imagemJogo('heroi'); if (ij) return { id: 'jogo', nome: 'Imagem do jogo', corpo: location.origin + ij, virar: virarImg('heroi') };
      let v = CONFIG.skinHeroi;
        if (v === 'original' || v === 'auto') return null; // 'auto' era o padrão antigo
        return skins.find((s) => s.id === v) || null;
    }
    function escolherSkin(id) {
      CONFIG.skinHeroi = id;
      if (id === CONFIG_PADRAO.skinHeroi) delete configSalva.skinHeroi; else configSalva.skinHeroi = id;
      persistir(); aplicarSkin(); desenhouSkins = ''; renderJanelaSkins(); atualizarAtalhoSkins();
      const s = skinEscolhida(); status(`skin do herói: ${s ? s.nome : 'original do jogo'}`);
    }
    function aplicarSkin() {
      const sk = skinEscolhida();
      const imgs = $$('img[src*="/assets/herois/"], img[data-bc-src]').filter((i) => !i.closest('[id^="bot-calibia"]')); // as janelas do bot mostram o original
      const rosto = $('.cabecalho img[src*="/assets/herois/"], .cabecalho img[data-bc-src]');
      const m = (rosto?.dataset.bcSrc || rosto?.getAttribute('src') || '').match(/\/assets\/herois\/([^/?]+?)-rosto\.webp/);
      if (m) baseHeroi = m[1];
      if (!sk) { for (const i of imgs) if (i.dataset.bcSrc) { i.src = i.dataset.bcSrc; delete i.dataset.bcSrc; i.style.objectFit = ''; i.style.transform = ''; } return; }
      if (!baseHeroi) return;
      const corpo = urlSkin(sk.corpo), cara = urlSkin(sk.rosto || sk.corpo);
      for (const i of imgs) {
        const atual = i.getAttribute('src') || '';
        if (atual.includes('/assets/herois/')) i.dataset.bcSrc = atual; // o jogo trocou a imagem: guarda a nova original
        const arq = ((i.dataset.bcSrc || '').match(/\/assets\/herois\/([^/?]+)\.webp/) || [])[1];
        const nova = arq === baseHeroi ? corpo : arq === baseHeroi + '-rosto' ? cara : null;
        if (!nova) { if (!atual.includes('/assets/herois/') && i.dataset.bcSrc) { i.src = i.dataset.bcSrc; delete i.dataset.bcSrc; i.style.transform = ''; } continue; }
        if (atual !== nova) { i.src = nova; i.style.objectFit = 'contain'; }
        const k = nova === corpo && +sk.escala > 0 ? +sk.escala : 1; // skins com efeitos/círculo: aumenta para o herói ficar do tamanho do original
        const tr = [k !== 1 ? `scale(${k})` : '', sk.virar ? 'scaleX(-1)' : ''].filter(Boolean).join(' '); // imagem do jogo virada para o outro lado: espelha
        if (i.style.transform !== tr) { i.style.transform = tr; i.style.transformOrigin = '50% 100%'; }
      }
    }
    const atalhoSkins = fazAtalho('bot-calibia-skins', 'Skins do herói (arraste para mudar de lugar)', 'posSkins', [() => innerWidth - 80, () => innerHeight - 670], () => abrirJanelaSkins());
    atalhoSkins.style.display = 'none'; // as Skins agora ficam no Guarda-roupa (aba "Só na minha tela")
    function atualizarAtalhoSkins() {
      const s = skinEscolhida();
      const img = s ? urlSkin(s.rosto || s.corpo) : (baseHeroi ? `${location.origin}/assets/herois/${baseHeroi}-rosto.webp` : '');
      const html = (img ? `<img src="${esc(img)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` : '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:26px">🧙</span>')
        + '<span style="position:absolute;left:0;right:0;bottom:2px;text-align:center;font:700 10px system-ui,sans-serif;color:#ffd36b;text-shadow:0 1px 2px #000,0 0 3px #000">Skins</span>';
      if (atalhoSkins.dataset.html !== html) { atalhoSkins.dataset.html = html; atalhoSkins.innerHTML = html; }
    }
    // ---------- 💍 Anel, amuleto, brincos, talismã, bracelete e cinto só na sua tela ----------
    // Escolhidos na janela Skins, aparecem nos lugares do anel e do amuleto da tela do Herói, como se estivessem
    // equipados. Não mudam nada no jogo: os outros jogadores e o servidor continuam com o que está equipado de verdade.
    const LUGARES_JOIA = { anel: 'Anel', amuleto: 'Amuleto', brincos: 'Brincos', talisma: 'Talismã', bracelete: 'Bracelete', cinto: 'Cinto' };
    const EXTRAS_JOIA = ['brincos', 'talisma', 'bracelete', 'cinto']; // a ordem dos 4 lugares extras da tela do Herói (painel-equipamento__extra--0…3)
    function joiasDoJogo(lugar) {
      const R = fichaJogo?.R || {};
      return Object.entries(R).filter(([k, d]) => d?.slot === lugar && !d.melhoria && !d.base && !/-(selado|tom)$/.test(k)).map(([id, d]) => ({ id, nome: d.nome || id, nivel: d.nivel ?? 1, tom: !!d.exclusivo?.recompensa })).sort((a, b) => a.nivel - b.nivel);
    }
    function atributosJoia(id) { // os atributos como o jogo monta (a mesma função da ficha do item), em texto curto
      const def = fichaJogo?.R?.[id]; if (!def || typeof fichaJogo.tz !== 'function') return [];
      let l; try { l = fichaJogo.tz(def, undefined, estadoJogo?.personagem?.nivel) || []; } catch { return []; }
      const r = [];
      for (const x of l) {
        if (x.tipo === 'atributo') for (const c of (x.celulas || [{ nome: x.texto, valor: '' }])) r.push(`${c.nome}${c.valor ? ' ' + c.valor : ''}${c.teto ? ` (teto ${c.teto})` : ''}`);
        else if (x.tipo === 'poder' && x.poder) r.push(`${x.poder.nome}${x.poder.efeito ? ': ' + x.poder.efeito : ''}`);
        else if ((x.tipo === 'texto' || x.tipo === 'onde' || x.tipo === 'cresce') && x.texto) r.push(x.texto);
      }
      return r;
    }
    function previaJoia(lugar, id) {
      if (!janelaSkins) return;
      janelaSkins.raiz.querySelector('.pv')?.remove(); fecharPreviaJoia();
      const def = fichaJogo?.R?.[id], p = estadoJogo?.personagem || null;
      const d = document.createElement('div'); d.className = 'pvj';
      const ficha = fichaJogo && !fichaJogo.erro ? fichaMercado(id, p) : '<div class="d">não consegui ler os atributos do jogo</div>';
      d.innerHTML = `<div class="tp"><img src="${esc(imgItemJogo(id))}" alt=""><div><b>${esc(def?.nome || id)}</b><small>${esc(LUGARES_JOIA[lugar] || '')} · nível ${fmt(def?.nivel ?? 1)}${def?.exclusivo?.recompensa ? ' · recompensa do Tom' : ''}</small></div></div>${ficha}`
        + `<div class="st" style="margin-top:6px">Os atributos de verdade do item, como o jogo mostra${p?.equipamento?.[lugar] ? ', comparados com o seu equipado' : ''}. Mostrar na sua tela não muda nenhum deles.</div>`
        + `<div class="bts"><button class="usar" data-pv-joia="${esc(lugar + '|' + id)}">Mostrar na minha tela</button><button class="volt" data-pv="voltar">Voltar</button></div>`;
      // a ficha ocupa a janela sozinha (o resto some enquanto ela está aberta) e o Voltar devolve a rolagem de antes
      const box = janelaSkins.raiz.querySelector('.js') || janelaSkins.raiz, rol = rolagemSkins();
      d.dataset.rolou = rol?.scrollTop || 0;
      box.appendChild(d); box.classList.add('vendo');
      if (rol) rol.scrollTop = 0;
    }
    function rolagemSkins() { // quem rola: a janela de picture-in-picture ou a caixa da janela dentro da página
      if (!janelaSkins) return null;
      if (janelaSkins.win) return janelaSkins.win.document.scrollingElement;
      for (let e = janelaSkins.raiz.querySelector('.js'); e; e = e.parentElement) { if (e.scrollHeight > e.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(e).overflowY)) return e; if (e === janelaSkins.raiz) break; }
      return janelaSkins.raiz;
    }
    function fecharPreviaJoia() {
      const d = janelaSkins?.raiz.querySelector('.pvj'); if (!d) return;
      const box = janelaSkins.raiz.querySelector('.js'), y = +d.dataset.rolou || 0;
      d.remove(); box?.classList.remove('vendo');
      const rol = rolagemSkins(); if (rol) rol.scrollTop = y;
    }
    function escolherJoiaVisual(lugar, id) {
      const v = { ...(CONFIG.joiasVisuais || {}) };
      if (id) v[lugar] = id; else delete v[lugar];
      CONFIG.joiasVisuais = v;
      if (Object.keys(v).length) configSalva.joiasVisuais = v; else delete configSalva.joiasVisuais;
      persistir(); aplicarJoiasVisuais(); desenhouSkins = ''; renderJanelaSkins();
      status(id ? `${LUGARES_JOIA[lugar]} na sua tela: ${defJogo(id)?.nome || id}` : `${LUGARES_JOIA[lugar]}: volta a mostrar o equipado de verdade`);
    }
    // 🎭 conjuntos: o visual inteiro (skin + anel, amuleto e acessórios) salvo com um nome, para trocar com um clique
    // com as imagens do jogo liberadas, o conjunto guarda também o herói, o mascote e as peças trocados (e para que lado olham)
    const imagensDoConjunto = () => { try { return oficiaisLiberadas() ? JSON.parse(JSON.stringify(oficiais.imagens || {})) : undefined; } catch { return undefined; } };
    const ordenado = (o) => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v);
    const visualAtual = () => { const v = { skin: CONFIG.skinHeroi || 'original', joias: { ...(CONFIG.joiasVisuais || {}) } }, im = imagensDoConjunto(); if (im) v.imagens = im; return v; };
    const mesmoVisual = (a, b) => a.skin === b.skin && JSON.stringify(Object.entries(a.joias || {}).sort()) === JSON.stringify(Object.entries(b.joias || {}).sort())
      && (!a.imagens || !b.imagens || ordenado(a.imagens) === ordenado(b.imagens));
    function salvarConjuntos(l) {
      CONFIG.conjuntosVisuais = l;
      if (l.length) configSalva.conjuntosVisuais = l; else delete configSalva.conjuntosVisuais;
      persistir(); desenhouSkins = ''; renderJanelaSkins();
    }
    function salvarConjunto(nome) {
      nome = String(nome || '').trim().slice(0, 30); if (!nome) return status('🎭 dê um nome ao conjunto');
      const l = (CONFIG.conjuntosVisuais || []).filter((c) => c.nome.toLowerCase() !== nome.toLowerCase());
      if (l.length >= 12) return status('🎭 no máximo 12 conjuntos: apague um antes');
      l.push({ nome, ...visualAtual() }); salvarConjuntos(l); status(`🎭 conjunto «${nome}» salvo`);
    }
    function usarConjunto(i) {
      const c = (CONFIG.conjuntosVisuais || [])[i]; if (!c) return;
      const sk = c.skin === 'original' || skins.some((s) => s.id === c.skin) ? c.skin : 'original';
      CONFIG.joiasVisuais = { ...(c.joias || {}) };
      if (Object.keys(CONFIG.joiasVisuais).length) configSalva.joiasVisuais = CONFIG.joiasVisuais; else delete configSalva.joiasVisuais;
      let trocouMascote = false, semSenha = false;
      if (c.imagens) { // as imagens do jogo do conjunto (só com a senha liberada; os conjuntos antigos não têm e não mexem nelas)
        if (oficiaisLiberadas()) { trocouMascote = (oficiais.imagens?.mascote || '') !== (c.imagens.mascote || ''); oficiais.imagens = JSON.parse(JSON.stringify(c.imagens)); salvarOficiais(); escolhendoImg = null; }
        else semSenha = Object.keys(c.imagens).length > 0;
      }
      aplicarJoiasVisuais(); escolherSkin(sk); // escolherSkin salva, aplica e redesenha a janela
      if (c.imagens && !semSenha) { aplicarImagensJogo(); aplicarPet(); atualizarAtalhoSkins(); if (trocouMascote) recarregarHeroiNaTela(); renderVisualGuarda(true); }
      status(`🎭 conjunto «${c.nome}»${sk !== c.skin ? ' (a skin dele não existe mais: ficou a original)' : ''}${semSenha ? ' (as imagens do jogo dele pedem a senha)' : ''}`);
    }
    function apagarConjunto(i) { const l = [...(CONFIG.conjuntosVisuais || [])], [c] = l.splice(i, 1); if (c) { salvarConjuntos(l); status(`🎭 conjunto «${c.nome}» apagado`); } }
    function htmlConjuntos() {
      const l = CONFIG.conjuntosVisuais || [], agora = visualAtual();
      const resumo = (c) => [c.skin === 'original' ? 'herói original' : (skins.find((s) => s.id === c.skin)?.nome || c.skin),
        ...(c.imagens ? (() => { try { return ALVOS_IMG.map(([k, n]) => { const src = k === 'heroi' || k === 'mascote' ? c.imagens[k] : c.imagens.pecas?.[k]; return src ? `${n}: ${nomeImg(src)}` : ''; }).filter(Boolean); } catch { return []; } })() : []),
        ...Object.entries(c.joias || {}).map(([lg, id]) => `${LUGARES_JOIA[lg] || lg}: ${defJogo(id)?.nome || id}`)].join(' · ');
      return `<div class="tit" style="margin-top:8px">🎭 Conjuntos · só na sua tela</div><div class="cjs">`
        + l.map((c, i) => `<span class="cj${mesmoVisual(c, agora) ? ' on' : ''}" title="${esc(resumo(c))}"><button type="button" data-cj-usar="${i}">${esc(c.nome)}</button><button type="button" class="ap" data-cj-apagar="${i}" title="Apagar este conjunto">✕</button></span>`).join('')
        + `</div><div class="cjn"><input data-js="nomecj" maxlength="30" placeholder="nome do conjunto"><button type="button" data-js="salvarcj" title="Guarda tudo o que está na sua tela agora: a skin, as imagens do jogo no herói, no mascote e nas peças, e o anel, o amuleto e os acessórios">💾 Salvar o visual atual</button></div>`
        + `<div class="st" style="margin-top:4px">${l.length ? 'Clique num conjunto para vestir tudo de uma vez.' : 'Escolha a skin, as imagens do jogo e as joias e salve com um nome para trocar tudo depois com um clique.'}</div>`;
    }
    function slotsDeJoia() { // na tela do Herói: o anel é o último lugar da 1ª coluna, o amuleto o primeiro da 2ª, e os 4 extras em volta do boneco
      const pe = $$('.painel-equipamento').find((x) => !x.closest('[id^="bot-calibia"]'));
      if (!pe) return {};
      const col = $$('.painel-equipamento__coluna', pe).map((c) => $$('.slot--equipamento', c));
      const confere = (sl, lugar) => { if (!sl) return null; const img = $('img', sl); const src = img?.dataset.bcJoia || img?.getAttribute('src') || ''; const arq = (src.match(/\/([^/?]+)\.(?:webp|png)/) || [])[1] || ''; return arq === 'silhueta-' + lugar || defJogo(arq)?.slot === lugar || (lugar === 'amuleto' && /amulet/.test(arq)) ? sl : null; };
      const r = { anel: confere(col[0]?.[col[0].length - 1], 'anel'), amuleto: confere(col[1]?.[0], 'amuleto') };
      for (const ex of $$('.painel-equipamento__extra', pe)) {
        const n = +((ex.className.match(/painel-equipamento__extra--(\d+)/) || [])[1] ?? -1), sl = $('.slot--equipamento', ex);
        const img = sl && $('img', sl), arq = ((img?.dataset.bcJoia || img?.getAttribute('src') || '').match(/\/([^/?]+)\.(?:webp|png)/) || [])[1] || '';
        const lugar = EXTRAS_JOIA.includes(defJogo(arq)?.slot) ? defJogo(arq).slot : EXTRAS_JOIA[n]; // pelo item da imagem; senão, pela posição
        if (lugar && sl) r[lugar] = sl;
      }
      return r;
    }
    // a peça trocada brilha como uma +15 ★5 (as mesmas classes e camadas que o jogo põe no lugar); só na sua tela
    function brilhoMaximo(sl) {
      if (sl.dataset.bcClasse == null) sl.dataset.bcClasse = sl.className;
      const base = sl.dataset.bcClasse.split(/\s+/).filter((c) => c && !/^slot--(mais|mais-\d+|cosmico|vazio)$/.test(c));
      const alvo = [...base, 'slot--mais', 'slot--mais-9', 'slot--cosmico', 'slot--mais-15'].join(' ');
      if (sl.className !== alvo) sl.className = alvo;
      const img = sl.querySelector(':scope > img');
      // as camadas do brilho usam o desenho do item (--icone) como máscara: sem ele o brilho fica torto (os acessórios não têm)
      const src = img?.getAttribute('src') || '', ic = src ? `url("${src.replace(location.origin, '')}")` : '';
      if (ic && !sl.style.getPropertyValue('--icone')) { sl.style.setProperty('--icone', ic); sl.dataset.bcIconeBrilho = '1'; }
      else if (ic && sl.dataset.bcIconeBrilho && sl.style.getPropertyValue('--icone') !== ic) sl.style.setProperty('--icone', ic);
      const camada = (cls, onde, filho) => {
        if (sl.querySelector(`:scope > .${cls}`)) return;
        const s = document.createElement('span'); s.className = cls + ' bc-brilho'; s.setAttribute('aria-hidden', 'true'); if (filho) s.appendChild(document.createElement('span'));
        if (onde === 'inicio') sl.prepend(s); else if (onde === 'antes' && img) img.before(s); else if (img) img.after(s); else sl.append(s);
      };
      camada('slot__borda', 'inicio', true); camada('slot__aura', 'antes'); camada('slot__halo', 'antes', true);
      camada('slot__faiscas', 'depois'); camada('slot__reluz', 'depois');
      const texto = (cls, html, rotulo) => {
        let e = sl.querySelector(`:scope > .${cls}`);
        if (!e) { e = document.createElement('span'); e.className = cls + ' texto-contornado bc-brilho'; sl.append(e); }
        else if (!e.classList.contains('bc-brilho') && e.dataset.bcTexto == null) e.dataset.bcTexto = e.innerHTML;
        if (e.innerHTML !== html) e.innerHTML = html;
        if (rotulo) e.setAttribute('aria-label', rotulo);
      };
      texto('slot__mais', '+15'); texto('slot__grau', '<span class="slot__grau-estrela">★</span>5', 'Grau 5');
    }
    // tocar num lugar trocado da tela do Herói abre a ficha do item que o bot mostra ali (como +15 ★5), no lugar da ficha do jogo
    function idMaximo(id) { // o mesmo id que o jogo usa para uma peça melhorada: item*grau+melhoria (o jogo calcula os atributos dela)
      const R = fichaJogo?.R, tem = (v) => { try { return !!R?.[v]; } catch { return false; } };
      for (const g of ['*5', '']) for (let m = 15; m >= 1; m--) if (tem(id + g + '+' + m)) return id + g + '+' + m; // a maior melhoria que o item aceita
      if (tem(id + '*5')) return id + '*5';
      return id;
    }
    function fecharFichaPeca() { document.getElementById('bot-calibia-ficha-peca')?.remove(); }
    function abrirFichaPeca(id) {
      fecharFichaPeca();
      const forte = idMaximo(id), def = fichaJogo?.R?.[id], p = estadoJogo?.personagem || null;
      const mel = /\+(\d+)$/.exec(forte)?.[1], grau = /\*(\d+)/.exec(forte)?.[1];
      const d = document.createElement('div'); d.id = 'bot-calibia-ficha-peca';
      d.innerHTML = `<style>#bot-calibia-ficha-peca .jv-ficha .fc{display:flex;gap:6px}#bot-calibia-ficha-peca .jv-ficha .fc .ld{flex:1;min-width:0;background:#1a140e;border:1px solid #8a6a2f66;border-radius:8px;padding:6px 7px;font-size:11px}#bot-calibia-ficha-peca .jv-ficha .fc .ld.este{border-color:#ffb347aa}#bot-calibia-ficha-peca .jv-ficha .fc .rt{font-size:10px;opacity:.65;margin:2px 0 3px}#bot-calibia-ficha-peca .jv-ficha .fc .ld.este>.rt:first-child{color:#ffb347;opacity:1}#bot-calibia-ficha-peca .jv-ficha .fc .ti{display:flex;align-items:center;gap:6px;font-weight:700;color:#ffd36b;margin-bottom:4px}#bot-calibia-ficha-peca .jv-ficha .fc .ti img{width:28px;height:28px;object-fit:contain;image-rendering:pixelated;background:#2a2118;border-radius:5px;flex:none}#bot-calibia-ficha-peca .jv-ficha .fc table{width:100%;border-collapse:collapse}#bot-calibia-ficha-peca .jv-ficha .fc td{padding:1px 2px;vertical-align:top}#bot-calibia-ficha-peca .jv-ficha .fc td:nth-child(2){text-align:right;font-weight:700;white-space:nowrap}#bot-calibia-ficha-peca .jv-ficha .fc td:nth-child(3){text-align:right;white-space:nowrap;width:1%}#bot-calibia-ficha-peca .jv-ficha .fc tr.perde{opacity:.55}#bot-calibia-ficha-peca .jv-ficha .fc small{opacity:.6;font-size:10px}#bot-calibia-ficha-peca .jv-ficha .fc .mais{color:#7dff9a;font-weight:700}#bot-calibia-ficha-peca .jv-ficha .fc .menos{color:#ff8a8a;font-weight:700}#bot-calibia-ficha-peca .jv-ficha .fc .ok{color:#7dff9a}#bot-calibia-ficha-peca .jv-ficha .fc .no{color:#ff8a8a}#bot-calibia-ficha-peca .jv-ficha .fc .tx2{opacity:.8;margin-top:2px}#bot-calibia-ficha-peca .jv-ficha .fc .tx2.av{color:#ffcf7a}#bot-calibia-ficha-peca .jv-ficha .fc .pd{margin-top:3px}#bot-calibia-ficha-peca .jv-ficha .fc .pd b{color:#ffb347}#bot-calibia-ficha-peca .jv-ficha .fc .pd small{display:block}#bot-calibia-ficha-peca .jv-ficha .fc .sl{display:flex;flex-wrap:wrap;gap:3px;margin:3px 0}#bot-calibia-ficha-peca .jv-ficha .fc .sl span{font-size:10px;background:#3a2c1a;border-radius:4px;padding:0 4px}#bot-calibia-ficha-peca .jv-ficha{grid-column:1/-1;font-size:11px;line-height:1.35}#bot-calibia-ficha-peca .jv-ficha .tp{display:flex;align-items:center;gap:5px;margin-bottom:4px}#bot-calibia-ficha-peca .jv-ficha .tp img{width:40px;height:40px;object-fit:contain;image-rendering:pixelated;background:radial-gradient(#4a3a26,#1a140e);border-radius:5px;flex:none}#bot-calibia-ficha-peca .jv-ficha .tp b{display:block;color:#ffd36b;font-size:13px}#bot-calibia-ficha-peca .jv-ficha .tp small{opacity:.75}#bot-calibia-ficha-peca .jv-ficha .vd{display:inline-block;margin:2px 0;font-weight:700}#bot-calibia-ficha-peca .jv-ficha .vd.me{color:#7dff9a}#bot-calibia-ficha-peca .jv-ficha .vd.pi,#bot-calibia-ficha-peca .jv-ficha .vd.cl{color:#ff8a8a}#bot-calibia-ficha-peca .jv-ficha .vd.ig{color:#ffd36b}#bot-calibia-ficha-peca .jv-ficha .bts{display:flex;gap:4px;margin-top:5px}#bot-calibia-ficha-peca .jv-ficha .bts .botao{flex:1}#bot-calibia-ficha-peca{position:fixed;inset:0;z-index:2147483647;background:#0009;display:flex;align-items:center;justify-content:center;padding:12px}#bot-calibia-ficha-peca .cx{background:#241b12;border:2px solid #8a6a2f;border-radius:12px;box-shadow:0 10px 40px #000c;color:#f3e9d2;font-family:inherit;width:min(460px,100%);max-height:calc(100% - 24px);overflow:auto;padding:12px 14px}#bot-calibia-ficha-peca .vb{display:inline-block;margin-top:2px;font-size:11px;color:#d7a8ff}#bot-calibia-ficha-peca .fe{display:block;width:100%;margin-top:10px;padding:8px;border-radius:8px;border:1px solid #8a6a2f;background:#3a2c1a;color:#ffd36b;font:700 13px inherit;cursor:pointer}</style><div class="cx"><div class="jv-ficha"><div class="tp"><img src="${esc(imgItemJogo(id))}" alt=""><div><b>${esc(def?.nome || id)}${mel ? ' +' + mel : ''}${grau ? ' ★' + grau : ''}</b><small>nível ${fmt(def?.nivel ?? 1)}</small><span class="vb">✨ Visual do bot · só na sua tela</span></div></div>`
        + (fichaMercado(forte, p) || '<div class="jv-mais">sem atributos para mostrar</div>')
        + `</div><button type="button" class="fe" data-fecha>Fechar</button></div>`;
      d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-fecha]')) fecharFichaPeca(); });
      document.body.appendChild(d);
    }
    if (!window.__botCalibiaFichaPeca) {
      window.__botCalibiaFichaPeca = true;
      document.addEventListener('click', (e) => {
        const lg = e.target.closest?.('.painel-equipamento .lugar'); if (!lg || lg.closest('[id^="bot-calibia"]')) return;
        const id = lg.querySelector('[data-bc-item]')?.dataset.bcItem; if (!id || !window.__botCalibiaAbrirFichaPeca) return;
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        try { window.__botCalibiaAbrirFichaPeca?.(id); } catch {}
      }, true);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') document.getElementById('bot-calibia-ficha-peca')?.remove(); });
    }
    window.__botCalibiaAbrirFichaPeca = abrirFichaPeca;
    function tirarBrilhoMaximo(sl) {
      if (sl.dataset.bcClasse == null) return;
      sl.className = sl.dataset.bcClasse; delete sl.dataset.bcClasse; delete sl.dataset.bcItem;
      if (sl.dataset.bcIconeBrilho) { sl.style.removeProperty('--icone'); delete sl.dataset.bcIconeBrilho; }
      sl.querySelectorAll(':scope > .bc-brilho').forEach((e) => e.remove());
      sl.querySelectorAll(':scope > [data-bc-texto]').forEach((e) => { e.innerHTML = e.dataset.bcTexto; delete e.dataset.bcTexto; });
    }
    function aplicarJoiasVisuais() {
      const v = CONFIG.joiasVisuais || {}, slots = slotsDeJoia();
      for (const lugar of Object.keys(LUGARES_JOIA)) {
        const sl = slots[lugar]; if (!sl) continue;
        const img = $('img', sl); if (!img) continue;
        const id = v[lugar];
        if (!id) { // volta ao original
          if (img.dataset.bcJoia) { img.src = img.dataset.bcJoia; delete img.dataset.bcJoia; img.style.objectFit = ''; }
          if (sl.dataset.bcJoia) { tirarBrilhoMaximo(sl); if (sl.dataset.bcJoia === 'vazio') sl.classList.add('slot--vazio'); sl.title = sl.dataset.bcTitulo || ''; delete sl.dataset.bcJoia; delete sl.dataset.bcTitulo; sl.style.boxShadow = ''; }
          continue;
        }
        const nova = imgItemJogo(id), atual = img.getAttribute('src') || '';
        if (atual !== nova) { img.dataset.bcJoia = atual; img.src = nova; img.style.objectFit = 'contain'; }
        if (!sl.dataset.bcJoia) { sl.dataset.bcJoia = sl.classList.contains('slot--vazio') ? 'vazio' : 'cheio'; sl.dataset.bcTitulo = sl.title || ''; }
        sl.classList.remove('slot--vazio');
        const t = `${defJogo(id)?.nome || id} · só na sua tela`; if (sl.title !== t) sl.title = t;
        if (sl.style.boxShadow) sl.style.boxShadow = '';
        brilhoMaximo(sl);
        sl.dataset.bcItem = id;
      }
    }
    let janelaSkins = null, desenhouSkins = '';
    const HTML_JANELA_SKINS = `<style>.js{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;padding:10px;box-sizing:border-box;min-height:100%}.js h3{margin:0 0 4px;font-size:15px;display:flex;justify-content:space-between;align-items:center;cursor:move}.js .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}.js .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin-top:8px}.js .sk{position:relative;border:2px solid #8a6a2f55;border-radius:10px;background:radial-gradient(#4a3a26,#1a140e);cursor:pointer;padding:6px 4px 4px;text-align:center}.js .sk:hover{border-color:#c9a04a}.js .sk.on{border-color:#ffd36b;box-shadow:0 0 0 2px #ffd36b55}.js .sk img{width:100%;height:150px;object-fit:contain;display:block}.js .sk b{display:block;font-size:12px;margin-top:4px}.js .sk .ok{position:absolute;top:4px;right:6px;color:#7fe08a;font-weight:700}.js .st{margin-top:8px;font-size:11px;opacity:.75}.js .orig{height:150px;display:flex;align-items:center;justify-content:center;font-size:40px}.js .tit{grid-column:1/-1;font-size:12px;color:#c9b48a;margin-top:6px;border-bottom:1px solid #8a6a2f55;padding-bottom:2px}.js .cl{display:block;font-size:10px;opacity:.6}.js .jl{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:6px;margin-top:6px}.js .jo{position:relative;border:2px solid #8a6a2f55;border-radius:8px;background:radial-gradient(#4a3a26,#1a140e);cursor:pointer;padding:4px 2px;text-align:center;font-size:10px;line-height:1.15}.js .jo:hover{border-color:#c9a04a}.js .jo.on{border-color:#ffd36b;box-shadow:0 0 0 2px #ffd36b55}.js .jo img{width:40px;height:40px;object-fit:contain;image-rendering:pixelated;display:block;margin:0 auto 2px}.js .jo .nv{display:block;opacity:.6}.js .jo .nada{height:40px;display:flex;align-items:center;justify-content:center;font-size:20px}.js .lupa{position:absolute;top:4px;left:6px;background:#0008;border:0;border-radius:6px;color:#fff;cursor:pointer;font-size:12px;padding:1px 4px}.js .pv{position:absolute;left:0;right:0;top:0;height:100%;box-sizing:border-box;background:#2a2118f2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;z-index:2}.js .pv img{max-width:100%;max-height:calc(100% - 90px);min-height:0;object-fit:contain;background:radial-gradient(#4a3a26,#1a140e);border-radius:10px}.js .pv button{border:0;border-radius:8px;padding:6px 14px;font-weight:700;cursor:pointer}.js .pv .usar{background:#c9a04a;color:#2a2118}.js .pv .volt{background:#3a2c1a;color:#f3e9d2}.js .cjs{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.js .cj{display:inline-flex;border:2px solid #8a6a2f88;border-radius:8px;overflow:hidden;background:#1a140e}.js .cj.on{border-color:#ffd36b;box-shadow:0 0 0 2px #ffd36b55}.js .cj button{background:none;border:0;color:#f3e9d2;cursor:pointer;font:600 12px system-ui,sans-serif;padding:4px 8px}.js .cj .ap{padding:4px 6px;opacity:.6;border-left:1px solid #8a6a2f55}.js .cj .ap:hover{opacity:1;color:#ff9d6b}.js .cj button:first-child:hover{color:#ffd36b}.js .cjn{display:flex;gap:6px;margin-top:6px}.js .cjn input{flex:1;min-width:0;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;font-size:12px;padding:4px 6px}.js .d{font-size:11px;opacity:.7}.js .fc0{margin:2px 0 6px}.js .fc{display:flex;gap:6px}.js .fc .ld{flex:1;min-width:0;background:#1a140e;border:1px solid #8a6a2f66;border-radius:8px;padding:6px 7px;font-size:11px}.js .fc .ld.este{border-color:#ffb347aa}.js .fc .rt{font-size:10px;opacity:.65;margin:2px 0 3px}.js .fc .ld.este>.rt:first-child{color:#ffb347;opacity:1}.js .fc .ti{display:flex;align-items:center;gap:6px;font-weight:700;color:#ffd36b;margin-bottom:4px}.js .fc .ti img{width:28px;height:28px;object-fit:contain;image-rendering:pixelated;background:#2a2118;border-radius:5px;flex:none}.js .fc table{width:100%;border-collapse:collapse}.js .fc td{padding:1px 2px;vertical-align:top}.js .fc td:nth-child(2){text-align:right;font-weight:700;white-space:nowrap}.js .fc td:nth-child(3){text-align:right;white-space:nowrap;width:1%}.js .fc tr.perde{opacity:.55}.js .fc small{opacity:.6;font-size:10px}.js .fc .mais{color:#7dff9a;font-weight:700}.js .fc .menos{color:#ff8a8a;font-weight:700}.js .fc .ok{color:#7dff9a}.js .fc .no{color:#ff8a8a}.js .fc .tx2{opacity:.8;margin-top:2px}.js .fc .tx2.av{color:#ffcf7a}.js .fc .pd{margin-top:3px}.js .fc .pd b{color:#ffb347}.js .fc .pd small{display:block}.js .fc .sl{display:flex;flex-wrap:wrap;gap:3px;margin:3px 0}.js .fc .sl span{font-size:10px;background:#3a2c1a;border-radius:4px;padding:0 4px}.js .jo .lj{position:absolute;top:2px;right:2px;background:#0008;border:0;border-radius:5px;color:#fff;cursor:pointer;font-size:10px;padding:0 3px;line-height:16px}.js .jo .at{display:block;color:#9fe3a5;font-size:9px;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.js.vendo>*:not(.pvj):not(h3){display:none!important}.js .pvj{position:static;box-sizing:border-box;padding:2px 0 6px}.js .pvj .tp{display:flex;align-items:center;gap:8px;margin-bottom:6px}.js .pvj .tp img{width:48px;height:48px;object-fit:contain;image-rendering:pixelated;background:radial-gradient(#4a3a26,#1a140e);border-radius:8px}.js .pvj .tp b{color:#ffd36b;font-size:14px}.js .pvj .tp small{display:block;opacity:.7}.js .pvj .bts{display:flex;gap:8px;justify-content:center;margin-top:10px}.js .pvj .bts button{border:0;border-radius:8px;padding:6px 14px;font-weight:700;cursor:pointer}.js .pvj .usar{background:#c9a04a;color:#2a2118}.js .pvj .volt{background:#3a2c1a;color:#f3e9d2}.js .cjn button{background:#c9a04a;color:#2a2118;border:0;border-radius:6px;font:700 12px system-ui,sans-serif;padding:4px 10px;cursor:pointer;white-space:nowrap}.js details.ac{margin-top:12px;border:1px solid #8a6a2f88;border-radius:8px;padding:4px 8px;background:#0003}.js details.ac>summary{cursor:pointer;list-style:none;font-size:13px;font-weight:700;color:#ffd36b;padding:4px 0}.js details.ac2{margin-top:6px}.js details.ac2>summary{cursor:pointer;list-style:none;font-size:12px;color:#c9b48a;border-bottom:1px solid #8a6a2f55;padding:3px 0}.js details.ac2>summary b{color:#f3e9d2;font-weight:600}.js details>summary::-webkit-details-marker{display:none}.js details>summary::before{content:'▸ '}.js details[open]>summary::before{content:'▾ '}</style>
    <div class="js" style="position:relative"><h3><span>🧙 Skins do herói</span><span><button class="x" data-js="recarregar" title="Procurar skins novas">↻</button><button class="x" data-js="fechar" title="Fechar">✕</button></span></h3><div class="st">Escolha como o seu herói aparece <b>na sua tela</b> (caçada, retrato e tela do Herói). Os outros jogadores continuam vendo o herói normal.</div><div data-js="conj"></div><details class="ac" data-ac="skins"><summary data-js="sumskins">🧙 Skins do bot</summary><div class="g" data-js="grade"></div></details><div data-js="joias"></div><div class="st" data-js="rodape"></div></div>`;
    async function abrirJanelaSkins() { // as skins agora ficam no Guarda-roupa, na aba "Só na minha tela"
      if (janelaGuarda) { if (abaGuarda !== 'visual') { abaGuarda = 'visual'; mesaGuarda = null; msgGuarda = ''; renderJanelaGuarda(); } return; }
      abaGuarda = 'visual'; return abrirJanelaGuarda();
    }
    function montarSkinsEmbutida(el) {
      if (!el) return;
      if (janelaSkins && !janelaSkins.embutida) fecharJanelaSkins();
      el.innerHTML = HTML_JANELA_SKINS;
      janelaSkins = { raiz: el, embutida: true };
      ligarSkins(el);
      desenhouSkins = ''; renderJanelaSkins();
    }
    const acAbertos = new Set(); // seções dos acessórios abertas (continuam abertas quando a lista é redesenhada)
    function ligarSkins(raiz) {
      raiz.addEventListener('toggle', (e) => { const d = e.target; if (d?.matches?.('details[data-ac]')) { if (d.open) acAbertos.add(d.dataset.ac); else acAbertos.delete(d.dataset.ac); } }, true);
      raiz.addEventListener('click', (e) => {
        const b = e.target.closest('[data-js]');
        if (b?.dataset.js === 'fechar') return fecharJanelaSkins();
        if (b?.dataset.js === 'recarregar') { carregarSkins(); return; }
        if (b?.dataset.js === 'salvarcj') { const inp = janelaSkins.raiz.querySelector('[data-js="nomecj"]'); return salvarConjunto(inp?.value); }
        const cu = e.target.closest('[data-cj-usar]'); if (cu) return usarConjunto(+cu.dataset.cjUsar);
        const ca = e.target.closest('[data-cj-apagar]'); if (ca) return apagarConjunto(+ca.dataset.cjApagar);
        const lupa = e.target.closest('[data-ver]'); if (lupa) { e.stopPropagation(); return previaSkin(lupa.dataset.ver); }
        if (e.target.closest('[data-pv="voltar"]')) { janelaSkins.raiz.querySelector('.pv')?.remove(); fecharPreviaJoia(); return; }
        const lj = e.target.closest('[data-ver-joia]'); if (lj) { e.stopPropagation(); const [lg, idj] = lj.dataset.verJoia.split('|'); return previaJoia(lg, idj); }
        const pj = e.target.closest('[data-pv-joia]'); if (pj) { fecharPreviaJoia(); const [lg, idj] = pj.dataset.pvJoia.split('|'); return escolherJoiaVisual(lg, idj); }
        const usar = e.target.closest('[data-pv-usar]'); if (usar) { janelaSkins.raiz.querySelector('.pv')?.remove(); return escolherSkin(usar.dataset.pvUsar); }
        const jo = e.target.closest('[data-joia]'); if (jo) { const [lugar, id] = jo.dataset.joia.split('|'); return escolherJoiaVisual(lugar, id || null); }
        const c = e.target.closest('[data-skin]'); if (c) escolherSkin(c.dataset.skin);
      });
      raiz.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.closest('[data-js="nomecj"]')) salvarConjunto(e.target.value); });
    }
    function classeHeroi() { const m = infoCabecalho().match(/(Guerreir|Arqueir|Mag)[oa]/i); return m ? m[1].toLowerCase() + 'o' : null; }
    function previaSkin(id) {
      const s = skins.find((x) => x.id === id); if (!s || !janelaSkins) return;
      janelaSkins.raiz.querySelector('.pv')?.remove();
      const d = document.createElement('div'); d.className = 'pv';
      d.innerHTML = `<img src="${esc(urlSkin(s.corpo))}" alt=""><b>${esc(s.nome || s.id)}</b>${s.classe ? `<small>${esc(s.classe)}</small>` : ''}<div><button class="usar" data-pv-usar="${esc(s.id)}">Usar esta skin</button> <button class="volt" data-pv="voltar">Voltar</button></div>`;
      (janelaSkins.raiz.querySelector('.js') || janelaSkins.raiz).appendChild(d);
      const rol = janelaSkins.win ? janelaSkins.win.document.scrollingElement : janelaSkins.raiz; // cobre só a parte visível da janela
      d.style.top = (rol?.scrollTop || 0) + 'px'; d.style.height = (rol?.clientHeight || 400) + 'px';
    }
    function fecharJanelaSkins() { if (!janelaSkins) return; if (janelaSkins.embutida) { janelaSkins = null; return; } if (janelaSkins.win) janelaSkins.win.close(); else janelaSkins.raiz.remove(); janelaSkins = null; }
    function renderJanelaSkins() {
      if (!janelaSkins) return;
      const g = janelaSkins.raiz.querySelector('[data-js="grade"]'); if (!g) return;
      const atual = skinEscolhida()?.id || 'original';
      const chave = atual + '|' + CONFIG.skinHeroi + '|' + skins.map((s) => s.id).join(',') + '|' + baseHeroi + '|' + JSON.stringify(CONFIG.joiasVisuais || {}) + '|' + JSON.stringify(CONFIG.conjuntosVisuais || []) + '|' + !!fichaJogo; if (chave === desenhouSkins) return; desenhouSkins = chave;
      const cz = janelaSkins.raiz.querySelector('[data-js="conj"]'); if (cz) { const digitado = cz.querySelector('[data-js="nomecj"]')?.value || ''; cz.innerHTML = htmlConjuntos(); if (digitado && !(CONFIG.conjuntosVisuais || []).some((c) => c.nome === digitado.trim())) cz.querySelector('[data-js="nomecj"]').value = digitado; }
      const jz = janelaSkins.raiz.querySelector('[data-js="joias"]');
      if (jz) {
        if (!fichaJogo) carregarFichaDoJogo().catch(() => null);
        const v = CONFIG.joiasVisuais || {};
        const nEsc = Object.keys(LUGARES_JOIA).filter((l) => v[l]).length;
        jz.innerHTML = `<details class="ac" data-ac="todos"${acAbertos.has('todos') ? ' open' : ''}><summary>💍 Skins dos acessórios · só na sua tela${nEsc ? ` · ${nEsc} escolhido${nEsc > 1 ? 's' : ''}` : ''}</summary>` + Object.entries(LUGARES_JOIA).map(([lugar, nome]) => {
          const lista = joiasDoJogo(lugar);
          const card = (j) => { const at = atributosJoia(j.id), curto = (at.find((x) => !/:$/.test(x)) || at[0] || '').split(': ')[0]; return `<div class="jo${v[lugar] === j.id ? ' on' : ''}" data-joia="${lugar}|${esc(j.id)}" title="${esc([j.nome + (j.tom ? ' · recompensa do Tom' : ''), ...at].join(String.fromCharCode(10)))}"><button type="button" class="lj" data-ver-joia="${lugar}|${esc(j.id)}" title="Ver os atributos">🔍</button><img src="${esc(imgItemJogo(j.id))}" alt="" loading="lazy">${esc(j.nome)}<span class="nv">nível ${fmt(j.nivel)}</span>${curto ? `<span class="at">${esc(curto)}</span>` : ''}</div>`; };
          const esc1 = v[lugar] ? (lista.find((j) => j.id === v[lugar])?.nome || v[lugar]) : 'o equipado de verdade';
          return `<details class="ac2" data-ac="${lugar}"${acAbertos.has(lugar) ? ' open' : ''}><summary>${nome}: <b>${esc(esc1)}</b></summary><div class="jl"><div class="jo${v[lugar] ? '' : ' on'}" data-joia="${lugar}|"><div class="nada">⚔️</div>O equipado de verdade</div>${lista.length ? lista.map(card).join('') : '<div class="st">carregando a lista do jogo…</div>'}</div></details>`;
        }).join('') + '<div class="st">🔍 mostra os atributos de verdade de cada um, como o jogo mostra (passe o mouse para ver rápido). Aparecem nos lugares deles na tela do Herói. Não mudam nada no jogo: os bônus e o que os outros veem continuam os do equipado de verdade.</div></details>';
      }
      const orig = baseHeroi ? `<img src="${esc(location.origin + '/assets/herois/' + baseHeroi + '.webp')}" alt="">` : '<div class="orig">⚔️</div>';
      g.innerHTML = `<div class="sk${atual === 'original' ? ' on' : ''}" data-skin="original">${atual === 'original' ? '<span class="ok">✓</span>' : ''}${orig}<b>Original do jogo</b></div>`
        + (() => { // primeiro as da classe do herói, depois as outras
          const cl = classeHeroi(), card = (s) => `<div class="sk${atual === s.id ? ' on' : ''}" data-skin="${esc(s.id)}">${atual === s.id ? '<span class="ok">✓</span>' : ''}<button class="lupa" data-ver="${esc(s.id)}" title="Ver grande">🔍</button><img src="${esc(urlSkin(s.corpo))}" alt="" loading="lazy"><b>${esc(s.nome || s.id)}</b>${s.classe ? `<span class="cl">${esc(s.classe)}</span>` : ''}</div>`;
          const minhas = skins.filter((s) => !s.classe || !cl || s.classe === cl), outras = skins.filter((s) => !minhas.includes(s));
          return minhas.map(card).join('') + (outras.length ? `<div class="tit">Outras classes</div>` + outras.map(card).join('') : '');
        })();
      const sumSk = janelaSkins.raiz.querySelector('[data-js="sumskins"]');
      if (sumSk) sumSk.textContent = `🧙 Skins do bot · ${atual === 'original' ? 'usando o herói normal' : 'usando: ' + (skinEscolhida()?.nome || atual)}`;
      janelaSkins.raiz.querySelector('[data-js="rodape"]').textContent = `${skins.length} skin(s) · 🔍 vê grande · cada personagem guarda a sua escolha.`;
    }

    // ---------- Barra fixa dos ícones ----------
    // Junta todos os ícones flutuantes do bot numa barra presa na beirada da tela (⚙️ → Barra dos ícones).
    const barraAtalhos = document.createElement('div');
    barraAtalhos.id = 'bot-calibia-barra';
    const estiloBarra = document.createElement('style');
    estiloBarra.id = 'bot-calibia-barra-estilo';
    estiloBarra.textContent = `#bot-calibia-barra{position:fixed;z-index:2147483646;display:flex;align-items:center;gap:8px;padding:8px;background:#1b140ee6;border:2px solid #8a6a2f;border-radius:14px;box-shadow:0 4px 14px #0008;max-width:calc(100vw - 12px);max-height:calc(100vh - 12px);overflow:auto;scrollbar-width:none}
  #bot-calibia-barra[data-lado=esquerda]{left:6px;top:50%;transform:translateY(-50%);flex-direction:column}
  #bot-calibia-barra[data-lado=direita]{right:6px;top:50%;transform:translateY(-50%);flex-direction:column}
  #bot-calibia-barra[data-lado=topo]{top:6px;left:50%;transform:translateX(-50%);flex-direction:row}
  #bot-calibia-barra[data-lado=baixo]{bottom:6px;left:50%;transform:translateX(-50%);flex-direction:row}
  #bot-calibia-barra > *{position:relative!important;left:auto!important;top:auto!important;flex:none;box-shadow:none!important}
  #bot-calibia-barra[data-peq]{gap:4px;padding:5px;border-radius:12px}
  #bot-calibia-barra[data-peq] > *{zoom:.78}
  #bot-calibia-barra[data-compacto]{display:grid;gap:4px;overflow:visible;max-height:none;max-width:none;justify-items:center;align-items:center}
  #bot-calibia-barra[data-compacto][data-lado=esquerda],#bot-calibia-barra[data-compacto][data-lado=direita]{grid-auto-flow:column;grid-template-rows:repeat(var(--n),auto)}
  #bot-calibia-barra[data-compacto][data-lado=topo],#bot-calibia-barra[data-compacto][data-lado=baixo]{grid-auto-flow:row;grid-template-columns:repeat(var(--n),auto)}`;
    barraAtalhos.addEventListener('pointerdown', (e) => e.stopPropagation(), true); // na barra os ícones não arrastam
    const ATALHOS_DA_BARRA = () => [atalhoTom, atalhoConq, atalhoDung, atalhoChaves, atalhoChefes, atalhoBat, atalhoAcomp, atalhoChat, atalhoAnciao, atalhoMercado, atalhoGuarda, atalhoArea];
    const CHAVES_ICONES = ['tom', 'conquistas', 'masmorras', 'chaves', 'chefes', 'batalhas', 'acomp', 'chat', 'anciao', 'mercado', 'guarda', 'area']; // na ordem de ATALHOS_DA_BARRA (as Skins ficam no Guarda-roupa)
    const estiloOcultos = document.createElement('style');
    estiloOcultos.textContent = '.bc-oculto{display:none!important}';
    document.head.appendChild(estiloOcultos);
    function aplicarIcones() {
      const oc = Array.isArray(CONFIG.iconesOcultos) ? CONFIG.iconesOcultos : [], tudo = CONFIG.mostrarBarra === false;
      ATALHOS_DA_BARRA().forEach((a, i) => a.classList.toggle('bc-oculto', tudo || oc.includes(CHAVES_ICONES[i])));
      barraAtalhos.classList.toggle('bc-oculto', tudo || CHAVES_ICONES.every((k) => oc.includes(k)));
      setTimeout(ajustarBarra, 0);
    }
    function aplicarBarra() {
      aplicarIcones();
      const lado = CONFIG.barraAtalhos || 'esquerda';
      if (lado === 'solto') { for (const a of ATALHOS_DA_BARRA()) if (a.parentNode === barraAtalhos) document.body.appendChild(a); barraAtalhos.remove(); estiloBarra.remove(); return; }
      if (!estiloBarra.isConnected) document.head.appendChild(estiloBarra);
      barraAtalhos.dataset.lado = lado;
      if (!barraAtalhos.isConnected) document.body.appendChild(barraAtalhos);
      for (const a of ATALHOS_DA_BARRA()) barraAtalhos.appendChild(a); // mantém a ordem ajustarBarra();
    }
    // celular/tela pequena: ícones menores e, se ainda não couberem, em mais de uma coluna (ou linha) — sem rolar
    function ajustarBarra() {
      if (!barraAtalhos.isConnected) return;
      const vert = /esquerda|direita/.test(barraAtalhos.dataset.lado || ''), peq = innerWidth <= 700 || innerHeight <= 600;
      barraAtalhos.toggleAttribute('data-peq', peq); delete barraAtalhos.dataset.compacto; barraAtalhos.style.removeProperty('--n');
      const itens = [...barraAtalhos.children].filter((e) => e.getClientRects().length);
      if (!itens.length) return;
      const gap = peq ? 4 : 8, tam = itens.map((e) => { const r = e.getBoundingClientRect(); return (vert ? r.height : r.width) + gap; });
      const disp = (vert ? innerHeight : innerWidth) - 24, total = tam.reduce((t, x) => t + x, 0);
      if (total <= disp) return;
      const n = Math.max(1, Math.floor(disp / (total / itens.length)));
      barraAtalhos.dataset.compacto = '1'; barraAtalhos.style.setProperty('--n', String(n));
    }
    addEventListener('resize', () => { clearTimeout(ajustarBarra.t); ajustarBarra.t = setTimeout(ajustarBarra, 300); });
    setInterval(() => { if (barraAtalhos.isConnected) ajustarBarra(); }, 10000); setTimeout(ajustarBarra, 1500);
    aplicarBarra();
    painel.querySelector('[data-cfg="barraAtalhos"]').addEventListener('change', () => setTimeout(aplicarBarra, 0));
    for (const k of ['mostrarBarra', 'iconesOcultos']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => setTimeout(aplicarIcones, 0)); painel.querySelector('.bc-abrir-skins').addEventListener('click', () => abrirJanelaSkins());

    // ---------- Tela do jogo para desktop ----------
    // O jogo é desenhado como celular (coluna 9:16 que escala pela largura). Aqui ele passa a escalar pela ALTURA
    // e a moldura fica mais larga: o conteúdo ganha espaço com o mesmo tamanho de letra. Com "Separar os quadros",
    // o personagem, o lugar e o menu vão para uma coluna à esquerda e os quadros de cada tela ficam lado a lado.
    const estiloTela = document.createElement('style');
    estiloTela.id = 'bot-calibia-tela';
    const LARGURAS = { celular: null, larga: 'min(100vw, calc(100dvh * 1.05))', ampla: 'min(100vw, calc(100dvh * 1.6))', cheia: '100vw' };
    const CSS_QUADROS = `
    .tela{display:grid!important;grid-template-columns:calc(620 * var(--px)) minmax(0,1fr);grid-template-rows:auto auto 1fr auto;grid-template-areas:"cab main" "lugar main" ". main" "nav main";column-gap:calc(10 * var(--px))}
    .tela > .cabecalho{grid-area:cab}
    .tela > .tela__barra-do-lugar{grid-area:lugar}
    .tela > .tela__conteudo{grid-area:main;min-height:0}
    .tela > .nav{grid-area:nav}
  .tela > .painel.chat{grid-column:1;grid-row:3;min-height:0;align-self:stretch}
    .tela__conteudo--paineis{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(calc(640 * var(--px)),1fr));align-content:start;align-items:start}
    .tela__conteudo--paineis > .titulo-tela,.tela__conteudo--paineis > .npc-faixa{grid-column:1/-1}
    .tela__conteudo--paineis:has(> .painel-cena){grid-template-columns:minmax(0,1fr) calc(768 * var(--px))!important;grid-template-rows:minmax(0,1fr)!important;align-content:stretch!important;align-items:stretch!important;height:100%}
  .tela__conteudo--paineis > .painel-cena{min-height:calc(700 * var(--px))}
  .tela__conteudo--paineis > .painel-caca{align-self:start;min-width:0;overflow:hidden}
  .tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))){grid-template-columns:minmax(0,1fr)!important}
  .tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))) > .painel--conteudo:not(:has(> [class*="__lista"])){display:block!important;column-width:calc(620 * var(--px));column-gap:calc(16 * var(--px))}
  .tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))) > .painel--conteudo:not(:has(> [class*="__lista"])) > *{break-inside:avoid;margin-bottom:calc(10 * var(--px))}
  .tela__conteudo--paineis:not(:has(> .painel:not(.titulo-tela):not(.npc-faixa) ~ .painel:not(.titulo-tela):not(.npc-faixa))) > .painel--conteudo > [class*="__lista"]{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(calc(620 * var(--px)),1fr));gap:calc(10 * var(--px));align-items:start}
  .tela__conteudo--paineis:not(:has(> .painel-cena)) .painel--conteudo{overflow:visible!important;overscroll-behavior:auto!important}
  .tela > .tela__conteudo{overflow-y:auto}
  .jogo{background:transparent!important}`;
    function aplicarTela() {
      const w = LARGURAS[CONFIG.larguraJogo];
      if (!w) { estiloTela.remove(); return; }
      estiloTela.textContent = `:has(> .jogo){width:${w}!important;max-width:none!important}\n.jogo{--px:calc(100dvh / 1366)!important;width:100%!important;max-width:none!important}` + (CONFIG.separarQuadros && Math.min(innerWidth / innerHeight, { larga: 1.05, ampla: 1.6, cheia: 99 }[CONFIG.larguraJogo] || 0) >= 1.4 ? CSS_QUADROS : ''); // só separa com espaço (Ampla/Tela cheia em janela larga)
      if (!estiloTela.isConnected) document.head.appendChild(estiloTela);
    }
    for (const k of ['larguraJogo', 'separarQuadros']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => setTimeout(aplicarTela, 0));
    // 🪟 ao marcar "janelas dentro da página", a janela que estiver separada fecha (reabra pelo ícone: volta dentro da página)
    // 💬👥 cantos da cena da Caça: o jogo guarda esses ajustes no navegador (calibia:preferencias) e só lê ao abrir.
    // O bot grava desligado (vale a partir da próxima vez que o jogo abrir) e esconde agora, sem precisar recarregar.
    const estiloCaca = document.createElement('style'); estiloCaca.id = 'bot-calibia-caca-estilo';
    function aplicarCantosCaca() {
      const css = (CONFIG.semBotaoChatCaca ? '.chat-na-caca__botao{display:none!important}' : '') + (CONFIG.semAmigosCaca ? '.amigos-na-caca{display:none!important}' : '');
      if (estiloCaca.textContent !== css) estiloCaca.textContent = css;
      if (css && !estiloCaca.isConnected) document.head.appendChild(estiloCaca); else if (!css) estiloCaca.remove();
      if (!css) return;
      try {
        const k = 'calibia:preferencias', pr = JSON.parse(localStorage.getItem(k) || '{}') || {};
        let mudou = false;
        if (CONFIG.semBotaoChatCaca && pr.botaoDoChat !== false) { pr.botaoDoChat = false; mudou = true; }
        if (CONFIG.semAmigosCaca && pr.amigosDoGrupoNaCaca !== false) { pr.amigosDoGrupoNaCaca = false; mudou = true; }
        if (mudou) localStorage.setItem(k, JSON.stringify(pr));
      } catch {}
    }
    aplicarCantosCaca();
    for (const k of ['semBotaoChatCaca', 'semAmigosCaca']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => setTimeout(aplicarCantosCaca, 0));
    // 🔔 avisos laterais do jogo e as telas que ele abre sozinho: "Baús que ficaram para trás", o passe e as outras ofertas
    // Esconder a tela não basta: quando a dos baús abre numa troca de caçada, o jogo só segue depois que ela fecha. Por isso o
    // bot também aperta o "Agora não" (nunca Recuperar nem Comprar; o "Deixar para trás" é só com a opção deixarBaus). Se foi você que abriu a dos baús,
    // pelo ícone do baú ou pela faixa "Recuperar", ela fica.
    const TELA_BAUS = '.aviso-novidades[aria-labelledby="resgate-titulo"]';
    const TELA_PASSE = '.aviso-novidades:is([aria-labelledby="marco-passe-titulo"],[aria-labelledby="fim-do-passe-titulo"])';
    // só as que o jogo abre por tempo (a Segunda Chance é você que abre) e que têm o "Agora não": sem ele não daria para fechar
    const TELA_OFERTAS = `.aviso-novidades:is(${['oferta', 'promocao', 'promocao-mascotes', 'promocao-de-evento', 'pacote-espectral', 'elixir-do-feriado', 'black-friday', 'feira'].map((t) => `[aria-labelledby="${t}-titulo"]`).join(',')}):has(.promocao__agora-nao)`;
    const estiloAvisos = document.createElement('style'); estiloAvisos.id = 'bot-calibia-avisos-estilo';
    let abriuBausEm = 0;
    function aplicarAvisos() {
      const oc = (Array.isArray(CONFIG.avisosOcultos) ? CONFIG.avisosOcultos : []).filter((k) => k in NOMES_AVISOS);
      const css = oc.map((k) => `.aviso-fixo.aviso-fixo--${k}{display:none!important}`).join('') + (CONFIG.deixarBaus ? ':root[data-bc-baus-deixados] :is(.aviso-fixo--resgate,.resgate-faixa){display:none!important}' : '') + (CONFIG.semTelaBaus || CONFIG.deixarBaus ? `:root:not([data-bc-baus]) ${TELA_BAUS}{display:none!important}` : '') + (CONFIG.semTelaPasse ? `${TELA_PASSE}{display:none!important}` : '') + (CONFIG.semTelaOfertas ? `${TELA_OFERTAS}{display:none!important}` : '');
      if (estiloAvisos.textContent !== css) estiloAvisos.textContent = css;
      if (css && !estiloAvisos.isConnected) document.head.appendChild(estiloAvisos); else if (!css) estiloAvisos.remove();
    }
    const cliqueNosBaus = (e) => { if (e.target.closest?.('.aviso-fixo--resgate, .resgate-faixa')) { abriuBausEm = Date.now(); document.documentElement.dataset.bcBaus = '1'; } };
    document.addEventListener('click', cliqueNosBaus, true);
    function dizerAgoraNao(tela, qual) {
      const nao = tela.querySelector('.promocao__agora-nao');
      if (nao && !nao.disabled) { nao.click(); status(`${qual}: tela fechada com "Agora não"`); }
    }
    const timerTelas = setInterval(() => {
      const passe = CONFIG.semTelaPasse && document.querySelector(TELA_PASSE);
      if (passe) dizerAgoraNao(passe, '🎟️ oferta do passe');
      const oferta = CONFIG.semTelaOfertas && document.querySelector(TELA_OFERTAS);
      if (oferta) dizerAgoraNao(oferta, '🛒 oferta da Loja');
      const tela = document.querySelector(TELA_BAUS), raiz = document.documentElement;
      if (!tela) { if (raiz.dataset.bcBaus && Date.now() - abriuBausEm > 2000) delete raiz.dataset.bcBaus; return; }
      if (!(CONFIG.semTelaBaus || CONFIG.deixarBaus) || raiz.dataset.bcBaus) return;
      dizerAgoraNao(tela, '🎁 baús ficaram para trás');
    }, 400);
    aplicarAvisos();
    painel.querySelector('[data-cfg="deixarBaus"]').addEventListener('change', (e) => {
      const cx = e.target, n = resgateJogo?.n;
      if (cx.checked && n && e.isTrusted && !confirm(`Sempre deixar para trás os baús que não couberem na mochila?\n\n${n === 1 ? 'O baú que está esperando agora se perde' : `Os ${n} baús que estão esperando agora se perdem`} de vez, com o que tem dentro.`)) { cx.checked = false; cx.dispatchEvent(new Event('change', { bubbles: true })); return; }
      setTimeout(() => { avisouResgate = ''; esperaDeixarBaus = 0; if (CONFIG.deixarBaus) { estadoJogo = null; lerEstadoDoJogo(0).catch(() => {}); } }, 0);
    });
    for (const k of ['deixarBaus', 'semTelaBaus', 'semTelaPasse', 'semTelaOfertas', 'avisosOcultos']) painel.querySelector(`[data-cfg="${k}"]`).addEventListener('change', () => setTimeout(aplicarAvisos, 0));
    painel.querySelector('[data-cfg="janelasNaPagina"]').addEventListener('change', () => setTimeout(() => { if (CONFIG.janelasNaPagina) try { window.documentPictureInPicture?.window?.close(); } catch {} }, 0));
    if (window.__botCalibiaResize) removeEventListener('resize', window.__botCalibiaResize); // não deixa um bot antigo reaplicar a tela
    window.__botCalibiaResize = () => { clearTimeout(aplicarTela.t); aplicarTela.t = setTimeout(aplicarTela, 300); };
    addEventListener('resize', window.__botCalibiaResize);
    aplicarTela();

    // ---------- 🖥️ Painel de contas: ler e mudar as opções do bot de fora (bot sem janela, rodar.js) ----------
    // Lê os mesmos controles do painel do bot e da janela de Configurações (rótulo, dica, tipo e valor) e muda
    // um deles do mesmo jeito que um clique faria, para valerem as mesmas regras e o mesmo salvamento.
    const SEL_PAINEL_EXTERNO = /^\[data-(cfg|t|sw|bau|o|q|r)="[A-Za-z0-9_-]{1,40}"\]$/;
    // 🎯 escolhas das janelas de Chaves, Masmorras e Contratos, para o painel de contas (o que o bot faz, não só ligar)
    const slugPainel = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || 'x';
    const NOMES_MODO = { normal: 'Normal', dificil: 'Difícil', pesadelo: 'Pesadelo' };
    function escolhasParaPainel() {
      const nv = meuNivel(), grupos = [], lerDoJogo = [];
      const gk = { nome: '🗝️ Chaves: o bot entrega ao Tom o que estas chaves pedem', campos: [] };
      for (const m of masmorrasConhecidas) gk.campos.push({ sel: `[data-esc="chave--${slugPainel(m.nome)}"]`, rotulo: m.nome, tipo: 'checkbox', valor: masmorrasChave.includes(m.nome),
        dica: `${m.chave || 'chave'} · ${m.qtd || 0} na mochila · próxima chave: ${m.entregues ?? 0}/${m.total ?? 0} espólios` });
      if (!gk.campos.length) { gk.nome += ' (lendo do jogo: feche e abra o Configurar de novo em 1 minuto)'; lerDoJogo.push('chaves'); }
      grupos.push(gk);
      const gd = { nome: '⚔️ Masmorras: o bot entra nas marcadas (em rodízio), na dificuldade escolhida', campos: [] };
      for (const d of dungeonsConhecidas.filter((x) => !x.fechada && x.nivel <= nv)) {
        const s = slugPainel(d.id), k = chavesDe(d.id);
        gd.campos.push({ sel: `[data-esc="dung--${s}"]`, rotulo: `${d.nome} (nível ${d.nivel})`, tipo: 'checkbox', valor: masmorrasEntrar.includes(d.id), dica: `${d.linha || ''} · chaves: ${k ?? '?'}` });
        gd.campos.push({ sel: `[data-esc="modo--${s}"]`, rotulo: `${d.nome}: dificuldade`, tipo: 'select', valor: modoDe(d.id), opcoes: Object.entries(NOMES_MODO), dica: 'Sobe sozinho se o modo já deu todo o Domínio' });
      }
      if (!gd.campos.length) { gd.nome += dungeonsConhecidas.length ? ' (nenhuma liberada no nível do herói)' : ' (lendo do jogo: feche e abra o Configurar de novo em 1 minuto)'; if (!dungeonsConhecidas.length) lerDoJogo.push('masmorrasLer'); }
      grupos.push(gd);
      const gc = { nome: '👹 Contratos: chefes do Tom que o bot faz (em rodízio com os marcados)', campos: [] };
      const libera = (c) => Math.max(c.contratoNv || 0, c.luta || 0);
      for (const c of chefesConhecidos.filter((x) => x.ativa || libera(x) <= nv)) gc.campos.push({ sel: `[data-esc="chefe--${slugPainel(c.nome)}"]`, rotulo: c.nome + (c.doDia ? ' ★ do dia' : ''),
        tipo: 'checkbox', valor: chefesMarcados.includes(c.nome), dica: `${c.area || ''} · luta nv ${c.luta ?? '?'} · ${c.situacao || ''}` });
      if (!gc.campos.length) { gc.nome += chefesConhecidos.length ? ' (nenhum liberado no nível do herói)' : ' (lendo do jogo: feche e abra o Configurar de novo em 1 minuto)'; if (!chefesConhecidos.length) lerDoJogo.push('chefes'); }
      grupos.push(gc);
      const gb = { nome: '⚔️ Batalhas (janela ⚔️ do bot): o que o bot faz sozinho', campos: [
        { sel: '[data-esc="bat--arena"]', rotulo: '🏟️ Arena: lutar sozinho (todas as lutas do dia)', tipo: 'checkbox', valor: !!batalhas.arena },
        { sel: '[data-esc="bat--arenainscrever"]', rotulo: '🏟️ Arena: ficar inscrito (pode ser desafiado)', tipo: 'checkbox', valor: !!batalhas.arenaInscrever },
        { sel: '[data-esc="bat--abismo"]', rotulo: '🕳️ Abismo: descer sozinho', tipo: 'checkbox', valor: !!batalhas.abismo },
        { sel: '[data-esc="bat--mundosala"]', rotulo: '🌍 Chefe do Mundo: entrar numa sala', tipo: 'checkbox', valor: !!batalhas.mundoSala },
        { sel: '[data-esc="bat--mundopreparo"]', rotulo: '🌍 Chefe do Mundo: salvar a preparação', tipo: 'checkbox', valor: !!batalhas.mundoPreparo },
      ] };
      grupos.push(gb);
      if (lerDoJogo.length && !ocupado) (async () => { for (const t of lerDoJogo) await executar(t).catch(() => {}); })();
      return { titulo: '🎯 Chaves, masmorras e contratos', grupos };
    }
    function mudarEscolhaPainel(tipo, slug, valor) {
      const on = !!valor, junta = (lista, x) => on ? [...new Set([...lista, x])] : lista.filter((y) => y !== x);
      if (tipo === 'bat') {
        const k = { arena: 'arena', arenainscrever: 'arenaInscrever', abismo: 'abismo', mundosala: 'mundoSala', mundopreparo: 'mundoPreparo' }[slug]; if (!k) return false;
        batalhas[k] = on; persistir(); ligarBatalhas(); if (janelaBat) renderJanelaBat();
        status(`⚔️ batalhas: ${k} ${on ? 'ligado' : 'desligado'}`); return true;
      }
      if (tipo === 'chave') {
        const m = masmorrasConhecidas.find((x) => slugPainel(x.nome) === slug); if (!m) return false;
        masmorrasChave = junta(masmorrasChave, m.nome);
        status(masmorrasChave.length ? `chaves: faz ${masmorrasChave.join(', ')}` : 'chaves: nenhuma masmorra marcada');
      } else if (tipo === 'chefe') {
        const c = chefesConhecidos.find((x) => slugPainel(x.nome) === slug); if (!c) return false;
        chefesMarcados = junta(chefesMarcados, c.nome);
        status(chefesMarcados.length ? `contrato: faz ${chefesMarcados.join(', ')}` : CONFIG.chefeDoDia ? 'contrato: só o Chefe do dia' : 'contrato: nenhum chefe marcado');
      } else {
        const d = dungeonsConhecidas.find((x) => slugPainel(x.id) === slug); if (!d) return false;
        if (tipo === 'dung') {
          masmorrasEntrar = junta(masmorrasEntrar, d.id);
          status(masmorrasEntrar.length ? `masmorras: entra em ${masmorrasEntrar.length} masmorra(s)` : 'masmorras: nenhuma marcada');
        } else {
          const v = String(valor); if (!NOMES_MODO[v]) return false;
          masmorraModos[d.id] = v; if (d.id === CONFIG.masmorraId) masmorraModo = v;
          status(`masmorras: ${d.nome} no ${NOMES_MODO[v]}`);
        }
      }
      persistir();
      desenhouChaves = desenhouDung = desenhouChefes = '';
      try { renderJanelaChaves(); renderJanelaMasmorras(); renderJanelaChefes(); } catch {}
      return true;
    }
    function controlesParaPainel() {
      const txt = (e) => (e?.textContent || '').replace(/\s+/g, ' ').trim();
      const campo = (inp, sel, rotulo, dica) => {
        const base = { sel, rotulo: rotulo || inp.placeholder || inp.dataset.cfg || sel, dica: dica || '' };
        if (inp.matches('[data-t]')) return { ...base, tipo: 'checkbox', valor: inp.classList.contains('on') };
        if (inp.matches('[data-sw]')) return { ...base, tipo: 'checkbox', valor: inp.classList.contains('on') };
        if (inp.tagName === 'SELECT') return { ...base, tipo: 'select', valor: inp.value, opcoes: [...inp.options].map((o) => [o.value, txt(o)]) };
        if (inp.type === 'checkbox') return { ...base, tipo: 'checkbox', valor: inp.checked };
        return { ...base, tipo: ['number', 'time'].includes(inp.type) ? inp.type : 'text', lista: !!inp.dataset.lista || inp.type === 'hidden', valor: inp.value, min: inp.min || null, max: inp.max || null, step: inp.step || null };
      };
      const selDe = (inp) => { for (const a of ['cfg', 't', 'sw', 'bau', 'o', 'q', 'r']) if (inp.dataset[a] !== undefined) return `[data-${a}="${inp.dataset[a]}"]`; return null; };
      try { preencherConfig(); } catch {} // a janela de Configurações só preenche os campos ao abrir
      const secoes = [];
      // painel principal: o que liga e desliga (baús, venda, espólios, coleção, módulos) e as escolhas de cada um
      const corpo = painel.querySelector('.bc-corpo');
      if (corpo) {
        let grupo = null;
        const principal = { titulo: '🤖 Ligar e desligar', grupos: [] };
        for (const filho of corpo.children) {
          if (filho.tagName === 'H4') { grupo = { nome: txt(filho), campos: [] }; principal.grupos.push(grupo); continue; }
          if (!grupo) continue;
          for (const inp of filho.matches('[data-t],[data-sw],input') ? [filho] : filho.querySelectorAll('[data-sw],input[data-bau],input[data-o],input[data-q],input[data-r]')) {
            const sel = selDe(inp); if (!sel) continue;
            const rot = inp.matches('[data-t]') ? 'Ligado' : inp.matches('[data-sw]') ? txt(inp.parentElement.querySelector('.bc-mn')?.firstChild) : txt(inp.closest('label')) || inp.closest('label')?.title;
            grupo.campos.push(campo(inp, sel, rot, inp.closest('label')?.title || inp.title));
          }
        }
        principal.grupos = principal.grupos.filter((g) => g.campos.length);
        secoes.push(principal);
      }
      // janela de Configurações, com as mesmas abas e grupos
      const raiz = cfgRaiz;
      if (raiz) {
        const titulos = Object.fromEntries([...raiz.querySelectorAll('[data-tab]')].map((b) => [b.dataset.tab, txt(b)]));
        for (const sec of raiz.querySelectorAll('section[data-aba]')) {
          if (['diag', 'backup'].includes(sec.dataset.aba)) continue;
          const s = { titulo: titulos[sec.dataset.aba] || sec.dataset.aba, grupos: [] };
          for (const gp of sec.querySelectorAll('.gp')) {
            const g = { nome: txt(gp.querySelector('h5')), campos: [] };
            for (const linha of gp.querySelectorAll('.bc-cf')) {
              const span = linha.querySelector(':scope > span');
              const inps = [...linha.querySelectorAll('[data-cfg]')].filter((i) => i.matches('input,select'));
              const horario = inps.length === 2 && inps.every((i) => i.type === 'time');
              inps.forEach((inp, n) => g.campos.push(campo(inp, `[data-cfg="${inp.dataset.cfg}"]`,
                horario ? (n ? 'Até as' : 'Funcionar a partir das') : (txt(span) || g.nome) + (inps.length > 1 ? ` (${n + 1})` : ''), span?.title)));
            }
            if (g.campos.length) s.grupos.push(g);
          }
          if (s.grupos.length) secoes.push(s);
        }
      }
      try { secoes.splice(1, 0, escolhasParaPainel()); } catch {}
      return { heroi: NOME_HEROI, versao: typeof GM_info !== 'undefined' ? GM_info.script?.version : null, secoes };
    }
    function mudarParaPainel(sel, valor) {
      const mEsc = /^\[data-esc="(chave|dung|modo|chefe|bat)--([a-z0-9-]{1,34})"\]$/.exec(String(sel));
      if (mEsc) return mudarEscolhaPainel(mEsc[1], mEsc[2], valor);
      if (!SEL_PAINEL_EXTERNO.test(String(sel))) return false;
      const inp = painel.querySelector(sel) || cfgRaiz?.querySelector(sel);
      if (!inp) return false;
      if (inp.matches('[data-t],[data-sw]')) { if (inp.classList.contains('on') !== !!valor) inp.click(); return true; }
      if (inp.type === 'checkbox') { if (inp.checked !== !!valor) { inp.checked = !!valor; inp.dispatchEvent(new Event('change', { bubbles: true })); } return true; }
      inp.value = String(valor ?? '');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
    api.paraPainel = { ler: controlesParaPainel, mudar: mudarParaPainel };

    window.botCalibia = api;
    window.botBaus = api; // compatibilidade

    // ---------- ⚙️ Configurações numa janela própria, organizada em abas ----------
    // As linhas de configuração (com os seus eventos) saem do painel e vão para abas por assunto. Uma linha nova que
    // ainda não tenha lugar aparece em "Outros", então nada some.
    const ABAS_CFG = [
      ['geral', '⚙️ Geral', [['📍 Onde caçar', ['areaFixa', 'areaPorNivel', 'areaNivelFolga', 'areaFixaMissoes', 'cacarSempre', 'areaManualMin']], ['Funcionamento', ['horarioAtivo', 'horarioInicio', 'vigiarOutroBot', 'retomarOutraSessaoMin']], ['Avisos', ['notificar', 'pedirDoacao', 'pedirAmizade', 'mostrarOnline']], ['Ritmo das leituras', ['checarMochilaACadaMs', 'conquistasACadaMin', 'acompanharACadaMin']]]],
      ['caca', '🎯 Caça e missões', [['🎯 Prioridade', ['ordemAreas']], ['Dia a dia', ['resgatarDiaria', 'premioDiaria', 'passeBatalha', 'missaoDeCaca', 'cacarBestiario', 'cacarColecao']], ['💎 Encantos', ['encantoArea', 'encantoChefe']], ['👥 Grupo', ['missaoGrupo', 'grupoACadaMin']], ['🧪 Poções', ['comprarPocoes', 'pocoesVida', 'pocoesMana', 'pocaoTipo', 'pocoesAntesDaLuta']], ['🧴 Elixir do Caçador', ['elixirCacador', 'elixirReserva', 'elixirDuracao', 'elixirFolgaNivel']], ['❤️ Segurança', ['pararHpPct', 'voltarHpPct']]]],
      ['venda', '💰 Venda e Mercado', [['Venda', ['vendaACadaMin', 'espolioACadaMin', 'colecaoACadaMin', 'mochilaMinLivres', 'reservaPorClasse']], ['🛡️ Nunca vender', ['rotulo-protegidos', 'espoliosProtegidos']], ['🏷️ Mercado', ['anunciarMercado', 'mercadoFator', 'mercadoVagasLivres', 'mercadoBaixarHoras', 'mercadoBaixarPct']]]],
      ['equip', '⚒️ Equipamento', [['Equipar', ['equiparMelhor', 'equiparJoias']], ['Ferreiro', ['desmancharSobras', 'forjarSobras']]]],
      ['luta', '⚔️ Masmorras e chefes', [['Masmorras', ['masmorraACadaMin', 'chaveACadaMin', 'chavesGuardar', 'chavesDeReserva', 'lutaMaxMin', 'descerAposDerrota', 'pausaAposDerrotaMin']], ['Contratos de chefes', ['contratoACadaMin', 'chefeDoDia', 'chefePularOuro']], ['🌍 Chefe do Mundo', ['chefeMundo', 'devoradorAtacar']]]],
      ['tela', '🖥️ Tela', [['Jogo no computador', ['larguraJogo', 'separarQuadros', 'chatJogoFixo']], ['Na Caça', ['semBotaoChatCaca', 'semAmigosCaca']], ['🔔 Avisos do jogo', ['deixarBaus', 'semTelaBaus', 'semTelaPasse', 'semTelaOfertas', 'avisosOcultos']], ['Bot', ['janelasNaPagina', 'barraAtalhos', 'mostrarBarra', 'iconesOcultos', 'skin']]]],
      ['diag', '🔌 Diagnóstico', [['Rotinas, conexões e servidor', ['diag']]]],
        ['backup', '💾 Backup', [['Levar para outro navegador', ['backup']], ['Padrões', ['padrao']]]],
    ];
    const CSS_CFG = `<style>
    .jc{font:13px/1.35 system-ui,sans-serif;color:#f3e9d2;background:#2a2118;box-sizing:border-box;height:100%;display:flex;flex-direction:column}
    .jc h3{margin:0;padding:10px 12px 8px;font-size:15px;display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:move;flex:none;border-bottom:1px solid #8a6a2f55}
    .jc .x{background:none;border:0;color:inherit;font-size:15px;padding:0 4px;cursor:pointer}
    .jc .busca{flex:1;max-width:190px;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;font-size:12px;padding:3px 8px;cursor:text}
    .jc .corpo{display:flex;flex:1;min-height:0}
    .jc nav{flex:none;width:158px;display:flex;flex-direction:column;gap:2px;padding:8px 6px 10px 8px;overflow-y:auto}
    .jc nav button{text-align:left;background:none;border:0;border-radius:8px;color:#c9b48a;padding:7px 9px;cursor:pointer;font:inherit;font-size:12.5px}
    .jc nav button:hover{background:#3a2c1a88}
    .jc nav button.on{background:#3a2c1a;color:#ffd36b;font-weight:700;box-shadow:inset 3px 0 0 #c9a04a}
    .jc .conteudo{flex:1;overflow-y:auto;padding:8px 12px 14px;border-left:1px solid #8a6a2f44}
    .jc section{display:none}.jc section.on{display:block}
    .jc .gp{margin-bottom:10px;padding:6px 10px 8px;border:1px solid #8a6a2f44;border-radius:8px;background:#3a2c1a55}
    .jc .gp h5{margin:0 0 2px;font-size:11px;color:#c9b48a;text-transform:uppercase;letter-spacing:.04em}
    .jc .bc-cf{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:5px;font-size:12.5px}
    .jc .bc-cf span[title]{text-decoration:underline dotted #8a6a2f;text-underline-offset:3px;cursor:help}
    .jc .bc-cf input[type=number]{width:62px;background:#1a140e;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:2px 4px;text-align:right}
    .jc .bc-cf input[type=text]{flex:1;min-width:0;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:3px 6px}
    .jc .bc-cf input[type=time]{background:#1a140e;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:1px 3px}
    .jc .bc-cf input[type=checkbox]{accent-color:#c9a04a;margin:0;width:16px;height:16px}
    .jc .bc-cf select,.jc .bc-cf button{background:#1a140e;color:#ffd36b;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:2px 6px}
    .jc .bc-dica{font-size:11.5px;opacity:.75;margin:2px 0 6px}
    .jc .bc-acoes{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
    .jc .bc-link{background:#3a2c1a;border:1px solid #8a6a2f;border-radius:6px;color:#ffd36b;font-size:12px;cursor:pointer;padding:4px 10px;text-decoration:none}
    .jc .bc-link:hover{background:#4a3a26}
    .jc .vazio{opacity:.6;font-size:12px;padding:10px}
    .jc .bc-cf.esc,.jc .gp.esc,.jc .bc-dica.esc,.jc .bc-acoes.esc,.jc .vazio.esc{display:none}
  @media (max-width:700px){
  #bot-calibia-janela-cfg{left:4px!important;right:4px!important;top:4px!important;width:auto!important;height:calc(100dvh - 8px)!important;max-height:none!important;resize:none!important}
  .jc h3{flex-wrap:wrap;padding:8px 10px 6px}
  .jc h3 .busca{order:3;flex-basis:100%;max-width:none;font-size:14px;padding:6px 10px}
  .jc .corpo{flex-direction:column}
  .jc nav{width:auto;flex-direction:row;overflow-x:auto;gap:4px;padding:6px 8px;border-bottom:1px solid #8a6a2f44;scrollbar-width:none}
  .jc nav button{flex:none;white-space:nowrap;padding:8px 10px;font-size:13px;border:1px solid #8a6a2f55}
  .jc nav button.on{box-shadow:inset 0 -3px 0 #c9a04a}
  .jc .conteudo{border-left:0;padding:8px 10px 16px}
  .jc .bc-cf{font-size:14px;margin-top:8px}
  .jc .bc-cf input[type=number]{width:72px;font-size:14px;padding:5px 6px}
  .jc .bc-cf input[type=text],.jc .bc-cf select,.jc .bc-cf button,.jc .bc-cf input[type=time]{font-size:14px;padding:5px 8px}
  .jc .bc-cf input[type=checkbox]{width:22px;height:22px}
  .jc .bc-link{font-size:14px;padding:8px 12px}
  .jc .x{font-size:20px;padding:2px 8px}
  }
    </style>`;
    const HTML_JANELA_CFG = `${CSS_CFG}<div class="jc"><h3><span>⚙️ Configurações · ${esc(NOME_HEROI || 'Bot Calibia')}</span><input class="busca" data-jcfg="busca" placeholder="🔎 procurar…" autocomplete="off"><button class="x" data-jcfg="fechar" title="Fechar">✕</button></h3><div class="corpo"><nav data-jcfg="nav"></nav><div class="conteudo" data-jcfg="slot"></div></div></div>`;
    const cfgOrganizada = document.createElement('div');
    let abaCfg = 'geral', janelaCfg = null, botoesAbasCfg = [];
    (function organizarConfig() {
      const velha = painel.querySelector('.bc-config'); if (!velha) return;
      const linhas = {};
      const chaveDa = (d) => d.querySelector('[data-cfg]')?.dataset.cfg || (d.querySelector('.bc-abrir-skins') ? 'skin' : /nunca vende/i.test(d.innerText) ? 'rotulo-protegidos' : null);
      for (const d of [...velha.children]) {
        if (d.matches('.bc-cf')) { const k = chaveDa(d) || ('outro-' + Object.keys(linhas).length); (linhas[k] ||= []).push(d); }
        else if (d.matches('.bc-diag-bloco')) { (linhas.diag ||= []).push(d); }
      else if (d.matches('.bc-dica, .bc-acoes')) { const k = d.querySelector('[data-a="cfg-padrao"]') ? 'padrao' : (d.closest('.bc-diag-bloco') ? 'diag' : 'backup'); (linhas[k] ||= []).push(d); }
      }
      velha.querySelector('[data-a="cfg-fechar"]')?.remove(); // a janela tem o ✕
      const usados = new Set();
      const nav = [], secoes = [];
      for (const [id, titulo, grupos] of ABAS_CFG) {
        const sec = document.createElement('section'); sec.dataset.aba = id;
        for (const [nome, chaves] of grupos) {
          const gp = document.createElement('div'); gp.className = 'gp'; gp.innerHTML = `<h5>${nome}</h5>`;
          for (const k of chaves) for (const d of linhas[k] || []) { gp.appendChild(d); usados.add(k); }
          if (gp.children.length > 1) sec.appendChild(gp);
        }
        nav.push([id, titulo]); secoes.push(sec);
      }
      const sobra = Object.keys(linhas).filter((k) => !usados.has(k));
      if (sobra.length) {
        const sec = document.createElement('section'); sec.dataset.aba = 'outros';
        const gp = document.createElement('div'); gp.className = 'gp'; gp.innerHTML = '<h5>Outros</h5>';
        for (const k of sobra) for (const d of linhas[k]) gp.appendChild(d);
        sec.appendChild(gp); nav.push(['outros', '🧩 Outros']); secoes.push(sec);
      }
      cfgOrganizada.className = 'cfg-org';
      cfgOrganizada.innerHTML = `<div data-nav="1">${nav.map(([id, t]) => `<button type="button" data-tab="${id}">${t}</button>`).join('')}</div>`;
      botoesAbasCfg = [...cfgOrganizada.querySelectorAll('[data-tab]')];
    for (const s of secoes) cfgOrganizada.appendChild(s);
      cfgOrganizada.insertAdjacentHTML('beforeend', '<div class="vazio esc" data-jcfg="nada">Nada encontrado.</div>');
      cfgRaiz = cfgOrganizada;
      velha.remove();
    })();
    // ---------- 🖼️ Imagens do jogo: lista as imagens do jogo para ver e baixar ----------
    // Junta as imagens já carregadas na página, os caminhos fixos do código do jogo, os itens (ficha do jogo),
    // os monstros e os cenários (catálogo). As que não existem no servidor somem da lista sozinhas.
    const PASTAS_IMG = { itens: '🎒 Itens', monstros: '👾 Monstros', cenarios: '🏞️ Cenários', herois: '🧙 Heróis', baus: '🎁 Baús', cidade: '🏘️ Cidade', ui: '🖼️ Interface', magias: '✨ Magias', encantos: '💎 Encantos', gemas: '💠 Gemas', dominio: '🏅 Domínio', 'talentos-v2': '🌟 Talentos', efeitos: '🔥 Efeitos', dungeon: '🏰 Masmorras', noticias: '📰 Notícias' };
    let secImagensCfg = null;
    let imagensJogo = null, lendoImagens = null, filtroImg = { q: '', pasta: '' }, limiteImg = 240, confirmarImgAte = 0;
    const caminhoImg = (u) => { try { const x = new URL(u, location.origin); return x.origin === location.origin && /^\/assets\/.+\.(webp|png|jpe?g|gif|svg)$/i.test(x.pathname) ? x.pathname : null; } catch { return null; } };
    async function juntarImagensDoJogo() {
      const mapa = new Map(); // caminho → { url, nome, pasta, rotulo }
      const add = (u, rotulo, skin) => {
        const c = caminhoImg(u); if (!c) return;
        if (mapa.has(c)) { const x = mapa.get(c); if (rotulo && (skin || !x.rotulo)) x.rotulo = rotulo; if (skin) x.skin = true; return; }
        const partes = c.split('/');
        mapa.set(c, { url: c, nome: decodeURIComponent(partes.at(-1)), pasta: partes.length > 3 ? partes[2] : 'outros', rotulo: rotulo || '', skin: !!skin || /^\/assets\/(ui\/moldura|efeitos\/ultimate-|itens\/animadas\/|itens\/astral-|mascotes\/)/.test(c) });
      };
      for (const e of performance.getEntriesByType('resource')) add(e.name);
      for (const a of (window.__assetsToDownload || [])) add(a?.url, a?.name);
      let texto = '';
      try {
        const url = [...document.querySelectorAll('script[src]')].map((x) => x.src).find((u) => u.startsWith(location.origin) && /\/assets\/index-[\w-]+\.js/.test(u));
        if (url) texto = await (await fetch(url)).text();
      } catch {}
      for (const u of texto.match(/\/assets\/[\w./-]+\.(?:webp|png|jpe?g|gif|svg)/g) || []) add(u);
      // nomes de arquivo dos monstros e cenários que o jogo troca (oT=e=>Tabela[e]??e)
      let troca = {};
      try {
        const fn = texto.match(/\/assets\/cenarios\/\$\{([\w$]+)\(e\)\}/)?.[1];
        const re = (x) => x.replace(/\$/g, '\\$');
        const nT = fn && texto.match(new RegExp(`[,;\\s]${re(fn)}=e=>([\\w$]+)\\[e\\]\\?\\?e`))?.[1];
        const m = nT && texto.match(new RegExp(`[,;\\s]${re(nT)}=(\\{[^{}]*\\})`));
        if (m) troca = Function(`return ${m[1]}`)();
      } catch {}
      const arq = (id) => troca[id] ?? id;
      const ficha = await carregarFichaDoJogo().catch(() => null);
      for (const [id, d] of Object.entries(ficha?.R || {})) add(`/assets/itens/${d?.icone ?? d?.base ?? id}.webp`, d?.nome);
      for (const id of ficha?.R ? idsPecasAltas() : []) add(`/assets/itens/${ficha.R[id].icone ?? id}.webp`, `${ficha.R[id].nome} (nível ${ficha.R[id].nivel})`);
      const cat = await lerCatalogo().catch(() => null);
      const monstros = Array.isArray(cat?.monstros) ? cat.monstros.map((m) => [m.id, m]) : Object.entries(cat?.monstros || {});
      for (const [id, m] of monstros) if (id) add(`/assets/monstros/${arq(id)}.webp`, m?.nome);
      for (const a of cat?.areas || []) { add(`/assets/cenarios/${arq(a.id)}.webp`, a.nome); add(`/assets/cenarios/${arq(a.id)}-mini.webp`, `${a.nome} (miniatura)`); }
      for (const c of ficha?.chefes || []) add(`/assets/monstros/${arq(c.arte)}.webp`, c.nome);
      // ✨ skins: o jogo monta esses caminhos na hora (visual, mascote, arma animada, Conjunto Astral, ultimate), então o bot
      // monta os candidatos pelas listas das Skins oficiais e confere no servidor quais existem (um arquivo que não existe vem como página, não imagem)
      const cand = [];
      const CLS = ['guerreiro', 'arqueiro', 'mago'], SEXOS = [['masculino', '♂'], ['feminino', '♀']];
      const vis = new Map(OFICIAIS.visual.map(([v, n]) => [+v, n]));
      const maxV = Math.max(...vis.keys(), 0) + 5;
      for (let v = 1; v <= maxV; v++) for (const c of CLS) for (const [sx, sim] of SEXOS) {
        const r = `Visual: ${vis.get(v) || 'versão ' + v} · ${c} ${sim}`;
        cand.push([`/assets/herois/${c}-${sx}-${v}.webp`, r], [`/assets/herois/${c}-${sx}-${v}-rosto.webp`, r + ' (rosto)']);
      }
      const monstroDoMascote = {}; // {id:`leao`,nome:l(`Leão`,`Lion`),monstro:`lion`…}: o mascote usa a arte desse monstro
      for (const m of texto.matchAll(/\{id:`([\w-]+)`,nome:[\w$]+\(`[^`]*`,`[^`]*`\),monstro:`([\w-]+)`/g)) monstroDoMascote[m[1]] = m[2];
      for (const [id, n] of OFICIAIS.mascote) cand.push([`/assets/mascotes/${id}-voo.webp`, `Mascote: ${n} (voando)`], [`/assets/mascotes/${id}-golpe.webp`, `Mascote: ${n} (golpe)`], [`/assets/monstros/${arq(monstroDoMascote[id] || id)}.webp`, `Mascote: ${n}`]);
      for (const [id, n] of OFICIAIS.arma) { const a = id.replace(/^ap-/, ''); cand.push([`/assets/itens/${a}.webp`, `Arma: ${n}`], [`/assets/itens/animadas/${a}.webp`, `Arma: ${n} (animada)`], [`/assets/itens/animadas/grande/${a}.webp`, `Arma: ${n} (animada, grande)`]); }
      for (const c of CLS) for (const l of LUGARES_DO_CONJUNTO) cand.push([`/assets/itens/astral-${l}-${c}.webp`, `Conjunto Astral: ${l.replace('mao-secundaria', 'mão secundária').replace('cabeca', 'cabeça').replace('pes', 'pés')} · ${c}`]);
      for (const [id, n] of OFICIAIS.ultimate) { const tema = id === 'ultimate' ? 'abismo' : id.replace(/^ultimate-/, ''); for (const c of CLS) cand.push([`/assets/efeitos/ultimate-${tema}-${c}.webp`, `${n} · ${c}`]); }
      for (const [id, n] of OFICIAIS.moldura) cand.push([`/assets/ui/${ARQUIVO_MOLDURA[id]}.webp`, n]);
      let k = 0;
      const conferir = async () => {
        while (k < cand.length) {
          const [u, r] = cand[k++];
          if (mapa.has(u)) { add(u, r, true); continue; }
          try { const h = await fetch(u, { method: 'HEAD' }); if (h.ok && /^image\//.test(h.headers.get('content-type') || '')) add(u, r, true); } catch {}
        }
      };
      await Promise.all(Array.from({ length: 16 }, conferir));
      return [...mapa.values()].sort((a, b) => a.pasta.localeCompare(b.pasta) || a.nome.localeCompare(b.nome));
    }
    const imgsFiltradas = () => {
      const q = filtroImg.q.trim().toLowerCase();
      return (imagensJogo || []).filter((i) => !i.falhou && (!filtroImg.pasta || (filtroImg.pasta === '*skins' ? i.skin : i.pasta === filtroImg.pasta)) && (!q || `${i.nome} ${i.rotulo}${i.skin ? ' skin skins' : ''}`.toLowerCase().includes(q)));
    };
    async function baixarImagem(i) {
      const blob = await (await fetch(i.url)).blob();
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = i.nome;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    // 🗜️ zip simples (sem compressão — as imagens já vêm comprimidas), feito aqui mesmo, sem biblioteca
    const TAB_CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
    const crc32 = (u8) => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = TAB_CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
    function montarZip(arquivos) { // [{ nome, dados: Uint8Array }]
      const enc = new TextEncoder(), partes = [], central = []; let pos = 0;
      const d = new Date(), hora = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dia = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
      for (const f of arquivos) {
        const nome = enc.encode(f.nome), crc = crc32(f.dados), tam = f.dados.length;
        const h = new DataView(new ArrayBuffer(30));
        h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
        h.setUint16(10, hora, true); h.setUint16(12, dia, true); h.setUint32(14, crc, true); h.setUint32(18, tam, true); h.setUint32(22, tam, true);
        h.setUint16(26, nome.length, true); h.setUint16(28, 0, true);
        const c = new DataView(new ArrayBuffer(46));
        c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
        c.setUint16(12, hora, true); c.setUint16(14, dia, true); c.setUint32(16, crc, true); c.setUint32(20, tam, true); c.setUint32(24, tam, true);
        c.setUint16(28, nome.length, true); c.setUint32(42, pos, true);
        partes.push(h, nome, f.dados); central.push(c, nome);
        pos += 30 + nome.length + tam;
      }
      const tamCentral = central.reduce((s, x) => s + x.byteLength, 0), fim = new DataView(new ArrayBuffer(22));
      fim.setUint32(0, 0x06054b50, true); fim.setUint16(8, arquivos.length, true); fim.setUint16(10, arquivos.length, true);
      fim.setUint32(12, tamCentral, true); fim.setUint32(16, pos, true);
      return new Blob([...partes, ...central, fim], { type: 'application/zip' });
    }
    async function baixarImagensZip(lista, aoAvancar) {
      const arquivos = [], usados = new Set(); let falhas = 0;
      for (let k = 0; k < lista.length; k++) {
        const i = lista[k];
        try {
          const dados = new Uint8Array(await (await fetch(i.url)).arrayBuffer());
          let nome = i.pasta + '/' + i.nome, n = 2;
          while (usados.has(nome)) nome = i.pasta + '/' + i.nome.replace(/(\.\w+)?$/, `-${n++}$1`);
          usados.add(nome); arquivos.push({ nome, dados });
        } catch { falhas++; }
        aoAvancar?.(k + 1, lista.length);
      }
      if (!arquivos.length) throw new Error('nada baixado');
      const q = filtroImg.q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
      const nomeZip = ['calibia', filtroImg.pasta || 'imagens', q].filter(Boolean).join('-') + '.zip';
      const a = document.createElement('a'); a.href = URL.createObjectURL(montarZip(arquivos)); a.download = nomeZip;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      return { n: arquivos.length, falhas, nomeZip };
    }
    function renderImagens() {
      const sec = secImagensCfg; if (!sec) return;
      const caixa = sec.querySelector('.ji-lista'), info = sec.querySelector('.ji-info'), sel = sec.querySelector('[data-ji="pasta"]');
      if (!imagensJogo) { caixa.innerHTML = '<div class="vazio">Procurando as imagens do jogo e conferindo as skins…</div>'; return; }
      const cont = {}; for (const i of imagensJogo) if (!i.falhou) cont[i.pasta] = (cont[i.pasta] || 0) + 1;
      const total = Object.values(cont).reduce((a, b) => a + b, 0);
      const nSkins = imagensJogo.filter((i) => i.skin && !i.falhou).length;
      sel.innerHTML = `<option value="">Todas (${total})</option>` + (nSkins ? `<option value="*skins"${filtroImg.pasta === '*skins' ? ' selected' : ''}>✨ Skins (${nSkins})</option>` : '') + Object.keys(cont).sort((a, b) => (PASTAS_IMG[a] ? 0 : 1) - (PASTAS_IMG[b] ? 0 : 1) || (PASTAS_IMG[a] || a).localeCompare(PASTAS_IMG[b] || b)).map((k) => `<option value="${esc(k)}"${k === filtroImg.pasta ? ' selected' : ''}>${esc(PASTAS_IMG[k] || '📁 ' + k)} (${cont[k]})</option>`).join('');
      const lista = imgsFiltradas();
      const bt = sec.querySelector('[data-ji="todas"]');
      bt.textContent = Date.now() < confirmarImgAte ? `Confirmar: baixar ${lista.length}?` : `📥 Baixar ${lista.length}`;
      bt.disabled = !lista.length;
      const bz = sec.querySelector('[data-ji="zip"]'); if (bz && !bz.dataset.ocupado) { bz.textContent = `🗜️ Baixar ${lista.length} em .zip`; bz.disabled = !lista.length; }
      info.textContent = lista.length ? `${lista.length} ${lista.length > 1 ? 'imagens' : 'imagem'} · clique numa para ver; ⬇ baixa` : 'Nenhuma imagem com esse filtro.';
      caixa.innerHTML = lista.slice(0, limiteImg).map((i) => `<button type="button" class="ji-it" data-ji-url="${esc(i.url)}" title="${esc((i.rotulo ? i.rotulo + '\n' : '') + i.url)}"><img loading="lazy" src="${esc(i.url)}" alt=""><span>${esc(i.rotulo || i.nome.replace(/\.\w+$/, ''))}</span><i class="ji-dl" title="Baixar">⬇</i></button>`).join('')
        + (lista.length > limiteImg ? `<button type="button" class="bc-link ji-mais" data-ji="mais">mostrar mais ${Math.min(240, lista.length - limiteImg)} de ${lista.length - limiteImg}</button>` : '');
      for (const im of caixa.querySelectorAll('img')) im.addEventListener('error', () => { const it = im.closest('.ji-it'); const x = imagensJogo.find((i) => i.url === it?.dataset.jiUrl); if (x) x.falhou = true; it?.remove(); }, { once: true });
    }
    (function montarAbaImagens() {
      const navBox = cfgOrganizada.querySelector('[data-nav]'); if (!navBox) return;
      const sec = document.createElement('div'); sec.className = 'ji-sec'; secImagensCfg = sec; // fica dentro da 🔒 Área protegida
      sec.innerHTML = `<style>
        .jc .ji-barra{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:4px 0 6px}
        .jc .ji-barra input,.jc .ji-barra select{background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:6px;font:inherit;font-size:12px;padding:4px 8px}
        .jc .ji-barra input{flex:1;min-width:120px}
        .jc .ji-info{font-size:11.5px;opacity:.75;margin:0 0 6px}
        .jc .ji-lista{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:6px}
        .jc .ji-it{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px 5px;background:#1a140e;border:1px solid #8a6a2f55;border-radius:8px;color:#f3e9d2;cursor:pointer;font:inherit;min-width:0}
        .jc .ji-it:hover{border-color:#c9a04a;background:#3a2c1a}
        .jc .ji-it img{width:56px;height:56px;object-fit:contain;image-rendering:pixelated}
        .jc .ji-it span{font-size:10.5px;line-height:1.2;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .jc .ji-it.ok{border-color:#6fbf73}
        .jc .ji-mais{grid-column:1/-1;justify-self:center}
        .jc .ji-it{position:relative}
        .jc .ji-dl{position:absolute;top:3px;right:3px;font-style:normal;font-size:11px;line-height:1;padding:3px 4px;border-radius:5px;background:#2a2118ee;border:1px solid #8a6a2f;color:#ffd36b;opacity:0;transition:opacity .15s}
        .jc .ji-it:hover .ji-dl,.jc .ji-it:focus-visible .ji-dl{opacity:1}
        @media (hover:none){.jc .ji-dl{opacity:1}}
      </style><div class="gp"><h5>Imagens do jogo</h5>
        <div class="bc-dica">As imagens que o jogo usa (itens, monstros, cenários, baús, cidade, interface…). Clique numa para ver em tamanho grande (← → passam para a próxima); o ⬇ no canto baixa direto. 📥 Baixar pega todas as da lista filtrada, uma por vez (o navegador pode pedir para permitir vários downloads); 🗜️ junta todas num único .zip.</div>
        <div class="ji-barra"><input data-ji="busca" placeholder="🔎 nome do item, monstro ou arquivo…" autocomplete="off"><select data-ji="pasta"></select></div>
        <div class="ji-barra"><button type="button" class="bc-link" data-ji="todas">📥 Baixar</button><button type="button" class="bc-link" data-ji="zip" title="Junta todas as da lista filtrada num único arquivo .zip (separadas em pastas)">🗜️ Baixar em .zip</button><button type="button" class="bc-link" data-ji="copiar">📋 Copiar links</button><button type="button" class="bc-link" data-ji="reler" title="Procura de novo (inclui as imagens carregadas desde a última vez)">↻</button></div>
        <p class="ji-info"></p><div class="ji-lista"></div></div>`;
      sec.querySelector('[data-ji="busca"]').addEventListener('input', (e) => { filtroImg.q = e.target.value; limiteImg = 240; confirmarImgAte = 0; renderImagens(); });
      sec.querySelector('[data-ji="pasta"]').addEventListener('change', (e) => { filtroImg.pasta = e.target.value; limiteImg = 240; confirmarImgAte = 0; renderImagens(); });
      sec.addEventListener('click', async (e) => {
        const it = e.target.closest('.ji-it');
        if (it && e.target.closest('.ji-dl')) { const i = imagensJogo?.find((x) => x.url === it.dataset.jiUrl); if (i) { try { await baixarImagem(i); it.classList.add('ok'); } catch { status('imagens: não deu para baixar ' + i.nome); } } return; }
        if (it) { abrirPreviaImg(it.dataset.jiUrl); return; }
        const a = e.target.closest('[data-ji]')?.dataset.ji;
        if (a === 'mais') { limiteImg += 240; renderImagens(); }
        else if (a === 'reler') { imagensJogo = null; lendoImagens = null; abrirImagens(); }
        else if (a === 'copiar') { const l = imgsFiltradas(); try { await navigator.clipboard.writeText(l.map((i) => location.origin + i.url).join('\n')); status(`imagens: ${l.length} links copiados`); } catch { status('imagens: não deu para copiar'); } }
        else if (a === 'zip') {
          const l = imgsFiltradas(); if (!l.length) return;
          const bt = e.target.closest('[data-ji]'); if (bt.dataset.ocupado) return;
          bt.dataset.ocupado = '1'; bt.disabled = true;
          try {
            const r = await baixarImagensZip(l, (n, t) => { bt.textContent = `juntando ${n}/${t}…`; });
            status(`imagens: ${r.nomeZip} com ${r.n} imagen${r.n === 1 ? '' : 's'}${r.falhas ? ` (${r.falhas} falharam)` : ''}`);
          } catch { status('imagens: não deu para montar o .zip'); }
          delete bt.dataset.ocupado; renderImagens();
        }
        else if (a === 'todas') {
          const l = imgsFiltradas(); if (!l.length) return;
          if (Date.now() > confirmarImgAte) { confirmarImgAte = Date.now() + 5000; renderImagens(); setTimeout(renderImagens, 5100); return; }
          confirmarImgAte = 0;
          const bt = e.target.closest('[data-ji]'); let n = 0;
          for (const i of l) {
            if (!sec.isConnected && !janelaCfg) break;
            try { await baixarImagem(i); n++; } catch {}
            bt.textContent = `baixando ${n}/${l.length}…`; bt.disabled = true;
            await sleep(350);
          }
          status(`imagens: ${n} baixada${n === 1 ? '' : 's'}`); renderImagens();
        }
      });
    })();
    // 🔍 prévia: a imagem grande, com tamanho real, peso do arquivo, zoom, fundo e ← → para passar
    let previaImg = null; // { el, url, zoom, fundo }
    const FUNDOS_PREVIA = ['xadrez', 'escuro', 'claro'];
    function fecharPreviaImg() {
      if (!previaImg) return;
      previaImg.el.remove(); removeEventListener('keydown', teclaPreviaImg, true); previaImg = null;
    }
    function teclaPreviaImg(e) {
      if (!previaImg) return;
      const k = e.key;
      if (!['Escape', 'ArrowLeft', 'ArrowRight', '+', '-', '=', '0'].includes(k)) return;
      e.preventDefault(); e.stopPropagation();
      if (k === 'Escape') fecharPreviaImg();
      else if (k === 'ArrowLeft' || k === 'ArrowRight') passarPreviaImg(k === 'ArrowLeft' ? -1 : 1);
      else if (k === '0') { previaImg.zoom = 0; mostrarPreviaImg(); }
      else { previaImg.zoom = Math.max(0, Math.min(8, (previaImg.zoom || 1) + (k === '-' ? -1 : 1))); mostrarPreviaImg(); }
    }
    function passarPreviaImg(d) {
      const l = imgsFiltradas(); if (!previaImg || !l.length) return;
      const i = l.findIndex((x) => x.url === previaImg.url);
      previaImg.url = l[(i + d + l.length) % l.length].url; mostrarPreviaImg();
    }
    function abrirPreviaImg(url) {
      const raiz = janelaCfg?.raiz; if (!raiz) return;
      if (!previaImg) {
        const el = document.createElement('div'); el.className = 'ji-prev';
        el.innerHTML = `<style>
          .ji-prev{position:absolute;inset:0;z-index:5;background:#140f0af2;display:flex;flex-direction:column;font:13px/1.35 system-ui,sans-serif;color:#f3e9d2}
          .ji-prev .jp-top{display:flex;align-items:center;gap:8px;padding:9px 12px;border-bottom:1px solid #8a6a2f55}
          .ji-prev .jp-tit{flex:1;min-width:0}.ji-prev .jp-tit b{display:block;font-size:14px;color:#ffd36b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
          .ji-prev .jp-tit small{opacity:.7;font-size:11.5px;word-break:break-all}
          .ji-prev button{background:#3a2c1a;border:1px solid #8a6a2f;border-radius:6px;color:#ffd36b;font:inherit;font-size:12px;cursor:pointer;padding:4px 10px}
          .ji-prev button:hover{background:#4a3a26}.ji-prev button.on{background:#c9a04a;color:#2a2118;font-weight:700}
          .ji-prev .jp-palco{flex:1;min-height:0;overflow:auto;display:flex;align-items:center;justify-content:center;position:relative;margin:8px 12px;border:1px solid #8a6a2f44;border-radius:8px}
          .ji-prev .jp-palco.xadrez{background:repeating-conic-gradient(#3a3026 0 25%,#2a2219 0 50%) 0 0/18px 18px}
          .ji-prev .jp-palco.escuro{background:#0d0a07}.ji-prev .jp-palco.claro{background:#efe6d2}
          .ji-prev .jp-palco img{image-rendering:pixelated;margin:auto;display:block}
          .ji-prev .jp-seta{position:absolute;top:50%;transform:translateY(-50%);font-size:18px;padding:10px 12px;z-index:1;opacity:.85}
          .ji-prev .jp-seta.e{left:18px}.ji-prev .jp-seta.d{right:18px}
          .ji-prev .jp-pe{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:0 12px 10px}
          .ji-prev .jp-info{flex:1;min-width:140px;font-size:12px;opacity:.85}
        </style>
        <div class="jp-top"><div class="jp-tit"><b data-jp="nome"></b><small data-jp="cam"></small></div><button data-jp="x" title="Fechar (Esc)">✕</button></div>
        <div class="jp-palco xadrez" data-jp="palco"><img data-jp="img" alt=""></div>
        <button class="jp-seta e" data-jp="ant" title="Anterior (←)">◀</button><button class="jp-seta d" data-jp="prox" title="Próxima (→)">▶</button>
        <div class="jp-pe"><span class="jp-info" data-jp="info"></span>
          <span data-jp="zooms"><button data-jp-z="0" title="Caber na janela (0)">Caber</button> <button data-jp-z="1">1×</button> <button data-jp-z="2">2×</button> <button data-jp-z="4">4×</button></span>
          <button data-jp="fundo" title="Trocar o fundo (para ver a transparência)">◐ Fundo</button>
          <button data-jp="copiar">📋 Link</button><button data-jp="baixar">📥 Baixar</button></div>`;
        raiz.appendChild(el);
        previaImg = { el, url, zoom: 0, fundo: 0 };
        el.addEventListener('click', async (e) => {
          const z = e.target.closest('[data-jp-z]'); if (z) { previaImg.zoom = +z.dataset.jpZ; mostrarPreviaImg(); return; }
          const a = e.target.closest('[data-jp]')?.dataset.jp;
          const i = imagensJogo?.find((x) => x.url === previaImg?.url);
          if (a === 'x') fecharPreviaImg();
          else if (a === 'ant' || a === 'prox') passarPreviaImg(a === 'ant' ? -1 : 1);
          else if (a === 'fundo') { previaImg.fundo = (previaImg.fundo + 1) % FUNDOS_PREVIA.length; mostrarPreviaImg(); }
          else if (a === 'copiar' && i) { try { await navigator.clipboard.writeText(location.origin + i.url); status('imagens: link copiado'); } catch { status('imagens: não deu para copiar'); } }
          else if (a === 'baixar' && i) { try { await baixarImagem(i); e.target.textContent = '✅ Baixada'; cfgOrganizada.querySelector(`.ji-it[data-ji-url="${CSS.escape(i.url)}"]`)?.classList.add('ok'); } catch { status('imagens: não deu para baixar ' + i.nome); } }
        });
        el.querySelector('[data-jp="palco"]').addEventListener('dblclick', () => { previaImg.zoom = previaImg.zoom ? 0 : 2; mostrarPreviaImg(); });
        addEventListener('keydown', teclaPreviaImg, true);
      }
      previaImg.url = url; mostrarPreviaImg();
    }
    async function mostrarPreviaImg() {
      const p = previaImg; if (!p) return;
      const i = imagensJogo?.find((x) => x.url === p.url); if (!i) return fecharPreviaImg();
      const q = (k) => p.el.querySelector(`[data-jp="${k}"]`);
      const l = imgsFiltradas(), pos = l.findIndex((x) => x.url === i.url);
      q('nome').textContent = i.rotulo || i.nome; q('cam').textContent = i.url;
      q('palco').className = 'jp-palco ' + FUNDOS_PREVIA[p.fundo];
      q('ant').style.display = q('prox').style.display = l.length > 1 ? '' : 'none';
      q('baixar').textContent = '📥 Baixar';
      for (const b of p.el.querySelectorAll('[data-jp-z]')) b.classList.toggle('on', +b.dataset.jpZ === p.zoom);
      const img = q('img');
      const ajustar = () => {
        const w = img.naturalWidth, h = img.naturalHeight; if (!w) return;
        if (p.zoom) { img.style.width = w * p.zoom + 'px'; img.style.height = h * p.zoom + 'px'; img.style.maxWidth = img.style.maxHeight = 'none'; }
        else { const pal = q('palco'), f = Math.min((pal.clientWidth - 20) / w, (pal.clientHeight - 20) / h, 8); img.style.width = Math.round(w * f) + 'px'; img.style.height = Math.round(h * f) + 'px'; }
        const peso = i.peso ? ` · ${i.peso < 1024 ? i.peso + ' B' : (i.peso / 1024).toFixed(1).replace('.', ',') + ' KB'}` : '';
        q('info').textContent = `${w} × ${h} px${peso} · ${i.nome.split('.').pop().toUpperCase()}${pos >= 0 ? ` · ${pos + 1} de ${l.length}` : ''}`;
      };
      if (img.getAttribute('src') !== i.url) { q('info').textContent = 'carregando…'; img.onload = ajustar; img.onerror = () => { q('info').textContent = 'esta imagem não existe no servidor'; }; img.src = i.url; }
      else ajustar();
      if (i.peso == null) { i.peso = 0; fetch(i.url, { method: 'HEAD' }).then((r) => { i.peso = +r.headers.get('content-length') || 0; if (previaImg?.url === i.url) ajustar(); }).catch(() => {}); }
    }
    function abrirImagens() {
      renderImagens();
      if (imagensJogo || lendoImagens) return;
      lendoImagens = juntarImagensDoJogo().then((l) => { imagensJogo = l; }).catch(() => { imagensJogo = []; }).finally(() => { lendoImagens = null; renderImagens(); });
    }
    function mostrarAbaCfg(id) {
      if (id === 'imagens') id = 'oficiais'; // as imagens do jogo agora ficam na área protegida
      if (id === 'oficiais' && oficiaisLiberadas()) abrirImagens(); else fecharPreviaImg();
      abaCfg = id;
      for (const b of botoesAbasCfg) b.classList.toggle('on', b.dataset.tab === id);
      for (const s of cfgOrganizada.querySelectorAll('section')) s.classList.toggle('on', s.dataset.aba === id);
    }
    function filtrarCfg(txt) {
      const q = txt.trim().toLowerCase(), secs = [...cfgOrganizada.querySelectorAll('section')];
      let achou = 0;
      for (const s of secs) {
        for (const d of s.querySelectorAll('.bc-cf, .bc-dica, .bc-acoes')) { const ok = !q || d.innerText.toLowerCase().includes(q) || (d.querySelector('[title]')?.title || '').toLowerCase().includes(q); d.classList.toggle('esc', !ok); if (ok && q) achou++; }
        for (const gp of s.querySelectorAll('.gp')) gp.classList.toggle('esc', !!q && !gp.querySelector('.bc-cf:not(.esc), .bc-dica:not(.esc), .bc-acoes:not(.esc)'));
        s.classList.toggle('on', q ? !!s.querySelector('.gp:not(.esc)') : s.dataset.aba === abaCfg);
      }
      cfgOrganizada.querySelector('[data-jcfg="nada"]').classList.toggle('esc', !q || achou > 0);
      for (const b of botoesAbasCfg) b.classList.toggle('on', !q && b.dataset.tab === abaCfg);
    }
    // ---------- 🔌 Diagnóstico de API: testa as consultas (de leitura) que o jogo faz ao servidor ----------
    if (!window.__botCalibiaFetchHook) { // descobre o id do personagem a partir das consultas do jogo (só lê a URL)
      window.__botCalibiaFetchHook = true;
      const origFetch = window.fetch;
      window.fetch = function (u) {
        try { const s = typeof u === 'string' ? u : (u && u.url) || ''; const m = s.match(/\/personagens\/([0-9a-f-]{36})/) || s.match(/[?&]personagem=([0-9a-f-]{36})/); if (m) window.__botCalibiaIdPers = m[1]; } catch {}
        return origFetch.apply(this, arguments);
      };
    }
    const idPersonagem = () => { try { const i = sessionStorage.getItem('calibia.heroiDaAba'); if (i) return i; } catch {} return window.__botCalibiaIdPers || ''; }; // id do herói desta aba

    // ---------- 🔒 Skins oficiais: visual, mascote, aura, ultimate e moldura do jogo, só na sua tela (aba com senha) ----------
    // O bot troca, nas respostas do servidor que chegam ao jogo, o que o SEU herói está usando. Nada é enviado ao servidor:
    // os outros jogadores continuam vendo o herói como ele é, e ao desligar tudo volta ao normal na próxima atualização.
    // a senha da área protegida não fica escrita no bot: só o código (SHA-256) dela; o que for digitado é conferido contra ele
    const CODIGO_SENHA_OFICIAIS = '7c34f7b6ba28041ad1039548c503ce9f6a846cacff4be1ba3a24b575599f59a8';
    async function senhaOficiaisCerta(txt) {
      try {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('calibia-oficiais:' + String(txt || '').trim()));
        return [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('') === CODIGO_SENHA_OFICIAIS;
      } catch { return false; }
    }
    const CHAVE_OFICIAIS_OK = 'botCalibia.oficiais.ok', CHAVE_OFICIAIS = 'botCalibia.oficiais:' + (NOME_HEROI || '?');
    const OFICIAIS = {
      visual: [[1, 'Versão 1'], [2, 'Versão 2'], [3, 'Guarda Real'], [4, 'Rei Abóbora'], [5, 'Ceifador da Vigília'], [6, 'Corcel Real'], [7, 'Guardião Celestial'], [8, 'Traje de Feirante'], [9, 'Cavaleiro da Feira'], [10, 'Andarilho do Abismo'], [11, 'Montaria Espectral'], [12, 'Arauto Espectral'], [13, 'Corcel do Arauto'], [14, 'Lorde Demoníaco'], [15, 'Cavaleiro do Trono'], [16, 'Rei do Inverno Eterno'], [17, 'Duende de Natal'], [18, 'Traje de Noel'], [19, 'Guardião do Natal'], [20, 'Guardião na Rena de Guerra'], [21, 'Imperador Ancestral'], [22, 'Cavaleiro do Leão Dourado'], [25, 'Matador de Dragões'], [28, 'Senhor da Penumbra'], [31, 'Conde da Rosa Negra'], [34, 'Guardião de Anúbis'], [37, 'Sentinela da Fenda'], [38, 'Traje da Virada'], [39, 'Cavaleiro da Fênix']],
      mascote: [['lobo', 'Lobo'], ['urso', 'Urso'], ['leao', 'Leão'], ['escaravelho', 'Escaravelho'], ['aranha-gigante', 'Aranha Gigante'], ['dragao', 'Dragão'], ['dragao-rubro', 'Dragão Rubro'], ['diabo-de-fogo', 'Diabo de Fogo'], ['elemental-de-fogo', 'Elemental de Fogo'], ['gato-mercador', 'Gato Mercador'], ['chama-errante', 'Chama Errante'], ['corvo', 'Corvo'], ['corvo-espectral', 'Corvo Espectral'], ['morcego-mutante', 'Morcego Mutante'], ['filhote-de-rena', 'Filhote de Rena'], ['boneco-de-neve', 'Boneco de Neve'], ['fenix', 'Fênix'], ['lula-cerebral', 'Lula Cerebral'], ['grifo-real', 'Grifo Real']],
      aura: [['aura', 'Aura do Abismo'], ['aura-espectral', 'Aura Espectral'], ['aura-natal', 'Aura de Neve'], ['aura-cosmica', 'Aura Cósmica']],
      ultimate: [['ultimate', 'Ultimate do Abismo'], ['ultimate-espectral', 'Ultimate Espectral'], ['ultimate-natal', 'Golpe de Natal'], ['ultimate-cosmica', 'Ultimate Cósmica']],
      moldura: [['moldura', 'Moldura do Abismo'], ['moldura-natal', 'Moldura de Natal'], ['moldura-patrono', 'Moldura Real'], ['moldura-do-mundo', 'Moldura do Mundo']],
      conjunto: [['astral', 'Conjunto Astral']], // skins de peça: elmo, armadura, calça, botas, arma e mão secundária
      // skins de arma do Guarda-roupa (animadas); o 3º campo é a classe: a lista mostra só as da classe do herói
      arma: [['ap-varinha-da-fenix', 'Varinha da Fênix', 'mago'], ['ap-varinha-do-ceu-partido', 'Varinha do Céu Partido', 'mago'], ['ap-cajado-da-constelacao', 'Cajado da Constelação', 'mago'],
        ['ap-espada-da-geada-eterna', 'Espada da Geada Eterna', 'guerreiro'], ['ap-lamina-do-eclipse', 'Lâmina do Eclipse', 'guerreiro'], ['ap-flamberge-ardente', 'Flamberge Ardente', 'guerreiro'],
        ['ap-arco-da-aurora-boreal', 'Arco da Aurora Boreal', 'arqueiro'], ['ap-arco-do-corvo-sombrio', 'Arco do Corvo Sombrio', 'arqueiro'], ['ap-besta-runica-dos-anoes', 'Besta Rúnica dos Anões', 'arqueiro']],
    };
    const ARQUIVO_MOLDURA = { moldura: 'moldura-do-abismo', 'moldura-natal': 'moldura-natal', 'moldura-patrono': 'moldura-real', 'moldura-do-mundo': 'moldura-do-mundo' };
    const LUGARES_DO_CONJUNTO = ['arma', 'mao-secundaria', 'cabeca', 'armadura', 'pernas', 'pes'];
    const NOMES_OFICIAIS = { visual: '👤 Visual', mascote: '🐾 Mascote', aura: '✨ Aura', ultimate: '💥 Ultimate', moldura: '🖼️ Moldura', conjunto: '🛡️ Peças', arma: '🗡️ Arma' };
    const oficiaisLiberadas = () => { try { return localStorage.getItem(CHAVE_OFICIAIS_OK) === '2'; /* '2' = liberada com a senha nova: a antiga não vale mais */ } catch { return false; } };
    let oficiais = (() => { try { return JSON.parse(localStorage.getItem(CHAVE_OFICIAIS) || 'null') || {}; } catch { return {}; } })();
    const salvarOficiais = () => { try { localStorage.setItem(CHAVE_OFICIAIS, JSON.stringify(oficiais)); } catch {} pintarMolduraDoMundo(); };
    // a Moldura do Mundo vem de outra consulta do jogo (a do Chefe do Mundo): o bot a desenha no retrato do alto, com o mesmo estilo do jogo
    function pintarMolduraDoMundo() {
      const m = oficiaisLiberadas() && oficiais.ligado ? oficiais.moldura : '', R = '.retrato.cabecalho__retrato.cabecalho__retrato';
      let est = document.getElementById('bot-calibia-moldura-mundo');
      if (!est) { est = document.createElement('style'); est.id = 'bot-calibia-moldura-mundo'; document.head.appendChild(est); }
      est.textContent = m === 'moldura-do-mundo'
        ? `${R}{box-shadow:0 0 calc(16 * var(--px)) #b77bff99;border-color:#0000;position:relative;overflow:visible}${R} img{border-radius:calc(6 * var(--px))}${R}:after{content:"";z-index:1;inset:calc(-10 * var(--px));pointer-events:none;background:url(/assets/ui/moldura-do-mundo.webp) 50%/100% 100% no-repeat;position:absolute}`
        : m === 'nenhum' ? `${R}.retrato-mundo{box-shadow:none}${R}.retrato-mundo:after{display:none}` : '';
    }
    const tipoDoEnfeite = (id) => (/^aura/.test(id) ? 'aura' : /^ultimate/.test(id) ? 'ultimate' : /^moldura/.test(id) ? 'moldura' : null);
    function vestirOficiais(p, parcial) { // muda só o objeto do SEU herói numa resposta do servidor (parcial: só o que veio)
      const o = oficiais.ligado ? oficiais : {};
      if (imagemJogo('mascote') && !p.mascote && !o.mascote && (!parcial || 'mascote' in p)) p.mascote = 'lobo'; // o pet de imagem precisa de um mascote para aparecer
      if (o.visual && p.aparencia) p.aparencia = { ...p.aparencia, versao: +o.visual };
      if (o.mascote && (!parcial || 'mascote' in p)) p.mascote = o.mascote === 'nenhum' ? null : o.mascote;
      if ((o.aura || o.ultimate || o.moldura) && (!parcial || 'abismo' in p)) {
        let enf = (p.abismo?.enfeites || []).slice();
        for (const t of ['aura', 'ultimate', 'moldura']) {
          if (!o[t]) continue;
          enf = enf.filter((e) => tipoDoEnfeite(e) !== t);
          if (o[t] !== 'nenhum' && o[t] !== 'moldura-do-mundo') enf.push(o[t]); // a do Mundo não é enfeite: vai pelo pintarMolduraDoMundo
        }
        p.abismo = { ...(p.abismo || {}), enfeites: enf };
      }
      if (o.conjunto && (!parcial || 'aparenciasNosLugares' in p || 'equipamento' in p)) { // skin de cada peça vestida (o jogo desenha pelo aparenciasNosLugares)
        if (o.conjunto === 'nenhum') p.aparenciasNosLugares = {};
        else {
          const classe = p.classe || minhaClasse();
          if (classe) p.aparenciasNosLugares = Object.fromEntries(LUGARES_DO_CONJUNTO.map((l) => [l, `ap-${o.conjunto}-${l}-${classe}`]));
        }
      }
      if (o.arma && (!parcial || 'aparenciasNosLugares' in p || 'equipamento' in p)) { // skin da arma: por cima do conjunto
        const ap = { ...(p.aparenciasNosLugares || {}) };
        if (o.arma === 'nenhum') delete ap.arma; else ap.arma = o.arma;
        p.aparenciasNosLugares = ap;
      }
    }
    function mexerNasOficiais(j, aoVivo) {
      if (!oficiaisLiberadas() || !(oficiais.ligado || imagemJogo('mascote'))) return false;
      if (aoVivo) { // a conexão ao vivo da caça: o estado inteiro ou só o que mudou, sempre do seu herói
        if (j?.tipo !== 'estado' || !j.personagem || typeof j.personagem !== 'object') return false;
        vestirOficiais(j.personagem, 'parcial' in j); return true;
      }
      const meu = idPersonagem(); let mudou = false;
      const andar = (x, fundo) => {
        if (!x || typeof x !== 'object' || fundo > 7) return;
        if (Array.isArray(x)) { for (const y of x) andar(y, fundo + 1); return; }
        if (x.aparencia && typeof x.aparencia === 'object' && 'versao' in x.aparencia && ((meu && x.id === meu) || (NOME_HEROI && x.nome === NOME_HEROI))) { vestirOficiais(x); mudou = true; }
        for (const k in x) { const v = x[k]; if (v && typeof v === 'object') andar(v, fundo + 1); }
      };
      andar(j, 0);
      return mudou;
    }
    window.__botCalibiaOficiais = mexerNasOficiais; // o gancho abaixo chama sempre a versão do bot que está rodando
    if (!window.__botCalibiaOficiaisHook) {
      window.__botCalibiaOficiaisHook = true;
      const origFetch2 = window.fetch;
      window.fetch = async function (u, opt) {
        const r = await origFetch2.apply(this, arguments);
        try {
          const f = window.__botCalibiaOficiais, s = typeof u === 'string' ? u : (u && u.url) || '';
          if (!f || !r.ok || !/\/api\/v1\//.test(s) || !/json/.test(r.headers.get('content-type') || '')) return r;
          const j = await r.clone().json();
          if (!f(j)) return r;
          return new Response(JSON.stringify(j), { status: r.status, statusText: r.statusText, headers: r.headers });
        } catch { return r; }
      };
    }
    if (!window.__botCalibiaOficiaisWs) {
      window.__botCalibiaOficiaisWs = true;
      // a caça chega por uma conexão ao vivo: troca também o que vem por ela (inclusive na conexão que já estava aberta)
      const dData = Object.getOwnPropertyDescriptor(MessageEvent.prototype, 'data'), jaTrocado = new WeakMap();
      if (dData?.get) Object.defineProperty(MessageEvent.prototype, 'data', { configurable: true, enumerable: dData.enumerable, get() {
        const v = dData.get.call(this);
        try {
          const f = window.__botCalibiaOficiais, ws = this.target;
          if (!f || typeof v !== 'string' || !(ws instanceof WebSocket) || !/\/personagens\/[^/]+\/ao-vivo/.test(ws.url) || !v.includes('"estado"')) return v;
          window.__botCalibiaAoVivo = ws;
          if (jaTrocado.has(this)) return jaTrocado.get(this);
          const j = JSON.parse(v), out = f(j, true) ? JSON.stringify(j) : v;
          jaTrocado.set(this, out); return out;
        } catch { return v; }
      } });
    }
    const secOficiais = document.createElement('section'); secOficiais.dataset.aba = 'oficiais';
    cfgOrganizada.querySelector('[data-nav]').insertAdjacentHTML('beforeend', '<button type="button" data-tab="oficiais">🔒 Área protegida</button>');
    botoesAbasCfg = [...cfgOrganizada.querySelectorAll('[data-nav] [data-tab]')];
    cfgOrganizada.querySelector('[data-jcfg="nada"]').before(secOficiais);
    function renderOficiais() {
      pintarMolduraDoMundo();
      if (!oficiaisLiberadas()) {
        secOficiais.innerHTML = `<div class="gp"><h5>🔒 Área protegida</h5><div class="bc-dica">Digite a senha para liberar as skins oficiais e as imagens do jogo para ver e baixar.</div><div class="bc-cf"><input type="password" data-of="senha" placeholder="senha" autocomplete="off" style="flex:1;min-width:0;background:#1a140e;color:#f3e9d2;border:1px solid #8a6a2f;border-radius:4px;font:inherit;font-size:12px;padding:3px 6px"><button type="button" data-of="entrar">Entrar</button></div><div class="bc-dica" data-of="erro" style="color:#e89c9c"></div></div>`;
        return;
      }
      const sel = (t) => `<div class="bc-cf"><span>${NOMES_OFICIAIS[t]}</span><select data-of-sel="${t}"><option value="">do jogo (o que você usa)</option>${t === 'visual' ? '' : '<option value="nenhum">nenhum</option>'}${OFICIAIS[t].filter((x) => !x[2] || !minhaClasse() || x[2] === minhaClasse()).map(([v, n]) => `<option value="${esc(String(v))}"${String(oficiais[t] || '') === String(v) ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></div>`;
      secOficiais.innerHTML = `<div class="gp"><h5>✨ Skins oficiais do jogo</h5><div class="bc-dica">Seu herói aparece com o que você escolher <b>só na sua tela</b> (caça, masmorras, retrato, tela do Herói). Os outros jogadores continuam vendo o herói normal. Nada é comprado nem enviado ao jogo. Se uma skin do bot (🧙 Skins) estiver escolhida, ela aparece no lugar do visual.</div><div class="bc-cf"><span>Usar as skins oficiais</span><input type="checkbox" data-of="ligado"${oficiais.ligado ? ' checked' : ''}></div>${['visual', 'mascote', 'aura', 'ultimate', 'moldura', 'conjunto', 'arma'].map((t) => sel(t)).join('')}</div><div class="bc-acoes"><button type="button" class="bc-link" data-of="limpar">voltar tudo para o do jogo</button><button type="button" class="bc-link" data-of="trancar">🔒 trancar a aba</button></div>`;
      secOficiais.querySelectorAll('[data-of-sel]').forEach((s) => { s.value = String(oficiais[s.dataset.ofSel] || ''); });
      if (secImagensCfg) secOficiais.appendChild(secImagensCfg); // 🖼️ imagens do jogo (ver e baixar), só com a área liberada
    }
    function mudouOficiais(msg) { salvarOficiais(); renderOficiais(); status(msg); recarregarHeroiNaTela(); }
    function recarregarHeroiNaTela() { // fecha a conexão ao vivo da caça: o jogo reconecta sozinho em ~1 s e recebe o herói inteiro de novo
      try { const ws = window.__botCalibiaAoVivo; if (ws && ws.readyState === 1) ws.close(); } catch {}
    }
    secOficiais.addEventListener('click', (e) => {
      const b = e.target.closest('[data-of]'); if (!b) return;
      if (b.dataset.of === 'entrar') {
        const campo = secOficiais.querySelector('[data-of="senha"]');
        senhaOficiaisCerta(campo.value).then((ok) => {
          if (ok) { try { localStorage.setItem(CHAVE_OFICIAIS_OK, '2'); } catch {} renderOficiais(); if (abaCfg === 'oficiais') abrirImagens(); status('🔓 área protegida liberada'); }
          else { secOficiais.querySelector('[data-of="erro"]').textContent = 'Senha errada.'; campo.select(); }
        });
      } else if (b.dataset.of === 'limpar') { oficiais = { ligado: oficiais.ligado }; mudouOficiais('skins oficiais: tudo como no jogo'); }
      else if (b.dataset.of === 'trancar') { try { localStorage.removeItem(CHAVE_OFICIAIS_OK); } catch {} renderOficiais(); status('🔒 aba das skins oficiais trancada'); recarregarHeroiNaTela(); }
    });
    secOficiais.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('[data-of="senha"]')) secOficiais.querySelector('[data-of="entrar"]').click(); });
    secOficiais.addEventListener('change', (e) => {
      const t = e.target;
      if (t.matches('[data-of="ligado"]')) { oficiais.ligado = t.checked; mudouOficiais(t.checked ? '✨ skins oficiais ligadas' : 'skins oficiais desligadas'); }
      else if (t.matches('[data-of-sel]')) { if (t.value) oficiais[t.dataset.ofSel] = t.value; else delete oficiais[t.dataset.ofSel]; if (t.value) oficiais.ligado = true; mudouOficiais(`${NOMES_OFICIAIS[t.dataset.ofSel]}: ${t.selectedOptions[0]?.textContent || ''}`); }
    });
    renderOficiais();
    // ---------- 🖼️ Imagens do jogo no lugar do herói, do mascote e das peças (só na sua tela, com a senha das skins oficiais) ----------
    // Escolhidas no Guarda-roupa (aba "Só na minha tela"). Nada vai ao servidor: os outros jogadores continuam vendo o herói como ele é.
    // O herói usa o mesmo caminho das skins; o mascote troca o desenho dentro do quadro do mascote (sem mascote, o bot mostra um
    // no lugar, só na sua tela); as peças trocam a imagem nos lugares da tela do Herói.
    const ALVOS_IMG = [['heroi', 'Herói inteiro'], ['mascote', 'Mascote'], ['arma', 'Arma'], ['mao-secundaria', 'Mão secundária'], ['cabeca', 'Cabeça'], ['armadura', 'Armadura'], ['pernas', 'Pernas'], ['pes', 'Pés']];
    const ALIAS_MONSTRO = { porao: 'bueiros', 'rato-de-treino': 'rato', munster: 'rato-das-cavernas', 'big-boss-trolliver': 'troll-guard', teleskor: 'skeleton-warrior', 'the-axeorcist': 'orc-berserker', 'the-old-widow': 'giant-spider', demodras: 'dragon-lord', fleshcrawler: 'ancient-scarab', necropharus: 'necromancer', arachir: 'vampire', latrivan: 'ignareth' };
    const NPCS_IMG = [['anciao', 'Ancião'], ['tom', 'Tom'], ['comerciante', 'Comerciante'], ['ferreiro', 'Ferreiro'], ['banqueiro', 'Banqueiro'], ['monge', 'Monge'], ['eldric', 'Eldric'], ['halvar', 'Halvar'], ['ceifador', 'Ceifador'], ['vigia-da-fenda', 'Vigia da Fenda']];
    const CATS_IMG = [['monstros', 'Monstros'], ['npcs', 'Personagens'], ['herois', 'Heróis'], ['itens', 'Itens']];
    const ROTULO_LUGAR = { Arma: 'arma', 'Cabeça': 'cabeca', Armadura: 'armadura', Pernas: 'pernas', 'Calça': 'pernas', Botas: 'pes', 'Pés': 'pes' };
    const ROTULOS_JOIA = new Set(['Anel', 'Colar', 'Amuleto', 'Brincos', 'Talismã', 'Bracelete', 'Cinto']);
    let catalogoImg = null, lendoCatImg = false, escolhendoImg = null, catImg = 'monstros', buscaImg = '', fichaImg = null; // fichaImg: o item aberto com os atributos
    function imagemJogo(k) {
      try {
        if (!oficiaisLiberadas()) return null;
        const im = oficiais.imagens || {};
        return (k === 'heroi' || k === 'mascote' ? im[k] : im.pecas?.[k]) || null;
      } catch { return null; }
    }
    // para que lado a imagem olha: os monstros do jogo olham para o lado contrário do herói (o bot espelha); o mascote segue o jogo
    function virarImg(k) {
      try { const v = oficiais.imagens?.virar?.[k]; if (v != null) return !!v; } catch {}
      return k === 'heroi' ? /\/assets\/monstros\//.test(imagemJogo('heroi') || '') : true;
    }
    function nVisuais() {
      let n = 0;
      try { for (const [k] of ALVOS_IMG) if (imagemJogo(k)) n++; } catch {}
      if (skinEscolhida() && !imagemJogo('heroi')) n++;
      return n + Object.keys(CONFIG.joiasVisuais || {}).length;
    }
    async function lerCatalogoImg() {
      if (catalogoImg || lendoCatImg) return;
      lendoCatImg = true;
      try {
        const cat = await fetch('/api/v1/catalogo', { credentials: 'include' }).then((r) => r.json()).catch(() => null);
        const vistos = new Set(), monstros = [];
        for (const [id, d] of Object.entries(cat?.monstros || {})) {
          const arq = ALIAS_MONSTRO[id] || id; if (vistos.has(arq)) continue;
          vistos.add(arq); monstros.push({ src: `/assets/monstros/${arq}.webp`, nome: d?.nome || id });
        }
        if (!fichaJogo) await carregarFichaDoJogo().catch(() => null);
        const vi = new Set(), itens = [];
        for (const [k, d] of [...Object.entries(fichaJogo?.R || {}), ...idsPecasAltas().map((id) => [id, fichaJogo.R[id]])]) {
          if (!d || d.base || d.melhoria || /-(selado|tom)$/.test(k)) continue;
          const src = imgItemJogo(k).replace(location.origin, ''); if (vi.has(src)) continue;
          vi.add(src); itens.push({ src, nome: d.nome || k, slot: d.slot || d.aparencia?.lugar || null, id: k });
        }
        const herois = [];
        for (const c of ['guerreiro', 'arqueiro', 'mago']) for (const s of ['masculino', 'feminino']) for (const [v, n] of OFICIAIS.visual) herois.push({ src: `/assets/herois/${c}-${s}-${v}.webp`, nome: `${NOME_CLASSE[c]} ${s === 'masculino' ? '♂' : '♀'} · ${n}` });
        const porNome = (a, b) => a.nome.localeCompare(b.nome, 'pt-BR');
        catalogoImg = { monstros: monstros.sort(porNome), npcs: NPCS_IMG.map(([id, n]) => ({ src: `/assets/cidade/${id}.webp`, nome: n })), herois, itens: itens.sort(porNome) };
      } catch (e) { console.error('[bot-calibia]', e); }
      finally { lendoCatImg = false; }
      if (catalogoImg && !escolhendoImg) renderImagensJogo(); else renderGradeImg(); // com a lista lida, os nomes das peças
    }
    function nomeImg(src) {
      for (const l of Object.values(catalogoImg || {})) { const x = l.find((y) => y.src === src); if (x) return x.nome; }
      return (src.match(/\/([^/]+)\.webp$/) || [])[1] || src;
    }
    const semAcento = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    function htmlGradeImg() {
      if (!catalogoImg) { lerCatalogoImg(); return '<div class="jv-mais">lendo as imagens do jogo…</div>'; }
      if (fichaImg) { // a ficha completa do item, como o jogo mostra, com o botão de usar a imagem
        const x = (catalogoImg.itens || []).find((i) => i.id === fichaImg), def = fichaJogo?.R?.[fichaImg], p = estadoJogo?.personagem || null;
        if (x) return `<div class="jv-ficha"><div class="tp"><img src="${location.origin}${esc(x.src)}" alt=""><div><b>${esc(x.nome)}</b><small>${esc(Object.fromEntries(ALVOS_IMG)[x.slot] || (x.slot ? x.slot[0].toUpperCase() + x.slot.slice(1).replace(/-/g, ' ') : 'Item'))} · nível ${fmt(def?.nivel ?? 1)}</small></div></div>`
          + (fichaMercado(fichaImg, p) || '<div class="jv-mais">sem atributos para mostrar</div>')
          + `<div class="bts"><button type="button" class="botao" data-jv-img="${esc(x.src)}">Usar esta imagem</button><button type="button" class="botao botao--secundario" data-jv="voltarficha">Voltar</button></div></div>`;
        fichaImg = null;
      }
      let l = catalogoImg[catImg] || [];
      if (catImg === 'itens' && escolhendoImg && escolhendoImg !== 'heroi' && escolhendoImg !== 'mascote') l = [...l.filter((x) => x.slot === escolhendoImg), ...l.filter((x) => x.slot !== escolhendoImg)]; // as do lugar primeiro
      const b = semAcento(buscaImg).trim();
      if (b) l = l.filter((x) => semAcento(x.nome).includes(b) || x.src.includes(b));
      const MAX = 120;
      return l.slice(0, MAX).map((x) => `<button type="button" class="jv-it" ${x.id ? `data-jv-ficha="${esc(x.id)}" title="${esc(x.nome)}: toque para ver os atributos"` : `data-jv-img="${esc(x.src)}" title="${esc(x.nome)}"`}>${x.id ? '<i class="lj">🔍</i>' : ''}<img loading="lazy" src="${location.origin}${esc(x.src)}" alt=""><span>${esc(x.nome)}</span></button>`).join('')
        + (l.length > MAX ? `<div class="jv-mais">mostrando ${MAX} de ${fmt(l.length)}: procure pelo nome</div>` : l.length ? '' : '<div class="jv-mais">nada com esse nome</div>');
    }
    function renderGradeImg() {
      const g = janelaGuarda?.raiz.querySelector('[data-jv="grade"]'); if (!g) return;
      g.innerHTML = htmlGradeImg();
    }
    function htmlImagensJogo() {
      if (!oficiaisLiberadas()) return '<div class="jg-sub texto-contornado">🔒 Imagens do jogo</div><div class="jg-l jv-senha" style="grid-template-columns:minmax(0,1fr) auto"><div class="jg-t"><span>Digite a senha para trocar o herói, o mascote e as peças por qualquer imagem do jogo.</span>'
        + '<input type="password" data-jv="senha" placeholder="senha" autocomplete="off"><small data-jv="erro"></small></div><div class="jg-bt"><button type="button" class="botao" data-jv="entrar">Entrar</button></div></div>';
      let h = '<div class="jg-sub texto-contornado">🖼️ Imagens do jogo</div>';
      if (escolhendoImg) {
        const nome = ALVOS_IMG.find(([k]) => k === escolhendoImg)?.[1] || escolhendoImg;
        h += `<div class="jv-pick"><div class="jv-topo"><b class="texto-contornado">Escolha para: ${esc(nome)}</b><button type="button" class="jg-x" data-jv="fecharpick" title="Fechar">✕</button></div>`
          + `<div class="jg-abas">${CATS_IMG.map(([k, n]) => `<button type="button" class="jg-aba texto-contornado" aria-selected="${catImg === k}" data-jv-cat="${k}">${n}</button>`).join('')}</div>`
          + `<input type="search" data-jv="busca" placeholder="procurar pelo nome" value="${esc(buscaImg)}"><div class="jv-grade" data-jv="grade">${htmlGradeImg()}</div></div>`;
      }
      h += ALVOS_IMG.map(([k, n]) => {
        const src = imagemJogo(k);
        return `<div class="jg-l${src ? ' jg-uso' : ''}"><div class="jg-img">${src ? `<img src="${location.origin}${esc(src)}" alt="">` : '<span style="opacity:.5">—</span>'}</div>`
          + `<div class="jg-t"><span>${n}</span><small>${src ? esc(nomeImg(src)) : 'como no jogo'}</small></div>`
          + `<div class="jg-bt"><button type="button" class="botao" data-jv-alvo="${k}">Escolher</button>${src && (k === 'heroi' || k === 'mascote') ? `<button type="button" class="botao botao--secundario" data-jv-virar="${k}" title="Vira a imagem para o outro lado">↔ Virar</button>` : ''}${src ? `<button type="button" class="botao botao--secundario" data-jv-tirar="${k}">Original</button>` : ''}</div></div>`;
      }).join('');
      return h + '<div class="jg-nota">Só na sua tela: os outros jogadores e o servidor continuam vendo o seu herói como ele é. As peças mudam nos lugares da tela do Herói; o mascote aparece mesmo se o herói não tiver um.</div>'
        + '<div style="display:flex;justify-content:flex-end;margin:calc(10 * var(--px)) 0 calc(4 * var(--px))"><button type="button" class="botao botao--secundario" data-jv="trancar" title="Esconde esta área até digitar a senha de novo">🔒 Trancar</button></div>';
    }
    function renderImagensJogo() {
      const el = janelaGuarda?.raiz.querySelector('[data-jg-vis]'); if (!el) return;
      el.innerHTML = htmlImagensJogo();
      if (!catalogoImg && ALVOS_IMG.some(([k]) => imagemJogo(k))) lerCatalogoImg();
    }
    function mudarImg(alvo, src) {
      if (!alvo) return;
      const im = { ...(oficiais.imagens || {}) }, pecas = { ...(im.pecas || {}) };
      if (alvo === 'heroi' || alvo === 'mascote') { if (src) im[alvo] = src; else delete im[alvo]; if (im.virar) { im.virar = { ...im.virar }; delete im.virar[alvo]; if (!Object.keys(im.virar).length) delete im.virar; } }
      else { if (src) pecas[alvo] = src; else delete pecas[alvo]; }
      if (Object.keys(pecas).length) im.pecas = pecas; else delete im.pecas;
      oficiais.imagens = im; salvarOficiais();
      escolhendoImg = null;
      aplicarSkin(); aplicarImagensJogo(); atualizarAtalhoSkins();
      if (alvo === 'mascote') recarregarHeroiNaTela(); // o jogo manda o herói de novo: sem mascote, entra um no lugar
      const nome = ALVOS_IMG.find(([k]) => k === alvo)?.[1] || alvo;
      status(src ? `🖼️ ${nome} na sua tela: ${nomeImg(src)}` : `🖼️ ${nome}: volta a ser como no jogo`);
      renderVisualGuarda(true);
    }
    function cliqueImagensJogo(b) {
      const d = b.dataset, R = janelaGuarda.raiz;
      if (d.jv === 'entrar') {
        const campo = R.querySelector('[data-jv="senha"]');
        senhaOficiaisCerta(campo?.value).then((ok) => {
          if (ok) { try { localStorage.setItem(CHAVE_OFICIAIS_OK, '2'); } catch {} renderOficiais(); renderImagensJogo(); aplicarImagensJogo(); status('🔓 imagens do jogo liberadas'); }
          else { const er = R.querySelector('[data-jv="erro"]'); if (er) er.textContent = 'Senha errada.'; campo?.select(); }
        });
        return;
      }
      if (d.jv === 'trancar') { try { localStorage.removeItem(CHAVE_OFICIAIS_OK); } catch {} escolhendoImg = null; renderOficiais(); aplicarSkin(); aplicarImagensJogo(); recarregarHeroiNaTela(); status('🔒 imagens do jogo trancadas'); return renderVisualGuarda(true); }
      if (d.jv === 'fecharpick') { escolhendoImg = null; fichaImg = null; return renderImagensJogo(); }
      if (d.jvFicha) { fichaImg = d.jvFicha; renderGradeImg(); R.querySelector('[data-jv="grade"]')?.scrollTo(0, 0); return; }
      if (d.jv === 'voltarficha') { fichaImg = null; return renderGradeImg(); }
      if (d.jvAlvo) {
        escolhendoImg = d.jvAlvo; catImg = d.jvAlvo === 'heroi' || d.jvAlvo === 'mascote' ? 'monstros' : 'itens'; buscaImg = '';
        renderImagensJogo(); R.querySelector('.jv-pick')?.scrollIntoView({ block: 'nearest' }); return;
      }
      if (d.jvTirar) return mudarImg(d.jvTirar, null);
      if (d.jvVirar) {
        const k = d.jvVirar, im = { ...(oficiais.imagens || {}) };
        im.virar = { ...(im.virar || {}), [k]: !virarImg(k) }; oficiais.imagens = im; salvarOficiais();
        aplicarSkin(); aplicarPet(); status(`🖼️ ${k === 'heroi' ? 'Herói' : 'Mascote'} virado para o outro lado`); return;
      }
      if (d.jvCat) { catImg = d.jvCat; fichaImg = null; R.querySelectorAll('[data-jv-cat]').forEach((x) => x.setAttribute('aria-selected', String(x.dataset.jvCat === catImg))); return renderGradeImg(); }
      if (d.jvImg) return mudarImg(escolhendoImg, d.jvImg);
    }
    let estiloPet = null;
    function aplicarPet() {
      const src = imagemJogo('mascote');
      if (src && !estiloPet) {
        estiloPet = document.createElement('style'); estiloPet.id = 'bot-calibia-pet';
        estiloPet.textContent = '.mascote > img.bc-pet{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;image-rendering:pixelated;pointer-events:none;transform:scaleX(-1);animation:bc-pet 1.8s ease-in-out infinite}@keyframes bc-pet{0%,100%{transform:scaleX(-1) translateY(0)}50%{transform:scaleX(-1) translateY(-6%)}}.mascote > img.bc-pet.bc-reto{transform:none;animation-name:bc-pet-reto}@keyframes bc-pet-reto{0%,100%{transform:translateY(0)}50%{transform:translateY(-6%)}}';
        document.head.appendChild(estiloPet);
      }
      for (const m of $$('.mascote')) {
        if (m.closest('[id^="bot-calibia"]')) continue;
        let im = m.querySelector(':scope > img.bc-pet');
        const vid = m.querySelector('.mascote-video');
        if (!src) { if (im) { im.remove(); if (vid) vid.style.visibility = ''; } continue; }
        if (!im) { im = document.createElement('img'); im.className = 'bc-pet'; im.alt = ''; if (getComputedStyle(m).position === 'static') m.style.position = 'relative'; m.appendChild(im); }
        const u = location.origin + src;
        if (im.getAttribute('src') !== u) im.src = u;
        im.classList.toggle('bc-reto', !virarImg('mascote'));
        if (vid && vid.style.visibility !== 'hidden') vid.style.visibility = 'hidden';
      }
    }
    function aplicarPecasImg() {
      let pecas = {};
      try { pecas = (oficiaisLiberadas() && oficiais.imagens?.pecas) || {}; } catch {}
      for (const lg of $$('.painel-equipamento .lugar')) {
        if (lg.closest('[id^="bot-calibia"]')) continue;
        const rot = lg.getAttribute('aria-label') || '';
        const lugar = ROTULO_LUGAR[rot] || (ROTULOS_JOIA.has(rot) ? null : 'mao-secundaria'); // Livro, Escudo, Aljava…: a mão secundária
        const sl = lg.querySelector('.slot--equipamento'), img = sl?.querySelector('img'); if (!img) continue;
        const src = lugar && pecas[lugar];
        if (!src) {
          if (img.dataset.bcPeca != null) { img.src = img.dataset.bcPeca; delete img.dataset.bcPeca; img.style.objectFit = ''; }
          if (sl.dataset.bcIcone != null) { sl.style.setProperty('--icone', sl.dataset.bcIcone); delete sl.dataset.bcIcone; sl.style.boxShadow = ''; }
          if (!sl.dataset.bcJoia) tirarBrilhoMaximo(sl); // os acessórios trocados têm o brilho deles (aplicarJoiasVisuais)
          continue;
        }
        const u = location.origin + src, ic = `url("${src}")`;
        if (img.getAttribute('src') !== u) { img.dataset.bcPeca = img.getAttribute('src') || ''; img.src = u; img.style.objectFit = 'contain'; } // o jogo trocou a peça: guarda a nova original
        const icAtual = sl.style.getPropertyValue('--icone');
        if (icAtual !== ic) { sl.dataset.bcIcone = icAtual; sl.style.setProperty('--icone', ic); }
        if (sl.style.boxShadow) sl.style.boxShadow = '';
        brilhoMaximo(sl);
        const idPeca = (catalogoImg?.itens || []).find((x) => x.src === src)?.id || (src.match(/^\/assets\/itens\/((?:ancestral\/|imortal\/)?[\w-]+)\.webp$/) || [])[1]?.replace('ancestral/', 'c4-').replace('imortal/', 'c5-') || '';
        if (idPeca && fichaJogo?.R?.[idPeca]) sl.dataset.bcItem = idPeca; else delete sl.dataset.bcItem;
      }
    }
    function aplicarImagensJogo() { aplicarPet(); aplicarPecasImg(); }
    // consultas de leitura que o bot faz, por função (as mesmas URLs do código; nada aqui muda o jogo)
    const APIS_DIAG = [
      { g: '🧍 Herói e caça', nome: 'Herói', id: true, url: (id) => `/api/v1/personagens/${id}` },
      { g: '🧍 Herói e caça', nome: 'Estado da caça', id: true, url: (id) => `/api/v1/personagens/${id}/caca` },
      { g: '🧍 Herói e caça', nome: 'Combate do herói', id: true, url: (id) => `/api/v1/personagens/${id}/combate` },
      { g: '🧍 Herói e caça', nome: 'Catálogo de itens', url: () => '/api/v1/catalogo' },
      { g: '🧪 Loja, poções e elixires', nome: 'Loja do herói (elixires guardados)', id: true, url: (id) => `/api/v1/loja?personagem=${id}` },
      { g: '🧪 Loja, poções e elixires', nome: 'Presentes da loja', url: () => '/api/v1/loja/presentes/novos' },
      { g: '🏷️ Mercado', nome: 'Novidades', id: true, url: (id) => `/api/v1/mercado/novidades?personagem=${id}` },
      { g: '🏷️ Mercado', nome: 'Minhas ofertas', id: true, url: (id) => `/api/v1/mercado/ofertas?personagem=${id}` },
      { g: '🏷️ Mercado', nome: 'Pedidos', id: true, url: (id) => `/api/v1/mercado/pedidos?personagem=${id}` },
      { g: '🏷️ Mercado', nome: 'Ouro livre', id: true, url: (id) => `/api/v1/mercado/ouro-livre?personagem=${id}` },
      { g: '🏷️ Mercado', nome: 'Preços sugeridos', url: () => '/api/v1/mercado/sugeridos' },
      { g: '🎁 Eventos e passe', nome: 'Eventos', id: true, url: (id) => `/api/v1/eventos?personagem=${id}` },
      { g: '🎁 Eventos e passe', nome: 'Passe de batalha', id: true, url: (id) => `/api/v1/passe?personagem=${id}` },
      { g: '🎁 Eventos e passe', nome: 'Presentes do evento', id: true, url: (id) => `/api/v1/eventos/presentes?personagem=${id}` },
      { g: '👹 Chefes', nome: 'Chefe do Mundo', id: true, url: (id) => `/api/v1/mundo/${id}` },
      { g: '👹 Chefes', nome: 'Devorador de Mundos', id: true, url: (id) => `/api/v1/devorador/${id}` },
      { g: '👥 Grupo e amigos', nome: 'Amigos do grupo', id: true, url: (id) => `/api/v1/grupo/${id}/amigos` },
      { g: '👥 Grupo e amigos', nome: 'Amigos', id: true, url: (id) => `/api/v1/amigos?personagem=${id}` },
      { g: '🧥 Guarda-roupa', nome: 'Guarda-roupa', id: true, url: (id) => `/api/v1/guarda-roupa/${id}` },
      { g: '🌐 Servidor', nome: 'Jogadores online', url: () => '/api/v1/wiki/online' },
    ];
    // 🤖 rotinas do bot (tarefas) e o que cada uma faz
    const NOMES_ROTINAS = {
      chave: '🗝️ Chaves', venda: '💰 Venda de itens', espolios: '🦴 Venda de espólios', colecao: '🧺 Coleção', contrato: '📜 Contratos do Tom',
      masmorra: '🏰 Masmorras', conquistas: '🏆 Conquistas', diaria: '📅 Dia a dia', pocoes: '🧪 Compra de poções', grupo: '👥 Missões do Grupo',
      mundo: '🌍 Chefe do Mundo', elixir: '🧴 Elixir do Caçador', ler: '🔄 Dados do Tom', chefes: '👹 Leitura dos chefes', chaves: '🗝️ Leitura das chaves',
      masmorrasLer: '🏰 Leitura das masmorras', acomp: '📊 Acompanhamento', areas: '📍 Áreas do Mapa',
    };
    const haQuanto = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? `${s} s` : s < 3600 ? `${Math.round(s / 60)} min` : `${+(s / 3600).toFixed(1)} h`; };
    function linhasRotinas() {
      const agora = Date.now(), lin = [];
      for (const [k, t] of Object.entries(tarefas)) {
        if (k === 'retomar' || (!t.ligada && !t.rodou)) continue;
        const nome = NOMES_ROTINAS[k] || k;
        const quando = tarefaAtual === k ? 'rodando agora' : t.ligada ? (t.proxima ? (t.proxima > agora ? `próxima em ${haQuanto(t.proxima - agora)}` : 'na fila') : 'ligada') : 'desligada';
        const ult = t.rodou ? `rodou há ${haQuanto(agora - t.rodou)}${t.durou ? ` (${haQuanto(t.durou)})` : ''}` : 'ainda não rodou';
        const ok = !t.erro, cor = !ok ? '#e89c9c' : t.ligada ? '#7fe08a' : '#c8b88a';
        lin.push({ nome, ok, txt: `${quando} · ${ult}${t.erro ? ` · erro: ${t.erro}` : ''}${t.erros ? ` · ${t.erros} erro(s) na sessão` : ''}`, cor });
      }
      return lin;
    }
    function linhasConexoes() {
      const est = (ws) => (!ws ? 'não aberta' : ['abrindo', 'aberta', 'fechando', 'fechada'][ws.readyState] || '?');
      const cv = window.__botCalibiaAoVivo, lin = [];
      lin.push({ nome: '⚔️ Caça ao vivo (jogo)', ok: cv?.readyState === 1, txt: est(cv) });
      lin.push(chatWs?.readyState === 1 ? { nome: '💬 Chat ao vivo', ok: true, txt: `aberta · ${fmt(mensagensChat.length)} mensagens` } : { nome: '💬 Chat ao vivo', ok: true, cor: '#c8b88a', txt: `${est(chatWs)} (o bot pega quando o jogo abrir o chat) · ${fmt(mensagensChat.length)} mensagens` });
      lin.push({ nome: '🧍 Herói desta aba', ok: !!idPersonagem(), txt: idPersonagem() ? `${NOME_HEROI || ''} ${idPersonagem().slice(0, 8)}…`.trim() : 'ainda não detectado' });
      lin.push({ nome: '⏸️ Bot', ok: !pausado, txt: pausado ? 'pausado' : ocupado ? `ocupado (${NOMES_ROTINAS[tarefaAtual] || tarefaAtual || '…'})` : 'rodando' });
      return lin;
    }
    const linhaSimples = (r) => `<div class="dg-l"><span>${esc(r.nome)}</span><b style="color:${r.cor || (r.ok ? '#7fe08a' : '#e89c9c')};white-space:normal;text-align:right">${esc(r.txt)}</b></div>`;
    function renderRotinas() {
      const cont = cfgRaiz.querySelector('[data-diag="rotinas"]'); if (!cont) return;
      const rot = linhasRotinas();
      cont.innerHTML = `<div class="dg-g">🔗 Conexões</div>${linhasConexoes().map(linhaSimples).join('')}<div class="dg-g">🤖 Rotinas do bot</div>${rot.length ? rot.map(linhaSimples).join('') : '<div class="dg-i">Nenhuma rotina ligada.</div>'}`;
    }
    let testandoApis = false;
    async function testarUmaApi(api) {
      const id = idPersonagem();
      if (api.id && !id) return { g: api.g, nome: api.nome, ok: false, txt: 'sem id do personagem ainda' };
      const t0 = performance.now();
      try {
        const r = await fetch(api.url(id), { credentials: 'include' });
        const corpo = await r.text();
        return { g: api.g, nome: api.nome, ok: r.ok, code: r.status, ms: Math.round(performance.now() - t0), tam: corpo.length };
      } catch (e) { return { g: api.g, nome: api.nome, ok: false, ms: Math.round(performance.now() - t0), txt: (e && e.message) || 'falhou' }; }
    }
    const linhaDiag = (r) => `<div class="dg-l"><span>${esc(r.nome)}</span><b style="color:${r.ok ? (r.ms > 1500 ? '#f0c060' : '#7fe08a') : '#e89c9c'}">${esc(r.code ? `${r.ok ? '✓' : '✗'} ${r.code} · ${fmt(r.ms)} ms · ${fmt(r.tam || 0)} B` : (r.txt || '—'))}</b></div>`;
    const listaDiag = (res) => { let g = '', h = ''; for (const r of res) { if (r.g !== g) { g = r.g; h += `<div class="dg-g">${esc(g)}</div>`; } h += linhaDiag(r); } return h; };
    async function testarApis() {
      const cont = cfgRaiz.querySelector('[data-diag="lista"]'); if (!cont || testandoApis) return;
      testandoApis = true; renderRotinas();
      const res = [], ini = Date.now();
      cont.innerHTML = '<div class="dg-l"><span>testando…</span><b>⏳</b></div>';
      for (const api of APIS_DIAG) { res.push(await testarUmaApi(api)); cont.innerHTML = listaDiag(res) + (res.length < APIS_DIAG.length ? `<div class="dg-l"><span>testando… ${res.length}/${APIS_DIAG.length}</span><b>⏳</b></div>` : ''); }
      const ok = res.filter((r) => r.ok).length, lentas = res.filter((r) => r.ms > 1500 && r.ok).length;
      const media = Math.round(res.filter((r) => r.ok).reduce((s, r) => s + r.ms, 0) / Math.max(1, ok));
      const rel = [`Bot Calibia${(() => { try { return typeof GM_info !== 'undefined' && GM_info?.script?.version ? ` v${GM_info.script.version}` : ''; } catch { return ''; } })()} · diagnóstico`, new Date().toLocaleString('pt-BR'), '', '== Conexões ==', ...linhasConexoes().map((r) => `${r.ok ? 'OK   ' : 'ATENÇÃO'} ${r.nome}: ${r.txt}`), '', '== Rotinas ==', ...linhasRotinas().map((r) => `${r.ok ? 'OK   ' : 'ERRO '} ${r.nome}: ${r.txt}`), '', '== Consultas ao servidor ==', ...res.map((r) => `${r.ok ? 'OK   ' : 'FALHA'} ${r.code || '-'} ${String(r.ms || '?').padStart(5)}ms ${r.g.replace(/^\S+\s/, '')} · ${r.nome}${r.txt ? ` (${r.txt})` : ''}`)];
      cont.dataset.relatorio = rel.join('\n');
      cont.insertAdjacentHTML('beforeend', `<div class="dg-i">${ok}/${res.length} responderam${lentas ? ` · ${lentas} lenta(s)` : ''} · média ${fmt(media)} ms · total ${haQuanto(Date.now() - ini)} · só leitura.</div>`);
      testandoApis = false;
    }
    function montarDiagnostico() {
      renderRotinas();
      const b = cfgRaiz.querySelector('[data-a="diag-testar"]'); if (!b || b.dataset.ligado) return; b.dataset.ligado = '1';
      b.addEventListener('click', () => testarApis());
      clearInterval(window.__botCalibiaDiagTimer);
      window.__botCalibiaDiagTimer = setInterval(() => { if (cfgRaiz.isConnected && cfgRaiz.querySelector('[data-diag="rotinas"]')?.offsetParent) renderRotinas(); }, 5000);
      cfgRaiz.querySelector('[data-a="diag-copiar"]')?.addEventListener('click', async () => {
        const txt = cfgRaiz.querySelector('[data-diag="lista"]')?.dataset.relatorio; if (!txt) { status('teste primeiro (▶ Testar agora)'); return; }
        try { await navigator.clipboard.writeText(txt); status('diagnóstico copiado'); } catch { status('não consegui copiar'); }
      });
    }
    async function abrirJanelaCfg() {
      if (janelaCfg) { fecharJanelaCfg(); return; } // ⚙️ abre e fecha
      janelaCfg = await criarJanela('bot-calibia-janela-cfg', 640, 560, HTML_JANELA_CFG, () => { janelaCfg = null; }, { naPagina: true });
      const r = janelaCfg.raiz;
      if (!stats.posJanelas?.['bot-calibia-janela-cfg']?.h) r.style.height = 'min(560px, 85vh)';
      r.style.overflow = 'hidden';
      const nav = r.querySelector('[data-jcfg="nav"]'), slot = r.querySelector('[data-jcfg="slot"]');
      nav.append(...cfgOrganizada.querySelector('[data-nav]').children);
      slot.appendChild(cfgOrganizada);
      r.addEventListener('click', (e) => {
        if (e.target.closest('[data-jcfg="fechar"]')) return fecharJanelaCfg();
        const b = e.target.closest('[data-tab]'); if (b) { r.querySelector('[data-jcfg="busca"]').value = ''; filtrarCfg(''); mostrarAbaCfg(b.dataset.tab); slot.scrollTop = 0; }
      });
      r.querySelector('[data-jcfg="busca"]').addEventListener('input', (e) => filtrarCfg(e.target.value));
      preencherConfig(); mostrarAbaCfg(abaCfg); montarDiagnostico();
    }
    function fecharJanelaCfg() {
      if (!janelaCfg) return;
      fecharPreviaImg();
      const nav = janelaCfg.raiz.querySelector('[data-jcfg="nav"]'); // guarda as abas e as linhas (com os eventos) para a próxima vez
      if (nav) cfgOrganizada.querySelector('[data-nav]').append(...nav.children);
      cfgOrganizada.remove(); janelaCfg.raiz.remove(); janelaCfg = null;
    }
    timerRelogio = setInterval(() => { try { extrasTick(); diaTick(); lerTelaAcomp(); atualizarAtalhoAcomp(); renderJanelaAcomp(); lerChatDoJogo(); manterChatAberto(); manterChatDoJogoFixo(); marcarDetalheItem(); verDoacao(); verAmizade(); renderJanelaInfo(); aplicarSkin(); aplicarJoiasVisuais(); aplicarImagensJogo(); vigiarOutroBot(); vigiarOutraSessao(); vigiarVida(); vigiarPocoes(); vigiarPasse(); vigiarFaltaChave(); vigiarEncanto(); atualizarAtalhoSkins(); atualizarAtalhoArea(); renderJanelaArea(); renderJanelaSkins(); atualizarAtalhoChat(); renderJanelaChat(); atualizarAnunciosMercado(); } catch (e) { console.error("[bot-calibia]", e); } agendador(); render(); lerTelaTom(); lerTelaConquistas(); lerTelaBestiario(); atualizarAtalhoConq(); lerTelaContratos(); lerTelaChaves(); lerTelaMasmorras(); atualizarAtalhoTom(); atualizarAtalhoChefes(); atualizarAtalhoChaves(); atualizarAtalhoMasmorras(); renderJanelaTom(); renderJanelaConquistas(); renderJanelaTrofeus(); renderJanelaChefes(); renderJanelaChaves(); renderJanelaMasmorras(); }, 1000);
    render();

    // religa o que estava ligado da última vez
    if (ligados.baus) api.iniciarBaus();
    if (ligados.chave) api.iniciarChave();
    if (ligados.venda) api.iniciarVenda();
    if (ligados.espolios) api.iniciarEspolios();
    if (ligados.contrato) api.iniciarContrato();
    if (ligados.masmorra) api.iniciarMasmorra();
    if (ligados.colecao) api.iniciarColecao();
    if (ligados.conquistas) api.iniciarConquistas();
  })();
})();
