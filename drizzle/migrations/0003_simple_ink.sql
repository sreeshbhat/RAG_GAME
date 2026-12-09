ALTER TABLE "students" ALTER COLUMN "roll_number" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN IF NOT EXISTS "phone_number" varchar(32) DEFAULT '' NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "students_email_unique" ON "students" USING btree ("email") WHERE "email" <> '';--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "students_phone_number_unique" ON "students" USING btree ("phone_number") WHERE "phone_number" <> '';
