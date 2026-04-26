// FCM background message handler — receives push when app is closed/backgrounded
// Made With Love by Kaushal Sharma

importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAxEDuOc4g2QIEnnNgB-o09qZdrhGS9oFM",
  authDomain: "chat-e45d7.firebaseapp.com",
  projectId: "chat-e45d7",
  storageBucket: "chat-e45d7.firebasestorage.app",
  messagingSenderId: "296714130528",
  appId: "1:296714130528:web:ae362ae1ebfde15544df05"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const n = payload.notification || {};
  const d = payload.data || {};
  self.registration.showNotification(n.title || d.title || 'BudChat', {
    body: n.body || d.body || 'New message',
    icon: n.icon || './manifest.json',
    tag: d.tag || 'budchat-fcm',
    data: d,
    vibrate: [120, 60, 120],
    renotify: true
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const c of clients) if ('focus' in c) return c.focus();
      if (self.clients.openWindow) return self.clients.openWindow('./BudChat.html');
    })
  );
});
