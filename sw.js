// Service worker — Gerador de Diagrama Elétrico
// Troque a versão a cada publicação para forçar a atualização do cache.
const VERSAO = 'gde-v1.1.0';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png',
  './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png',
  './exemplos/exemplo-unifilar.json'
];
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSAO);
    await c.addAll(SHELL);
    try { await c.add(new Request(CDN, { mode: 'cors' })); } catch (_) { /* fica para o primeiro uso */ }
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSAO) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'atualizar') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;               // chamadas de IA (POST) passam direto
  const url = new URL(req.url);

  // Navegação: rede primeiro (pega versão nova), cache se estiver offline
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        const c = await caches.open(VERSAO); c.put('./index.html', r.clone());
        return r;
      } catch (_) {
        return (await caches.match('./index.html')) || (await caches.match('./'));
      }
    })());
    return;
  }

  // jsPDF do CDN: cache primeiro
  if (url.href === CDN) {
    e.respondWith((async () => {
      const hit = await caches.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok) (await caches.open(VERSAO)).put(req, r.clone());
      return r;
    })());
    return;
  }

  // Arquivos do próprio app: cache e atualiza em segundo plano
  if (url.origin === self.location.origin) {
    e.respondWith((async () => {
      const c = await caches.open(VERSAO);
      const hit = await c.match(req);
      const rede = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || rede;
    })());
  }
});
