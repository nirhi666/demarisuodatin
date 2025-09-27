self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("demari-cache").then(cache => {
      return cache.addAll(["index.html", "css.css", "demarisuodatin.js", "Lenin_-_What_Is_Soviet_Power.mp3"]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
const CACHE_NAME = 'demarisuodatin-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon512.png',
  '/bootstrap/css/bootstrap.min.css',
  '/bootstrap/js/bootstrap.bundle.min.js',
  '/Lenin_-_What_Is_Soviet_Power.mp3',
  '/ddr_flag.png',
  '/ddr_emblem.png',
  '/ussr_flag.png',
  '/North_Korea_Flag.png',
  '/A_black_and_white_surveillance_camera_image_captur.png'
  // lisää tarvittaessa
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});



