/* Service worker mínimo: só para a aplicação poder ser instalada como ícone.
   Não guarda páginas em cache — a aplicação carrega sempre a versão do servidor. */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ /* passa tudo à rede */ });
