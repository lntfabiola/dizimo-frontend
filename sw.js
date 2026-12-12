// Service worker mínimo: existe só para o navegador permitir "instalar" o sistema no computador.
// De propósito NÃO guarda nada em cache: o sistema lida com dados financeiros e sempre precisa da versão
// mais nova do programa e dos números do servidor.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
