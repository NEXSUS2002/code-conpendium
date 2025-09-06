// Increment this when you change files you want pre-cached
const CACHE_VERSION = "v1.0.0";
const PRECACHE = `compendium-precache-${CACHE_VERSION}`;
const RUNTIME = "compendium-runtime";

// Add every file needed for the app shell to render offline
const PRECACHE_URLS = [
    "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.webmanifest",
  // Icons used in grid and modal
  "./assets/html-icon.svg",
  "./assets/css-icon.svg",
  "./assets/js-icon.svg",
  "./assets/node-icon.svg",
  "./assets/php-icon.svg",
  "./assets/python-icon.svg",
  "./assets/react-icon.svg",
  "./assets/tailwind-icon.svg",
  "./assets/sass-icon.svg",
  "./assets/express-icon.svg",
  "./assets/laravel-icon.svg",
  "./assets/django-icon.svg",
  // Fallback page for fully offline navigations
  "./offline.html"
];

self.addEventListener("install", (e) => {
    e.waitUntil(
        caches.open(PRECACHE).then(cache => cache.addAll(PRECACHE_URLS)).then(self.skipWaiting())
    );
});

self.addEventListener("activate", (e) => {
    e.waitUntil(
        caches.keys().then(keys => 
            Promise.all(
                keys
                    .filter(key => key !== PRECACHE && key !== RUNTIME)
                    .map(key => caches.delete(key))
            )
        ).then(self.clients.claim())
    );
});

// Network falling back to cache for navigations (with offline page)
self.addEventListener("fetch", (e) => {
    const {request} = e;

    // Handle navigations (HTML pages)
    if (request.mode === "navigate") {
        e.respondWith(
            fetch(request)
                .then(response => {
                    const copy = response.clone();
                    caches.open(RUNTIME).then(cache => cache.put(request, copy));
                    return response;
                })
                .catch(async () => {
                    const cached = await caches.match(request);
                    return cached || caches.match("./offline.html");
                })
        );
        return;
    }

    // For same-origin requests to assets: stale-while-revalidate
    const url = new URL(request.url);
    if (url.origin === self.location.origin) {
        // Strategy for static assets (CSS, JS, images, SVGs)
        if (/\.(?:css|js|png|jpg|jpeg|svg|gif|webp|ico|ttf|woff2?)$/i.test(url.pathname)) {
            e.respondWith(staleWhileRevalidate(request));
            return;
        }
    }

    // Default: try network, fall back to cache
    e.respondWith(
        fetch(request).catch(() => caches.match(request))
    );
});

async function staleWhileRevalidate(request) {
    const cache = await caches.open(RUNTIME);
    const cached = await cache.match(request);
    const networkFetch = fetch(request)
        .then(response => {
            cache.put(request, response.clone());
            return response;
        })
        .catch(() => null);

        // Return cached immediately if present; otherwise wait for network
        return cached || networkFetch || new Response("", {status: 503, statusText: "Service Unavaliable"});
}

self.addEventListener("message", (e) => {
    if (e.data && e.data.type === "SKIP_WAITING") {
        self.skipWaiting();
    }
});
