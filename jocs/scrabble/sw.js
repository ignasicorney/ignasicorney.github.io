// Paraules encreuades: rep els avisos del servidor dels jocs i els mostra al mòbil.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { title: "Paraules encreuades", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Paraules encreuades", {
    body: d.body || "",
    tag: d.tag || "scr",
    renotify: true,
    icon: "icona-192.png",
    badge: "icona-192.png",
    vibrate: [150, 80, 150],
    data: { url: d.url || "./" }
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil((async () => {
    const llista = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of llista) if (c.url.split("?")[0] === url.split("?")[0] && "focus" in c) return c.focus();
    return self.clients.openWindow(url);
  })());
});
