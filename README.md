# Mios Media Website

Web prezentacija za **Mios Media** — digitalnu marketing agenciju iz Banje Luke (social media, foto i video produkcija, grafički dizajn i web development).

## Tehnologije

- React 18 + TypeScript + Vite
- Tailwind CSS v4 + Motion
- Vercel Serverless Functions + Resend (kontakt forma)

## Pokretanje lokalno

```bash
npm install
npm run dev
```

## Build za produkciju

```bash
npm run build
```

## Varijable okruženja

Kopirajte `.env.example` u `.env.local` i dodajte vaš Resend API ključ:

```env
RESEND_API_KEY=your_resend_api_key_here
```
