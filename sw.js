/**
 * 名數 MingShu - Service Worker
 * 提供離線快取功能
 */

const CACHE_NAME = 'mingshu-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/src/digitEightStar.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// 安裝事件 - 快取資源
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
      .catch(err => {
        console.log('Cache install failed:', err);
      })
  );
  // 立即啟用新的 Service Worker
  self.skipWaiting();
});

// 啟用事件 - 清理舊快取
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // 立即控制所有頁面
  self.clients.claim();
});

// 攔截請求 - 快取優先策略
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 快取命中，返回快取內容
        if (response) {
          return response;
        }

        // 快取未命中，發起網路請求
        return fetch(event.request).then(response => {
          // 確保是有效的回應
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // 複製回應（回應只能使用一次）
          const responseToCache = response.clone();

          // 加入快取
          caches.open(CACHE_NAME)
            .then(cache => {
              cache.put(event.request, responseToCache);
            });

          return response;
        });
      })
      .catch(() => {
        // 離線且快取未命中時的備用處理
        // 可以返回一個離線頁面
      })
  );
});
