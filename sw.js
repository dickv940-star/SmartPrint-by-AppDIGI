/*
 * SmartPrint by AppDIGI — Cloudflare Pages PWA
 * Cache v7.5. Root-relative paths work on Pages and GitHub Pages.
 */
"use strict";

const CACHE_NAME = "smartprint-v7.5";
const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./css/responsive.css",
  "./css/theme.css",
  "./js/app.js",
  "./js/settings.js",
  "./js/preview.js",
  "./js/image.js",
  "./js/pdf.js",
  "./js/barcode.js",
  "./js/barcode-pro.js",
  "./js/grid-layout.js",
  "./js/qrcode.js",
  "./js/label.js",
  "./js/label-editor.js",
  "./js/bluetooth.js",
  "./js/printer.js",
  "./js/escpos.js",
  "./js/tspl.js",
  "./js/zpl.js",
  "./js/cpcl.js",
  "./js/install.js",
  "./js/core/input.js",
  "./js/core/scene.js",
  "./js/core/toolmanager.js",
  "./js/designer/designer.js",
  "./js/designer/renderer.js",
  "./js/designer/selection.js",
  "./js/tools/basetool.js",
  "./js/tools/select.js",
  "./js/tools/transform/move.js",
  "./objects/object.js",
  "./assets/logo.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-512-maskable.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith("smartprint-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const appCode = /\\.(?:js|css)$/.test(url.pathname) ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/manifest.json") ||
    url.pathname.endsWith("/sw.js");

  if (appCode) {
    event.respondWith(
      fetch(request, { cache: "no-store" }).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match(request).then(cached => {
        if (cached) return cached;
        return caches.match(new URL("./index.html", self.registration.scope).toString());
      }))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    }).catch(() => caches.match(new URL("./index.html", self.registration.scope).toString()))
  );
});
