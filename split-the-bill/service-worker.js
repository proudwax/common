const VERSION = "b49ef800902067e2c8fb";
const ASSETS = ["assets/taiga-ui/icons/check.svg","assets/taiga-ui/icons/chevron-down.svg","assets/taiga-ui/icons/chevron-left.svg","assets/taiga-ui/icons/chevron-right.svg","assets/taiga-ui/icons/chevron-up.svg","assets/taiga-ui/icons/circle-alert.svg","assets/taiga-ui/icons/circle-check.svg","assets/taiga-ui/icons/circle-x.svg","assets/taiga-ui/icons/coins.svg","assets/taiga-ui/icons/copy.svg","assets/taiga-ui/icons/ellipsis.svg","assets/taiga-ui/icons/file-plus.svg","assets/taiga-ui/icons/info.svg","assets/taiga-ui/icons/list-checks.svg","assets/taiga-ui/icons/list.svg","assets/taiga-ui/icons/minus.svg","assets/taiga-ui/icons/palette.svg","assets/taiga-ui/icons/pencil.svg","assets/taiga-ui/icons/percent.svg","assets/taiga-ui/icons/plus.svg","assets/taiga-ui/icons/receipt.svg","assets/taiga-ui/icons/rotate-ccw.svg","assets/taiga-ui/icons/ruler.svg","assets/taiga-ui/icons/save.svg","assets/taiga-ui/icons/search.svg","assets/taiga-ui/icons/settings.svg","assets/taiga-ui/icons/share-2.svg","assets/taiga-ui/icons/sliders-horizontal.svg","assets/taiga-ui/icons/tag.svg","assets/taiga-ui/icons/trash-2.svg","assets/taiga-ui/icons/undo-2.svg","assets/taiga-ui/icons/user-plus.svg","assets/taiga-ui/icons/user.svg","assets/taiga-ui/icons/users.svg","assets/taiga-ui/icons/x.svg","favicon.ico","icons/apple-touch-152.png","icons/apple-touch-167.png","icons/apple-touch-180.png","icons/table-128.png","icons/table-144.png","icons/table-152.png","icons/table-192.png","icons/table-256.png","icons/table-384.png","icons/table-48.png","icons/table-512.png","icons/table-72.png","icons/table-96.png","icons/table-maskable-192.png","icons/table-maskable-512.png","icons/table.svg","index.html","main-VLBIAGXL.js","manifest.webmanifest","share-qr.png","styles-EFBPFNQ2.css"];
const scope = self.registration.scope;
const index = new URL('index.html', scope).href;
const urls = ASSETS.map((path) => new URL(path, scope).href);
const precached = new Set(urls);
const prefix = 'split-the-bill:' + scope + ':';
const CACHE = prefix + VERSION;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(urls.map((url) => new Request(url, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(prefix) && key !== CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => (await cache.match(index)) ?? fetch(request)),
    );
  } else if (precached.has(request.url)) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => (await cache.match(request)) ?? fetch(request)),
    );
  }
});
