import { integer } from 'drizzle-orm/pg-core';
import { date } from 'drizzle-orm/pg-core';
import { pgTable, uuid, varchar, timestamp, boolean, text } from 'drizzle-orm/pg-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  username: varchar('username', { length: 50 }).notNull().unique(), 
  password: text('password').notNull(),
  isActive: boolean('is_active').default(true),
  dailyMinutes: integer('daily_minutes'),
  totalMinutes: integer('total_minutes').default(0).notNull(),
  avgMinutes: integer('avg_minutes').default(0).notNull(),
  daysSubmitted: integer('days_submitted').default(0).notNull(),
  lastSubmissionDate: date('last_submission_date'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users, {
  email: z.string().email(),
  name: z.string().min(1).max(100),
  username: z.string().min(1).max(100),
  password: z.string().min(6),
});

export const selectUserSchema = createSelectSchema(users);

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;