const CACHE_NAME = 'digimon-gauge-v1';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json'
    // 如果你有放圖片 icon，也要加在這裡，例如 './icon-512.png'
];

// 安裝 Service Worker 並快取檔案
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');
                return cache.addAll(ASSETS_TO_CACHE);
            })
    );
});

// 攔截網路請求：如果有快取就用快取，沒有才上網抓
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // 如果快取中有，就回傳快取
                if (response) {
                    return response;
                }
                // 否則發送網路請求
                return fetch(event.request);
            })
    );
});

// 更新 Service Worker 時清除舊快取
self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});