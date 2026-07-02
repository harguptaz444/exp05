const mycache = "v1_cache";
const assets = [
    "/",
    "/index.html",
    "/js/start.js",
    "/manifest.json",
    "/img/bathroomprod.jpg",
    "/img/camera.jpg"
];

// Install Event: Save assets to cache
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(mycache).then(cache => {
            console.log('Service Worker: Caching Files');
            return cache.addAll(assets);
        })
    );
});

// Activate Event: Clean up old caches
self.addEventListener('activate', event => {
    console.log('Service Worker: Activated');
});

// Fetch Event: Serve from cache if offline
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            // Return cache hit, or fetch from network
            return response || fetch(event.request);
        })
    );
});