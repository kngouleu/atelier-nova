import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const leads = sqliteTable("leads", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(), email: text("email").notNull(), company: text("company").notNull().default(""),
  need: text("need").notNull(), budget: text("budget").notNull(), timeline: text("timeline").notNull(),
  language: text("language").notNull().default("en"), status: text("status").notNull().default("new"),
  createdAt: text("created_at").notNull(),
});
