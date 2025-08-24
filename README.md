## JourNews MVP

Webapp responsiva: feed por formatos, creación de piezas y anuncios nativos.

### Rutas clave
- `/` Todos
- `/tv`, `/radio`, `/periodico`, `/imagenes`
- `/create` (subida)
- `/t/[slug]` (Tema básico)

### API
- `GET/POST /api/pieces`
- `GET /api/ads/serve`
- `POST /upload/init` (stub Plan A)

### Setup
1) Copia `.env.example` a `.env.local` y completa claves cuando integremos Supabase/analytics.
2) Instala dependencias y ejecuta:
```bash
npm i
npm run dev
```

### Semillas
Se generan en memoria al iniciar (`lib/db.ts`): 10+ piezas de demo y 2 campañas.

### Próximo
- Supabase (Auth/DB/Storage) + firma en `/upload/init`
- PostHog/Sentry
- Frequency cap real de PublicAdis
