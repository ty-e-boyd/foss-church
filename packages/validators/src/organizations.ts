import { z } from "zod";

export const organizationSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(255),
  slug: z
    .string()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  logoUrl: z.string().url().nullable().optional(),
  website: z.string().url().nullable().optional(),
  timezone: z.string().default("America/Chicago"),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const createOrganizationSchema = organizationSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateOrganizationSchema = createOrganizationSchema.partial();

export type OrganizationInput = z.infer<typeof createOrganizationSchema>;
export type OrganizationUpdateInput = z.infer<typeof updateOrganizationSchema>;
export type OrganizationOutput = z.infer<typeof organizationSchema>;
