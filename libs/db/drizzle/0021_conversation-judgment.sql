ALTER TABLE "conversation_session" ADD COLUMN "judgment" text;--> statement-breakpoint
ALTER TABLE "conversation_session" ADD COLUMN "score" double precision;--> statement-breakpoint
ALTER TABLE "conversation_session" ADD COLUMN "met" jsonb;--> statement-breakpoint
ALTER TABLE "conversation_session" ADD COLUMN "verdict" jsonb;