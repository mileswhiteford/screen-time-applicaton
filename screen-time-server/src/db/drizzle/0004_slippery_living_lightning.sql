ALTER TABLE "users" RENAME COLUMN "first_name" TO "name";--> statement-breakpoint
ALTER TABLE "users" RENAME COLUMN "last_name" TO "username";--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_username_unique" UNIQUE("username");