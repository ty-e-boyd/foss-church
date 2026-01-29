import { z } from "zod";

export const familyRoleEnum = z.enum(["head", "spouse", "child", "other"]);

export const familySchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  name: z.string().min(1).max(255),
  address: z.string().max(255).nullable().optional(),
  city: z.string().max(100).nullable().optional(),
  state: z.string().max(50).nullable().optional(),
  zipCode: z.string().max(20).nullable().optional(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const createFamilySchema = familySchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateFamilySchema = createFamilySchema
  .omit({ organizationId: true })
  .partial();

export const familyMemberSchema = z.object({
  id: z.string().uuid(),
  familyId: z.string().uuid(),
  personId: z.string().uuid(),
  role: familyRoleEnum.default("other"),
  createdAt: z.coerce.date(),
});

export const addFamilyMemberSchema = z.object({
  personId: z.string().uuid(),
  role: familyRoleEnum.default("other"),
});

export const listFamiliesQuerySchema = z.object({
  organizationId: z.string().uuid(),
  search: z.string().optional(),
  limit: z.coerce.number().min(1).max(100).default(50),
  offset: z.coerce.number().min(0).default(0),
});

export type FamilyInput = z.infer<typeof createFamilySchema>;
export type FamilyUpdateInput = z.infer<typeof updateFamilySchema>;
export type FamilyOutput = z.infer<typeof familySchema>;
export type FamilyMemberInput = z.infer<typeof addFamilyMemberSchema>;
export type FamilyMemberOutput = z.infer<typeof familyMemberSchema>;
export type ListFamiliesQuery = z.infer<typeof listFamiliesQuerySchema>;
