# وِرد | MUSLIM-WIRD — Official APK Distribution Website

Official bilingual (Arabic RTL + English LTR) Islamic landing and Android APK download website for **WIRD | وِرد** (`«اجعل للخير وِردًا كل يوم»`).

## Highlights
- **WIRD Emerald & Gold Islamic Identity** (`#0B211B`, `#153B30`, `#C7A45B`, `#F5F0E5`) with subtle 8-pointed Rub el-Hizb (`۞`) geometric lattice.
- **Live Interactive Android Phone Preview:** Verbatim Tanzil Surah Al-Fatihah rendered in the bundled official **KFGQPC Uthmanic Script HAFS v18** calligraphy font (with live Light Parchment / Night Emerald toggle), 3D Qibla Compass preview, and clickable Digital Tasbeeh counter.
- **Verified APK Release Card:** Direct APK download, Scan-to-Download **QR Code**, click-to-copy **SHA-256** checksum, release notes (`v1.0.1` – `v1.0.4`), 3-step Android install guide, and collapsible FAQ.

## Deploy on Vercel (1 Click)
1. Import `https://github.com/Sherif42022028/MUSLIM-WIRD` in Vercel.
2. Vercel auto-detects `vite` from `vercel.json` (`npm run build` → `dist`).
3. Optional: set `VITE_APK_DOWNLOAD_URL` in Vercel Environment Variables if hosting the APK on a custom CDN (defaults to `/downloads/WIRD-v1.0.4-arm64.apk` hosted directly on Vercel).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Updating to a Newer APK Version
Update `src/config/release.ts` (`LATEST_VERSION`, `versionCode`, `sizeLabel`, `sha256`, and `RELEASE_HISTORY`), then push to `main` — Vercel redeploys automatically.
