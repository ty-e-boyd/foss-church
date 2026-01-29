import { z } from "zod";

export const genderEnum = z.enum(["male", "female", "other"]);
export const maritalStatusEnum = z.enum([
  "single",
  "married",
  "divorced",
  "widowed",
]);
export const membershipStatusEnum = z.enum(["visitor", "regular", "member"]);

export const personSchema = z.object({
  id: z.string().uuid(),
  organizationId: z.string().uuid(),
  userId: z.string().uuid().nullable().optional(),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email().nullable().optional(),
  phone: z.string().max(20).nullable().optional(),
  avatarUrl: z.string().url().nullable().optional(),
  birthDate: z.string().nullable().optional(),
  gender: genderEnum.nullable().optional(),
  maritalStatus: maritalStatusEnum.nullable().optional(),
  membershipStatus: membershipStatusEnum.default("visitor"),
  address: z.string().max(255).nullable().optional(),
  city: z.string().max(100).nullable().optional(),
  state: z.string().max(50).nullable().optional(),
  zipCode: z.string().max(20).nullable().optional(),
  notes: z.string().nullable().optional(),
  isActive: z.boolean().default(true),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const createPersonSchema = personSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updatePersonSchema = createPersonSchema
  .omit({ organizationId: true })
  .partial();

export const listPeopleQuerySchema = z.object({
  organizationId: z.string().uuid(),
  membershipStatus: membershipStatusEnum.optional(),
  isActive: z
    .string()
    .transform((v) => v === "true")
    .optional(),
  search: z.string().optional(),
  limit: z.coerce.number().min(1).max(100).default(50),
  offset: z.coerce.number().min(0).default(0),
});

export type PersonInput = z.infer<typeof createPersonSchema>;
export type PersonUpdateInput = z.infer<typeof updatePersonSchema>;
export type PersonOutput = z.infer<typeof personSchema>;
export type ListPeopleQuery = z.infer<typeof listPeopleQuerySchema>;
