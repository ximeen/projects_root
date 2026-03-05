import { relations } from "drizzle-orm";
import { boolean, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { ticketStatusEnum } from "./enums";
import { invites } from "./invites";

export const tickets = pgTable("tickets", {
  id: uuid("id").primaryKey().defaultRandom(),
  inviteId: uuid("invite_id")
    .notNull()
    .unique()
    .references(() => invites.id),
  code: varchar("code", { length: 30 }).notNull().unique(),
  status: ticketStatusEnum("status").notNull().default("VALID"),
  checkedIn: boolean("checked_in").notNull().default(false),
  checkedAt: timestamp("checked_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const ticketsRelations = relations(tickets, ({ one }) => ({
  invite: one(invites, { fields: [tickets.inviteId], references: [invites.id] }),
}));
