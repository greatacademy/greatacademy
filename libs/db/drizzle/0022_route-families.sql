-- A judgment route now serves a judge and a conversation route a tutor: the family of its prompt version, such as
-- writing for writing-1. Routes that named one criterion or conversation become one route of their family, the live
-- and newest kept; the calibrations, still per criterion or conversation, carry over.
INSERT INTO "ai_route" ("use", "target", "position", "provider_id", "model", "prompt_version", "voice", "live", "updated_at")
SELECT DISTINCT ON ("use", regexp_replace("prompt_version", '-[0-9]+$', ''), "position")
  "use", regexp_replace("prompt_version", '-[0-9]+$', ''), "position", "provider_id", "model", "prompt_version", "voice", "live", "updated_at"
FROM "ai_route"
WHERE "use" IN ('judgment', 'conversation') AND "target" <> regexp_replace("prompt_version", '-[0-9]+$', '')
ORDER BY "use", regexp_replace("prompt_version", '-[0-9]+$', ''), "position", "live" DESC, "updated_at" DESC
ON CONFLICT DO NOTHING;--> statement-breakpoint
DELETE FROM "ai_route" WHERE "use" IN ('judgment', 'conversation') AND "target" <> regexp_replace("prompt_version", '-[0-9]+$', '');
