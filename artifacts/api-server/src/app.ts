import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import path from "path";
import { mkdirSync, existsSync } from "fs";
import router from "./routes";
import { logger } from "./lib/logger";

const uploadsPath = (existsSync("/home/u211298421/sarria-uploads") ? "/home/u211298421/sarria-uploads" : path.join(process.cwd(), "uploads"));
if (!existsSync(uploadsPath)) mkdirSync(uploadsPath, { recursive: true });

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return { id: req.id, method: req.method, url: req.url?.split("?")[0] };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  }),
);
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/api/uploads", express.static(uploadsPath));
app.use("/api", router);

// Pagina web: Node la entrega si el dominio completo apunta a la app
const webPath = path.join(process.cwd(), "artifacts/jardineria/dist/public");
app.use(express.static(webPath));
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api")) return next();
  res.sendFile(path.join(webPath, "index.html"));
});

export default app;
