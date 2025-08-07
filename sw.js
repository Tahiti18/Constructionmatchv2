// ===== CONSTRUCTION MATCH - SERVICE WORKER =====

const CACHE_NAME = 'construction-match-v1.0.0';
const STATIC_CACHE = 'construction-match-static-v1.0.0';
const DYNAMIC_CACHE = 'construction-match-dynamic-v1.0.0';

// Files to cache immediately
const STATIC_FILES = [
    '/',
    '/index.html',
    '/css/styles.css',
    '/js/main.js',
    '/images/construction-match-logo.png',
    '/images/hero-background.jpg',
    '/images/professional-roofers.jpg',
    '/images/roofing-hero-background.jpg',
    '/images/roofing-safety-training.jpg',
    '/images/roofing-team.jpg',
    '/images/roofing-technology.jpg',
    'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&display=swap'
];

// Files to cache on demand
const DYNAMIC_FILES = [
    '/images/',
    '/assets/'
];

// ===== INSTALL EVENT =====
self.addEventListener('install', function(event) {
    console.log('Construction Match Service Worker: Installing...');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then(function(cache) {
                console.log('Construction Match Service Worker: Caching static files');
                return cache.addAll(STATIC_FILES);
            })
            .then(function() {
                console.log('Construction Match Service Worker: Static files cached successfully');
                return self.skipWaiting();
            })
            .catch(function(error) {
                console.error('Construction Match Service Worker: Error caching static files', error);
            })
    );
});

// ===== ACTIVATE EVENT =====
self.addEventListener('activate', function(event) {
    console.log('Construction Match Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys()
            .then(function(cacheNames) {
                return Promise.all(
                    cacheNames.map(function(cacheName) {
                        if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                            console.log('Construction Match Service Worker: Deleting old cache', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(function() {
                console.log('Construction Match Service Worker: Activated successfully');
                return self.clients.claim();
            })
    );
});

// ===== FETCH EVENT =====
self.addEventListener('fetch', function(event) {
    const request = event.request;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip external requests (except fonts)
    if (url.origin !== location.origin && !url.hostname.includes('fonts.googleapis.com') && !url.hostname.includes('fonts.gstatic.com')) {
        return;
    }
    
    event.respondWith(
        caches.match(request)
            .then(function(cachedResponse) {
                // Return cached version if available
                if (cachedResponse) {
                    console.log('Construction Match Service Worker: Serving from cache', request.url);
                    return cachedResponse;
                }
                
                // Fetch from network
                return fetch(request)
                    .then(function(networkResponse) {
                        // Don't cache if not successful
                        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
                            return networkResponse;
                        }
                        
                        // Clone the response
                        const responseToCache = networkResponse.clone();
                        
                        // Determine cache strategy
                        if (isStaticFile(request.url)) {
                            caches.open(STATIC_CACHE)
                                .then(function(cache) {
                                    console.log('Construction Match Service Worker: Caching static file', request.url);
                                    cache.put(request, responseToCache);
                                });
                        } else if (isDynamicFile(request.url)) {
                            caches.open(DYNAMIC_CACHE)
                                .then(function(cache) {
                                    console.log('Construction Match Service Worker: Caching dynamic file', request.url);
                                    cache.put(request, responseToCache);
                                });
                        }
                        
                        return networkResponse;
                    })
                    .catch(function(error) {
                        console.error('Construction Match Service Worker: Fetch failed', error);
                        
                        // Return offline fallback for HTML pages
                        if (request.headers.get('accept').includes('text/html')) {
                            return caches.match('/index.html');
                        }
                        
                        // Return placeholder for images
                        if (request.headers.get('accept').includes('image/')) {
                            return new Response(
                                '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="150" viewBox="0 0 200 150"><rect width="200" height="150" fill="#f8fafc"/><text x="100" y="75" text-anchor="middle" fill="#64748b" font-family="Arial, sans-serif" font-size="14">Image Unavailable</text></svg>',
                                { headers: { 'Content-Type': 'image/svg+xml' } }
                            );
                        }
                        
                        throw error;
                    });
            })
    );
});

// ===== BACKGROUND SYNC =====
self.addEventListener('sync', function(event) {
    console.log('Construction Match Service Worker: Background sync', event.tag);
    
    if (event.tag === 'newsletter-signup') {
        event.waitUntil(syncNewsletterSignup());
    }
});

// ===== PUSH NOTIFICATIONS =====
self.addEventListener('push', function(event) {
    console.log('Construction Match Service Worker: Push notification received');
    
    const options = {
        body: event.data ? event.data.text() : 'New update from Construction Match',
        icon: '/images/construction-match-logo.png',
        badge: '/images/construction-match-logo.png',
        vibrate: [200, 100, 200],
        data: {
            url: '/'
        },
        actions: [
            {
                action: 'open',
                title: 'Open Construction Match',
                icon: '/images/construction-match-logo.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/images/construction-match-logo.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Construction Match', options)
    );
});

// ===== NOTIFICATION CLICK =====
self.addEventListener('notificationclick', function(event) {
    console.log('Construction Match Service Worker: Notification clicked');
    
    event.notification.close();
    
    if (event.action === 'open') {
        event.waitUntil(
            clients.openWindow(event.notification.data.url || '/')
        );
    }
});

// ===== UTILITY FUNCTIONS =====

function isStaticFile(url) {
    return url.includes('.css') || 
           url.includes('.js') || 
           url.includes('.html') ||
           url.includes('fonts.googleapis.com') ||
           url.includes('fonts.gstatic.com');
}

function isDynamicFile(url) {
    return url.includes('/images/') || 
           url.includes('/assets/') ||
           url.includes('.jpg') ||
           url.includes('.jpeg') ||
           url.includes('.png') ||
           url.includes('.webp') ||
           url.includes('.svg');
}

function syncNewsletterSignup() {
    return new Promise(function(resolve) {
        // Simulate newsletter signup sync
        console.log('Construction Match Service Worker: Syncing newsletter signup');
        setTimeout(resolve, 1000);
    });
}

// ===== CACHE MANAGEMENT =====
function cleanupCaches() {
    return caches.keys()
        .then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName.startsWith('construction-match-') && 
                        cacheName !== STATIC_CACHE && 
                        cacheName !== DYNAMIC_CACHE) {
                        console.log('Construction Match Service Worker: Cleaning up old cache', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        });
}

// ===== PERIODIC CACHE CLEANUP =====
self.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'CLEANUP_CACHES') {
        event.waitUntil(cleanupCaches());
    }
});

// ===== ERROR HANDLING =====
self.addEventListener('error', function(event) {
    console.error('Construction Match Service Worker: Error', event.error);
});

self.addEventListener('unhandledrejection', function(event) {
    console.error('Construction Match Service Worker: Unhandled promise rejection', event.reason);
});

console.log('Construction Match Service Worker: Loaded successfully');

