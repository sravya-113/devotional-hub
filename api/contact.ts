import type { VercelRequest, VercelResponse } from "@vercel/node";
import { z } from "zod";
import { insertContactMessageSchema, contactMessages } from "../shared/schema";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const input = insertContactMessageSchema.parse(req.body);

    // If DATABASE_URL is configured, store in PostgreSQL
    if (process.env.DATABASE_URL) {
      const { drizzle } = await import("drizzle-orm/node-postgres");
      const pg = await import("pg");

      const pool = new pg.default.Pool({
        connectionString: process.env.DATABASE_URL,
      });
      const db = drizzle(pool);

      const [newMessage] = await db
        .insert(contactMessages)
        .values(input)
        .returning();
      await pool.end();
      return res.status(201).json(newMessage);
    }

    // Without database, return success with the submitted data
    return res.status(201).json({
      id: Date.now(),
      ...input,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        message: err.errors[0].message,
        field: err.errors[0].path.join("."),
      });
    }
    console.error("Contact API error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}
