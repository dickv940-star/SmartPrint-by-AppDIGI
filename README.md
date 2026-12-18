# SmartPrint by AppDIGI

SmartPrint is a browser-based printing workspace for supported PDF and image files, thermal printers, labels, barcodes, and QR codes.

## Run locally

Serve this folder from a local HTTPS development server (or localhost). Open `index.html` in a modern browser.

## Deployment

This repository is connected to the VANNDIK Cloudflare Pages project:

- Production URL: https://smartprint-appdigi.pages.dev
- Build command: none (static HTML/CSS/JavaScript)
- Output directory: repository root (`.`)
- Production branch: `main`

The PWA manifest and Service Worker use relative paths so the app can run from the Pages project root. Updates pushed to `main` are deployed by Cloudflare Pages.

## Printer compatibility

Printer access is performed locally by the visitor's browser. No printer server, paid API, or subscription service is used.

- Web Bluetooth (BLE): use a supported Chromium browser on HTTPS and a printer exposing a compatible BLE GATT write characteristic.
- Web Serial / Bluetooth Classic COM: use a supported Chromium desktop browser (typically Chrome or Edge on Windows) and a paired printer exposed as a serial/COM port.
- If a browser does not expose the required API, use the browser's normal print dialog where supported or open SmartPrint in a compatible browser.

Bluetooth and serial device pickers must be opened by a direct user action. The website cannot silently connect to a printer or bypass browser permission prompts.

## Free-tier operating model

The app is static and uses the free-tier hosting path. It has no paid backend or paid API dependency. Third-party CDN libraries are used for PDF, barcode, and QR functionality; availability of those CDNs is required for the corresponding features unless the libraries are later bundled locally.

## Privacy

Files are processed in the browser. SmartPrint does not upload selected print documents to a VANNDIK server.
