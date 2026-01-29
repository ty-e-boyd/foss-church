import {
  pgTable,
  text,
  timestamp,
  uuid,
  boolean,
  date,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { organizations } from "./organizations";
import { users } from "./users";
import { familyMembers } from "./families";
import { groupMembers } from "./groups";

export const people = pgTable("people", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organization_id")
    .notNull()
    .references(() => organizations.id, { onDelete: "cascade" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email"),
  phone: text("phone"),
  avatarUrl: text("avatar_url"),
  birthDate: date("birth_date"),
  gender: text("gender", { enum: ["male", "female", "other"] }),
  maritalStatus: text("marital_status", {
    enum: ["single", "married", "divorced", "widowed"],
  }),
  membershipStatus: text("membership_status", {
    enum: ["visitor", "regular", "member"],
  })
    .notNull()
    .default("visitor"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  zipCode: text("zip_code"),
  notes: text("notes"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const peopleRelations = relations(people, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [people.organizationId],
    references: [organizations.id],
  }),
  user: one(users, {
    fields: [people.userId],
    references: [users.id],
  }),
  familyMemberships: many(familyMembers),
  groupMemberships: many(groupMembers),
}));

export type Person = typeof people.$inferSelect;
export type NewPerson = typeof people.$inferInsert;
