import { z } from "zod";

export const groupTypeEnum = z.enum([
  "small_group",
  "ministry",
  "class",
  "team",
]);
export const groupMemberRoleEnum = z.enum(["leader", "co-leader", "member"]);

export const groupSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  name: z.string().min(1).max(255),
  description: z.string().nullable().optional(),
  groupType: groupTypeEnum.default("small_group"),
  meetingDay: z.string().max(20).nullable().optional(),
  meetingTime: z.string().max(20).nullable().optional(),
  meetingLocation: z.string().max(255).nullable().optional(),
  isActive: z.boolean().default(true),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const createGroupSchema = groupSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateGroupSchema = createGroupSchema
  .omit({ organizationId: true })
  .partial();

export const groupMemberSchema = z.object({
  id: z.string().uuid(),
  groupId: z.string().uuid(),
  personId: z.string().uuid(),
  role: groupMemberRoleEnum.default("member"),
  joinedAt: z.coerce.date(),
});

export const addGroupMemberSchema = z.object({
  personId: z.string().uuid(),
  role: groupMemberRoleEnum.default("member"),
});

export const listGroupsQuerySchema = z.object({
  organizationId: z.string().uuid(),
  groupType: groupTypeEnum.optional(),
  isActive: z
    .string()
    .transform((v) => v === "true")
    .optional(),
  search: z.string().optional(),
  limit: z.coerce.number().min(1).max(100).default(50),
  offset: z.coerce.number().min(0).default(0),
});

export type GroupInput = z.infer<typeof createGroupSchema>;
export type GroupUpdateInput = z.infer<typeof updateGroupSchema>;
export type GroupOutput = z.infer<typeof groupSchema>;
export type GroupMemberInput = z.infer<typeof addGroupMemberSchema>;
export type GroupMemberOutput = z.infer<typeof groupMemberSchema>;
export type ListGroupsQuery = z.infer<typeof listGroupsQuerySchema>;
