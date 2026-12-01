/* ==========================================================================
   FitForge — Service Worker Offline-First (Cache-First + Atualização Segura)
   Compatível com GitHub Pages em subpath (/MontadorTreinos/) e localhost
   ========================================================================== */

const CACHE_NAME = "fitforge-cache-v1";

// Todos os caminhos são relativos à raiz do sw.js (sem barra inicial)
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.webmanifest",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

// Instalação: pré-carrega todos os arquivos estáticos de forma atômica
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // cache: "reload" contorna o Cache-Control: max-age=600 do HTTP cache local no GitHub Pages
      const requests = PRECACHE_URLS.map(
        (url) => new Request(url, { cache: "reload" })
      );
      return cache.addAll(requests);
    })
  );
  // Não chama self.skipWaiting() automaticamente para não interromper treinos em andamento
});

// Ativação: remove caches de versões anteriores
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
});

// Atualização controlada solicitada pelo usuário via banner na interface
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

// Interceptação de requisições: 100% Cache-First para mesma origem
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegações de página (incluindo start_url com query strings)
  if (request.mode === "navigate") {
    event.respondWith(
      caches.match("./index.html", { ignoreSearch: true }).then((cached) => {
        return cached || fetch(request);
      })
    );
    return;
  }

  // Assets estáticos locais: resposta instantânea do cache (evita "lie-fi" na academia)
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      return cached || fetch(request);
    })
  );
});
