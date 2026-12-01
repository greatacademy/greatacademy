CREATE TABLE "draft" (
	"learner_id" uuid NOT NULL,
	"course_id" text NOT NULL,
	"topic_id" text NOT NULL,
	"text" text NOT NULL,
	"updated_at" timestamp with time zone NOT NULL,
	CONSTRAINT "draft_learner_id_course_id_topic_id_pk" PRIMARY KEY("learner_id","course_id","topic_id")
);
--> statement-breakpoint
ALTER TABLE "draft" ADD CONSTRAINT "draft_learner_id_learner_id_fk" FOREIGN KEY ("learner_id") REFERENCES "public"."learner"("id") ON DELETE cascade ON UPDATE no action;