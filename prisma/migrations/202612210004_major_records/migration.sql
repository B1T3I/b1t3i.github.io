BEGIN;
ALTER TABLE "TournamentEdition" ADD COLUMN "feature" JSONB;
ALTER TABLE "TournamentParticipant"
  ADD COLUMN "eventName" TEXT,
  ADD COLUMN "finish" TEXT,
  ADD COLUMN "coach" TEXT,
  ADD COLUMN "eventSource" TEXT REFERENCES "Source" ("url"),
  DROP CONSTRAINT "TournamentParticipant_representation_check",
  ADD CONSTRAINT "TournamentParticipant_representation_check" CHECK (
    "representation" ~ '^[A-Z]{2}$' OR "representation" IN ('NAM','SAM','WORLD')
  );
ALTER TABLE "Registration" ADD COLUMN "displayNick" TEXT, ADD COLUMN "nationality" TEXT, ADD COLUMN "registeredName" TEXT;
ALTER TABLE "Match" ADD COLUMN "roundLabel" TEXT, ADD COLUMN "report" TEXT REFERENCES "Source" ("url"), ADD COLUMN "note" TEXT;
ALTER TABLE "PlayerStat" ADD COLUMN "headshots" INTEGER CHECK ("headshots" BETWEEN 0 AND "kills");
COMMIT;
