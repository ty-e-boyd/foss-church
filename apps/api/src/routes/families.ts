import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { and, eq, ilike, sql } from "drizzle-orm";
import { db, families, familyMembers, people } from "@foss-church/db";
import {
  createFamilySchema,
  updateFamilySchema,
  addFamilyMemberSchema,
  listFamiliesQuerySchema,
} from "@foss-church/validators";

export const familiesRoutes = new Hono();

// List families for an organization
familiesRoutes.get(
  "/",
  zValidator("query", listFamiliesQuerySchema),
  async (c) => {
    const query = c.req.valid("query");

    const conditions = [eq(families.organizationId, query.organizationId)];

    if (query.search) {
      const searchTerm = `%${query.search}%`;
      conditions.push(ilike(families.name, searchTerm));
    }

    const result = await db
      .select()
      .from(families)
      .where(and(...conditions))
      .limit(query.limit)
      .offset(query.offset)
      .orderBy(families.name);

    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(families)
      .where(and(...conditions));

    return c.json({
      data: result,
      pagination: {
        total: Number(countResult[0].count),
        limit: query.limit,
        offset: query.offset,
      },
    });
  }
);

// Get single family with members
familiesRoutes.get("/:id", async (c) => {
  const id = c.req.param("id");
  const familyResult = await db
    .select()
    .from(families)
    .where(eq(families.id, id));

  if (familyResult.length === 0) {
    return c.json({ error: "Family not found" }, 404);
  }

  const membersResult = await db
    .select({
      id: familyMembers.id,
      role: familyMembers.role,
      createdAt: familyMembers.createdAt,
      person: {
        id: people.id,
        firstName: people.firstName,
        lastName: people.lastName,
        email: people.email,
        phone: people.phone,
        avatarUrl: people.avatarUrl,
      },
    })
    .from(familyMembers)
    .innerJoin(people, eq(familyMembers.personId, people.id))
    .where(eq(familyMembers.familyId, id));

  return c.json({
    ...familyResult[0],
    members: membersResult,
  });
});

// Create family
familiesRoutes.post("/", zValidator("json", createFamilySchema), async (c) => {
  const data = c.req.valid("json");

  const result = await db.insert(families).values(data).returning();

  return c.json(result[0], 201);
});

// Update family
familiesRoutes.patch(
  "/:id",
  zValidator("json", updateFamilySchema),
  async (c) => {
    const id = c.req.param("id");
    const data = c.req.valid("json");

    const result = await db
      .update(families)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(families.id, id))
      .returning();

    if (result.length === 0) {
      return c.json({ error: "Family not found" }, 404);
    }

    return c.json(result[0]);
  }
);

// Delete family
familiesRoutes.delete("/:id", async (c) => {
  const id = c.req.param("id");

  const result = await db
    .delete(families)
    .where(eq(families.id, id))
    .returning();

  if (result.length === 0) {
    return c.json({ error: "Family not found" }, 404);
  }

  return c.json({ success: true });
});

// Add member to family
familiesRoutes.post(
  "/:id/members",
  zValidator("json", addFamilyMemberSchema),
  async (c) => {
    const familyId = c.req.param("id");
    const data = c.req.valid("json");

    // Check family exists
    const familyExists = await db
      .select({ id: families.id })
      .from(families)
      .where(eq(families.id, familyId));

    if (familyExists.length === 0) {
      return c.json({ error: "Family not found" }, 404);
    }

    const result = await db
      .insert(familyMembers)
      .values({
        familyId,
        personId: data.personId,
        role: data.role,
      })
      .returning();

    return c.json(result[0], 201);
  }
);

// Remove member from family
familiesRoutes.delete("/:id/members/:memberId", async (c) => {
  const familyId = c.req.param("id");
  const memberId = c.req.param("memberId");

  const result = await db
    .delete(familyMembers)
    .where(
      and(eq(familyMembers.familyId, familyId), eq(familyMembers.id, memberId))
    )
    .returning();

  if (result.length === 0) {
    return c.json({ error: "Family member not found" }, 404);
  }

  return c.json({ success: true });
});
