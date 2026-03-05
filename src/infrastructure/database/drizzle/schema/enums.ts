import { pgEnum } from "drizzle-orm/pg-core";

export const inviteStatusEnum = pgEnum("invite_status", ["PENDING", "CONFIRMED", "CANCELLED"]);
export const inviteTypeEnum = pgEnum("invite_type", ["FREE", "PAID"]);
export const ticketStatusEnum = pgEnum("ticket_status", ["VALID", "USED", "CANCELLED"]);
