# KokGitu

Frontend React + Vite untuk KokGitu, sebuah AI debugging assistant.

## Menjalankan proyek dengan Gemini

Salin `.env.example` menjadi `.env`, lalu isi `GEMINI_API_KEY`. `GEMINI_MODEL`
opsional; default server adalah `gemini-3.6-flash`.

```bash
npm install
npx vercel dev --listen 5176
```

Gunakan Vercel CLI agar frontend Vite dan endpoint `/api/analyze` berjalan dari
origin yang sama. API key hanya dibaca oleh Vercel Function dan tidak tersedia
di bundle frontend.
