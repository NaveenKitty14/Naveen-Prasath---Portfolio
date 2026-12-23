# NP Admin Studio — Standalone Mobile CMS App

Independent React 18 + Vite CMS app connected to the live portfolio at **`https://naveenkitty14.github.io/Naveen-Prasath---Portfolio/`**.

## How the Connection Works (100% Free)
- **Pull Live (`Sync Live`):** Reads `https://naveenkitty14.github.io/Naveen-Prasath---Portfolio/data.json` directly so you always start from the latest live content.
- **Publish Live:** Commits updated `src/data/portfolioData.js` and `public/data.json` straight to `NaveenKitty14/Naveen-Prasath---Portfolio@main` using your GitHub Fine-Grained Token (Contents: Read & Write). GitHub Pages automatically rebuilds your live site in ~40 seconds.
- **Instant Cloud Sync (optional):** Also supports free Firebase Realtime Database or Supabase.
- **Connection Config:** Edit `src/config/portfolioLink.js` if you move the public portfolio to a custom domain.

## Run Locally
```powershell
npm install
npm run dev
```
Opens at **`http://localhost:5174/`** (PIN: `1425`).

## Deploy as Its Own Separate App (Vercel / Netlify)
Import `NaveenKitty14/Naveen-Prasath---Portfolio` and set:
- **Root Directory:** `admin-app`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Then open that private URL on your phone and tap **Add to Home Screen** to install **`NP Admin`** as a standalone mobile app!
