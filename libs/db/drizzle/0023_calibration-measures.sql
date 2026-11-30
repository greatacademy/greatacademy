-- A calibration stores what it measured and the bar it was held to: an agreement with a gold set, a share or 1 less an
-- error rate, no longer a kappa with reference raters. Speech calibrations already stored them so.
ALTER TABLE "calibration" RENAME COLUMN "kappa" TO "measured";--> statement-breakpoint
ALTER TABLE "calibration" RENAME COLUMN "human_kappa" TO "bar";--> statement-breakpoint
CREATE TABLE "route_tally" (
	"day" text NOT NULL,
	"criterion" text NOT NULL,
	"provider_id" uuid NOT NULL,
	"model" text NOT NULL,
	"prompt_version" text NOT NULL,
	"judged" integer DEFAULT 0 NOT NULL,
	"met" integer DEFAULT 0 NOT NULL,
	"crossed" integer DEFAULT 0 NOT NULL,
	"split" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "route_tally_day_criterion_provider_id_model_prompt_version_pk" PRIMARY KEY("day","criterion","provider_id","model","prompt_version")
);
--> statement-breakpoint
ALTER TABLE "route_tally" ADD CONSTRAINT "route_tally_provider_id_ai_provider_id_fk" FOREIGN KEY ("provider_id") REFERENCES "public"."ai_provider"("id") ON DELETE cascade ON UPDATE no action;
