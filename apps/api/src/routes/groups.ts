import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { and, eq, ilike, sql } from "drizzle-orm";
import { db, groups, groupMembers, people } from "@foss-church/db";
import {
  createGroupSchema,
  updateGroupSchema,
  addGroupMemberSchema,
  listGroupsQuerySchema,
} from "@foss-church/validators";

export const groupsRoutes = new Hono();

// List groups for an organization
groupsRoutes.get("/", zValidator("query", listGroupsQuerySchema), async (c) => {
  const query = c.req.valid("query");

  const conditions = [eq(groups.organizationId, query.organizationId)];

  if (query.groupType) {
    conditions.push(eq(groups.groupType, query.groupType));
  }

  if (query.isActive !== undefined) {
    conditions.push(eq(groups.isActive, query.isActive));
  }

  if (query.search) {
    const searchTerm = `%${query.search}%`;
    conditions.push(ilike(groups.name, searchTerm));
  }

  const result = await db
    .select()
    .from(groups)
    .where(and(...conditions))
    .limit(query.limit)
    .offset(query.offset)
    .orderBy(groups.name);

  const countResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(groups)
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

// Get single group with members
groupsRoutes.get("/:id", async (c) => {
  const id = c.req.param("id");
  const groupResult = await db.select().from(groups).where(eq(groups.id, id));

  if (groupResult.length === 0) {
    return c.json({ error: "Group not found" }, 404);
  }

  const membersResult = await db
    .select({
      id: groupMembers.id,
      role: groupMembers.role,
      joinedAt: groupMembers.joinedAt,
      person: {
        id: people.id,
        firstName: people.firstName,
        lastName: people.lastName,
        email: people.email,
        phone: people.phone,
        avatarUrl: people.avatarUrl,
      },
    })
    .from(groupMembers)
    .innerJoin(people, eq(groupMembers.personId, people.id))
    .where(eq(groupMembers.groupId, id));

  return c.json({
    ...groupResult[0],
    members: membersResult,
  });
});

// Create group
groupsRoutes.post("/", zValidator("json", createGroupSchema), async (c) => {
  const data = c.req.valid("json");

  const result = await db.insert(groups).values(data).returning();

  return c.json(result[0], 201);
});

// Update group
groupsRoutes.patch(
  "/:id",
  zValidator("json", updateGroupSchema),
  async (c) => {
    const id = c.req.param("id");
    const data = c.req.valid("json");

    const result = await db
      .update(groups)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(groups.id, id))
      .returning();

    if (result.length === 0) {
      return c.json({ error: "Group not found" }, 404);
    }

    return c.json(result[0]);
  }
);

// Delete group
groupsRoutes.delete("/:id", async (c) => {
  const id = c.req.param("id");

  const result = await db.delete(groups).where(eq(groups.id, id)).returning();

  if (result.length === 0) {
    return c.json({ error: "Group not found" }, 404);
  }

  return c.json({ success: true });
});

// Add member to group
groupsRoutes.post(
  "/:id/members",
  zValidator("json", addGroupMemberSchema),
  async (c) => {
    const groupId = c.req.param("id");
    const data = c.req.valid("json");

    // Check group exists
    const groupExists = await db
      .select({ id: groups.id })
      .from(groups)
      .where(eq(groups.id, groupId));

    if (groupExists.length === 0) {
      return c.json({ error: "Group not found" }, 404);
    }

    const result = await db
      .insert(groupMembers)
      .values({
        groupId,
        personId: data.personId,
        role: data.role,
      })
      .returning();

    return c.json(result[0], 201);
  }
);

// Remove member from group
groupsRoutes.delete("/:id/members/:memberId", async (c) => {
  const groupId = c.req.param("id");
  const memberId = c.req.param("memberId");

  const result = await db
    .delete(groupMembers)
    .where(
      and(eq(groupMembers.groupId, groupId), eq(groupMembers.id, memberId))
    )
    .returning();

  if (result.length === 0) {
    return c.json({ error: "Group member not found" }, 404);
  }

  return c.json({ success: true });
});
