import { sql } from "drizzle-orm";
import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, servicesTable } from "@workspace/db";

const router: IRouter = Router();

db.execute(sql`ALTER TABLE services ADD COLUMN IF NOT EXISTS media_url text NOT NULL DEFAULT ''`)
  .catch((err) => console.error("No se pudo crear media_url", err));

router.get("/services", async (_req, res): Promise<void> => {
  const services = await db
    .select()
    .from(servicesTable)
    .where(eq(servicesTable.active, true))
    .orderBy(servicesTable.sortOrder);
  res.json(services);
});

export default router;
