// sw.js — Service Worker
const CACHE_NAME = 'coffee-ok-v1';

const urlsToCache = [
    './',
    './index.html',
    './catalog.html',
    './v60.html',
    './recipes.html',
    './cart.html',
    './assets/css/style.css',
    './js/main.js',
    './js/data.js',
    './js/catalog.js',
    './js/cart.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});