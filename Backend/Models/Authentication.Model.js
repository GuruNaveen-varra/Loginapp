import {
  serial,
  varchar,
  pgTable,
  timestamp,
  text,
  integer,
  pgEnum,
} from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["user", "admin"]);
// 👤 Customers Table
export const customersTable = pgTable("customers", {
  id: serial("id").primaryKey(),

  username: varchar("username", { length: 50 }).notNull().unique(),

  firstName: varchar("first_name", { length: 100 }).notNull(),

  lastName: varchar("last_name", { length: 100 }).notNull(),

  emailId: varchar("email_id", { length: 250 }).notNull().unique(),

  password: text("password").notNull(),

  phoneNumber: varchar("phone_number", { length: 15 }).notNull(),

  role: roleEnum("role").default("user").notNull(),

  createdTime: timestamp("created_time").defaultNow(),
});

// 🔐 Session Table
export const customerSessionTable = pgTable("user_session", {
  id: serial("id").primaryKey(),

  customerId: integer("customer_id")
    .notNull()
    .references(() => customersTable.id),

  sessionId: text("session_id").notNull(),

  expiresAt: timestamp("expires_at").notNull(),

  createdAt: timestamp("created_at").defaultNow(),
});
