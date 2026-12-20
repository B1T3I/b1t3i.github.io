BEGIN;
ALTER TABLE "TournamentEdition" ADD COLUMN "eventLogo" TEXT;
ALTER TABLE "TournamentParticipant"
  ADD COLUMN "badge" TEXT,
  ADD COLUMN "representation" TEXT CHECK ("representation" ~ '^[A-Z]{2}$');
COMMIT;
