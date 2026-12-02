# BillSync
AI-powered invoice & expense management (static site + two Vercel serverless functions).

## Deploy on Vercel
1. Push this folder to GitHub (or run `npx vercel` inside it).
2. Import the repo in Vercel. Framework preset: **Other**. No build command.
3. Add environment variable `GEMINI_API_KEY` (free key: https://aistudio.google.com/apikey). Redeploy.

Without the key the app still works; extraction and the assistant show an error and you can enter invoices manually.

## Notes
- Invoices are stored in the browser (localStorage). Swap `save()` / `load()` in index.html for a database when you need multi-user.
- Vercel limits request bodies to ~4.5 MB, so PDFs should be under ~3 MB. Images are auto-compressed.
- Demo records are labelled "Demo" and can be removed from Settings (Clear demo data).
