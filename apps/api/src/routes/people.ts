import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { and, eq, ilike, or, sql } from "drizzle-orm";
import { db, people } from "@foss-church/db";
import {
  createPersonSchema,
  updatePersonSchema,
  listPeopleQuerySchema,
} from "@foss-church/validators";

export const peopleRoutes = new Hono();

// List people for an organization
peopleRoutes.get("/", zValidator("query", listPeopleQuerySchema), async (c) => {
  const query = c.req.valid("query");

  const conditions = [eq(people.organizationId, query.organizationId)];

  if (query.membershipStatus) {
    conditions.push(eq(people.membershipStatus, query.membershipStatus));
  }

  if (query.isActive !== undefined) {
    conditions.push(eq(people.isActive, query.isActive));
  }

  if (query.search) {
    const searchTerm = `%${query.search}%`;
    conditions.push(
      or(
        ilike(people.firstName, searchTerm),
        ilike(people.lastName, searchTerm),
        ilike(people.email, searchTerm)
      )!
    );
  }

  const result = await db
    .select()
    .from(people)
    .where(and(...conditions))
    .limit(query.limit)
    .offset(query.offset)
    .orderBy(people.lastName, people.firstName);

  const countResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(people)
    .where(and(...conditions));

  return c.json({
    data: result,
    pagination: {
      total: Number(countResult[0].count),
      limit: query.limit,
      offset: query.offset,
    },
  });
});

// Get single person
peopleRoutes.get("/:id", async (c) => {
  const id = c.req.param("id");
  const result = await db.select().from(people).where(eq(people.id, id));

  if (result.length === 0) {
    return c.json({ error: "Person not found" }, 404);
  }

  return c.json(result[0]);
});

// Create person
peopleRoutes.post("/", zValidator("json", createPersonSchema), async (c) => {
  const data = c.req.valid("json");

  const result = await db.insert(people).values(data).returning();

  return c.json(result[0], 201);
});

// Update person
peopleRoutes.patch(
  "/:id",
  zValidator("json", updatePersonSchema),
  async (c) => {
    const id = c.req.param("id");
    const data = c.req.valid("json");

    const result = await db
      .update(people)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(people.id, id))
      .returning();

    if (result.length === 0) {
      return c.json({ error: "Person not found" }, 404);
    }

    return c.json(result[0]);
  }
);

// Soft delete person (set isActive to false)
peopleRoutes.delete("/:id", async (c) => {
  const id = c.req.param("id");

  const result = await db
    .update(people)
    .set({ isActive: false, updatedAt: new Date() })
    .where(eq(people.id, id))
    .returning();

  if (result.length === 0) {
    return c.json({ error: "Person not found" }, 404);
  }

  return c.json({ success: true });
});
