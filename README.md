# Car Coolka

Aplikace pro správu pojištění vozidel postavená s React, TypeScript a Vite.

## Technologie

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool a dev server
- **Tailwind CSS** - Styling
- **React Hook Form** - Formulářová validace

## Lokální vývoj

### Instalace závislostí

```bash
npm install
```

### Spuštění dev serveru

```bash
npm run dev
```

Aplikace poběží na `http://localhost:5173`

### Build pro produkci

```bash
npm run build
```

Build vytvoří statické soubory ve složce `dist/`.

### Preview produkčního buildu

```bash
npm run preview
```

## Nasazení

### Railway

Projekt je připraven pro nasazení na Railway:

1. Přihlaste se do [Railway](https://railway.app)
2. Vytvořte nový projekt
3. Připojte GitHub repository
4. Railway automaticky detekuje konfiguraci a nasadí aplikaci

Railway použije:
- **Build command**: `npm run build`
- **Start command**: `npm start`
- **Output directory**: `dist`

### GitHub

Projekt je připraven pro push na GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

## Struktura projektu

```
src/
├── components/       # React komponenty
│   ├── ui/          # UI komponenty (Button, Input, atd.)
│   └── ...          # Ostatní komponenty
├── pages/           # Stránky aplikace
├── services/        # API služby
├── styles/          # Globální styly
└── types/           # TypeScript typy
```

## License

MIT

