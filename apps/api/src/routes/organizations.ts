import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { eq } from "drizzle-orm";
import { db, organizations } from "@foss-church/db";
import {
  createOrganizationSchema,
  updateOrganizationSchema,
} from "@foss-church/validators";
import { z } from "zod";

export const organizationsRoutes = new Hono();

// List all organizations
organizationsRoutes.get("/", async (c) => {
  const result = await db.select().from(organizations);
  return c.json(result);
});

// Get single organization
organizationsRoutes.get("/:id", async (c) => {
  const id = c.req.param("id");
  const result = await db
    .select()
    .from(organizations)
    .where(eq(organizations.id, id));

  if (result.length === 0) {
    return c.json({ error: "Organization not found" }, 404);
  }

  return c.json(result[0]);
});

// Get organization by slug
organizationsRoutes.get("/slug/:slug", async (c) => {
  const slug = c.req.param("slug");
  const result = await db
    .select()
    .from(organizations)
    .where(eq(organizations.slug, slug));

  if (result.length === 0) {
    return c.json({ error: "Organization not found" }, 404);
  }

  return c.json(result[0]);
});

// Create organization
organizationsRoutes.post(
  "/",
  zValidator("json", createOrganizationSchema),
  async (c) => {
    const data = c.req.valid("json");

    const result = await db.insert(organizations).values(data).returning();

    return c.json(result[0], 201);
  }
);

// Update organization
organizationsRoutes.patch(
  "/:id",
  zValidator("json", updateOrganizationSchema),
  async (c) => {
    const id = c.req.param("id");
    const data = c.req.valid("json");

    const result = await db
      .update(organizations)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(organizations.id, id))
      .returning();

    if (result.length === 0) {
      return c.json({ error: "Organization not found" }, 404);
    }

    return c.json(result[0]);
  }
);

// Delete organization
organizationsRoutes.delete("/:id", async (c) => {
  const id = c.req.param("id");

  const result = await db
    .delete(organizations)
    .where(eq(organizations.id, id))
    .returning();

  if (result.length === 0) {
    return c.json({ error: "Organization not found" }, 404);
  }

  return c.json({ success: true });
});
