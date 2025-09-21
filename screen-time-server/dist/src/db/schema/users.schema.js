"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectUserSchema = exports.insertUserSchema = exports.users = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
const pg_core_2 = require("drizzle-orm/pg-core");
const pg_core_3 = require("drizzle-orm/pg-core");
const drizzle_zod_1 = require("drizzle-zod");
const zod_1 = require("zod");
exports.users = (0, pg_core_3.pgTable)('users', {
    id: (0, pg_core_3.uuid)('id').primaryKey().defaultRandom(),
    email: (0, pg_core_3.varchar)('email', { length: 255 }).notNull().unique(),
    firstName: (0, pg_core_3.varchar)('first_name', { length: 100 }).notNull(),
    lastName: (0, pg_core_3.varchar)('last_name', { length: 100 }).notNull(),
    password: (0, pg_core_3.text)('password').notNull(),
    isActive: (0, pg_core_3.boolean)('is_active').default(true),
    dailyMinutes: (0, pg_core_1.integer)('daily_minutes'),
    totalMinutes: (0, pg_core_1.integer)('total_minutes').default(0).notNull(),
    avgMinutes: (0, pg_core_1.integer)('avg_minutes').default(0).notNull(),
    daysSubmitted: (0, pg_core_1.integer)('days_submitted').default(0).notNull(),
    lastSubmissionDate: (0, pg_core_2.date)('last_submission_date'),
    createdAt: (0, pg_core_3.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_3.timestamp)('updated_at').defaultNow(),
});
exports.insertUserSchema = (0, drizzle_zod_1.createInsertSchema)(exports.users, {
    email: zod_1.z.string().email(),
    firstName: zod_1.z.string().min(1).max(100),
    lastName: zod_1.z.string().min(1).max(100),
    password: zod_1.z.string().min(6),
});
exports.selectUserSchema = (0, drizzle_zod_1.createSelectSchema)(exports.users);
//# sourceMappingURL=users.schema.js.map