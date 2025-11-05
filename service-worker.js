const CACHE_NAME = 'tasktoday-cache-v2';
const urlsToCache = [
    '/index.html',
    '/login.html',
    '/cadastro.html',
    '/perfil.html',
    '/style.css',
    '/firebase.js',
    '/FirebaseAuthService.js',
    '/manifest.json',
    '/favicon-192.png',
    '/favicon-512.png'
];

// Instalando o SW e pré-cache
self.addEventListener('install', (event) => {
    self.skipWaiting(); // Ativa imediatamente
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
    );
});

// Ativando o SW e limpando caches antigos
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) return caches.delete(key);
                })
            )
        )
    );
    self.clients.claim(); // Atualiza todas as abas abertas
});

// Intercepta requisições
self.addEventListener('fetch', (event) => {
    const request = event.request;

    // Força HTML sempre atualizado
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    // Atualiza o cache com a nova versão
                    return caches.open(CACHE_NAME).then((cache) => {
                        cache.put(request, response.clone());
                        return response;
                    });
                })
                .catch(() =>
                    caches.match(request).then((response) => response)
                )
        );
    } else {
        // Para arquivos estáticos, usa cache first
        event.respondWith(
            caches.match(request).then((response) => {
                return response || fetch(request).then((resp) => {
                    // Atualiza o cache de arquivos estáticos
                    return caches.open(CACHE_NAME).then((cache) => {
                        cache.put(request, resp.clone());
                        return resp;
                    });
                });
            })
        );
    }
});
