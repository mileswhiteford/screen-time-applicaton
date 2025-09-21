DROP TABLE "screen-minutes" CASCADE;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "daily_minutes" integer;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "total_minutes" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "avg_minutes" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "days_submitted" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "last_submission_date" date;