# Market Pulse — Dashboard de Analítica Cripto

Dashboard en tiempo real de los mercados de criptomonedas, con estética de terminal financiero: cinta de cotizaciones desplazable, mini-gráficos de tendencia y vista detallada con historial de precios de 7 días.

![status](https://img.shields.io/badge/status-en%20desarrollo-yellow)
![license](https://img.shields.io/badge/license-MIT-blue)

##  Características

-  **Datos en vivo**: consume la API pública de [CoinGecko](https://www.coingecko.com/en/api), refrescando automáticamente cada minuto.
-  **Cinta de cotizaciones**: una tira desplazable en la parte superior, al estilo de las pantallas de una bolsa de valores.
-  **Mini-gráficos de tendencia (sparklines)** en cada tarjeta, y un gráfico ampliado de 7 días al hacer clic.
-  **Backend con caché en memoria**: evita golpear el rate-limit de la API pública y reduce la latencia percibida.
-  **Diseño propio**: paleta oscura tipo terminal, tipografía monoespaciada (`IBM Plex Mono`) para todos los datos numéricos.

## Arquitectura

```
dashboard-app/
├── backend/           # API proxy + caché (Node, Express, TypeScript)
│   └── src/
│       ├── services/   # Integración con CoinGecko
│       ├── controllers/
│       ├── routes/
│       └── cache/       # Caché en memoria con TTL
└── frontend/          # SPA (React, TypeScript, Vite, Tailwind, Recharts)
    └── src/
        ├── components/  # TickerTape, CoinCard, Sparkline, CoinDetailModal
        ├── hooks/        # useTopCoins, useCoinHistory (React Query)
        └── pages/
```

## Stack tecnológico

| Capa | Tecnologías |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Recharts, TanStack Query |
| Backend | Node.js, Express, TypeScript, Axios |
| Datos | API pública de CoinGecko (sin necesidad de API key) |

## Cómo correrlo localmente

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev                # http://localhost:4001
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                # http://localhost:5174
```

Abre `http://localhost:5174` y verás los 20 principales criptoactivos por capitalización de mercado, actualizándose en vivo.

## Decisiones de diseño

- **Caché en el backend, no en el frontend**: así todos los usuarios comparten la misma ventana de caché y se reduce drásticamente el número de llamadas a la API externa (importante porque CoinGecko limita peticiones sin API key).
- **Tipografía monoespaciada para los números**: en interfaces financieras, alinear dígitos facilita la lectura rápida de tablas y series de precios — es una convención tomada de terminales como Bloomberg.
- **Animación de la cinta respeta `prefers-reduced-motion`**: se desactiva automáticamente para usuarios que prefieren menos movimiento en pantalla.

## Posibles mejoras futuras

- [ ] Selector de rango de tiempo (24h / 7d / 30d / 1y) en el gráfico de detalle
- [ ] Watchlist persistente (favoritos) con backend propio
- [ ] Comparador de dos o más activos en el mismo gráfico
- [ ] Modo claro / oscuro alternable
- [ ] Tests unitarios de los endpoints del backend con Vitest + Supertest

## Licencia

MIT
