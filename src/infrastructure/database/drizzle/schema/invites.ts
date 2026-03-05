import { relations } from "drizzle-orm";
import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { inviteStatusEnum, inviteTypeEnum } from "./enums";
import { guests } from "./guests";
import { tickets } from "./tickets";

export const invites = pgTable("invites", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  guestId: uuid("guest_id")
    .notNull()
    .references(() => guests.id),
  status: inviteStatusEnum("status").notNull().default("PENDING"),
  type: inviteTypeEnum("type").notNull().default("FREE"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const invitesRelations = relations(invites, ({ one }) => ({
  guest: one(guests, { fields: [invites.guestId], references: [guests.id] }),
  ticket: one(tickets, { fields: [invites.id], references: [tickets.inviteId] }),
}));
