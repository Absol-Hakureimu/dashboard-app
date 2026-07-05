import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import coinsRoutes from "./routes/coins.routes";

const app = express();
const PORT = process.env.PORT ?? 4001;
const CLIENT_URL = process.env.CLIENT_URL ?? "http://localhost:5174";

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/coins", coinsRoutes);

// Manejo de errores centralizado (incluye errores de la API externa de CoinGecko)
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  const status = (err as any)?.response?.status ?? 500;
  const message =
    status === 429
      ? "Límite de peticiones a CoinGecko alcanzado, intenta de nuevo en unos segundos"
      : "Error al obtener datos de mercado";
  res.status(status).json({ message });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor del dashboard escuchando en http://localhost:${PORT}`);
});
