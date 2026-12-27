# AURVEX GLOBAL website (Angular 22, static)
Run: `npm install` then `npm start` (http://localhost:4200). Needs Node 22.22.3+, 24.15+ or 26+.
Live build: `npm run build`, upload `dist/aurvex/browser` to hosting.
Set the host to serve index.html for unknown paths, and turn on SSL.

## Before going live
- `src/app/data.ts`: add business email, product specifications and MOQ.
- `public/products/`: add photos named 1.jpg to 11.jpg (same order as data.ts).

## Not in this static version
Admin panel, login, stored enquiries and automatic email. These need a backend.
