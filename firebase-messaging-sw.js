// Shows push notifications on the web build when the app is closed.
// Messages from the server carry a generic title/body (the real text is
// end-to-end encrypted and never leaves the app).
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyBkr2MTJke9Nivfe5m2j5LF00OFpOjIJ98',
  authDomain: 'wasl-aa098.firebaseapp.com',
  projectId: 'wasl-aa098',
  storageBucket: 'wasl-aa098.firebasestorage.app',
  messagingSenderId: '469440545387',
  appId: '1:469440545387:web:a6bd514988a2f5b584272e',
});

const messaging = firebase.messaging();

// Data-only messages (incoming call) are not shown automatically.
messaging.onBackgroundMessage((payload) => {
  if (payload.notification) return; // the browser shows these itself
  if (payload.data && payload.data.kind === 'call') {
    self.registration.showNotification('وصل', {
      body: payload.data.video === '1' ? 'مكالمة فيديو واردة' : 'مكالمة واردة',
      icon: 'icons/Icon-192.png',
      requireInteraction: true,
    });
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      return clients.openWindow('./');
    }),
  );
});
