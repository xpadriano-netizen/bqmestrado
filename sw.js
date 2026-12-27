// Gerado pelo montar.js: guarda o aplicativo no aparelho para funcionar sem internet.
// Os três apps moram no mesmo endereço (github.io), então cada um só apaga os caches com o SEU prefixo.
const PREFIXO = "bqmestrado-", CACHE = "bqmestrado-fb0ff39cc1";
const ARQUIVOS = ["./", "index.html", "katex/katex.min.js", "katex/katex.min.css", "katex/auto-render.min.js",
  "icones/icone-192.png", "icones/icone-512.png", "manifest.webmanifest"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request).then(resp => {
    if (resp.ok && new URL(e.request.url).origin === location.origin) { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return resp;
  })));
});
