BEGIN;
-- Keep dependent statistics valid when editing the parent records.
CREATE FUNCTION lock_stat_context() RETURNS trigger LANGUAGE plpgsql SET search_path FROM CURRENT AS $$
BEGIN
 IF TG_TABLE_NAME = 'Match' THEN
   IF EXISTS (SELECT FROM "PlayerStat" WHERE "matchId"=OLD.id)
     THEN RAISE EXCEPTION 'Match sides have recorded stats'; END IF;
 ELSE
   IF EXISTS (SELECT FROM "PlayerStat" WHERE "registrationId"=OLD.id)
     THEN RAISE EXCEPTION 'Registration has recorded stats'; END IF;
 END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER protect_sides BEFORE UPDATE OF "aId","bId" ON "Match"
 FOR EACH ROW WHEN (NEW."aId"<>OLD."aId" OR NEW."bId"<>OLD."bId") EXECUTE FUNCTION lock_stat_context();
CREATE TRIGGER protect_registration BEFORE UPDATE OF "playerId","participantId" ON "Registration"
 FOR EACH ROW WHEN (NEW."playerId"<>OLD."playerId" OR NEW."participantId"<>OLD."participantId") EXECUTE FUNCTION lock_stat_context();
ALTER TABLE "TournamentEdition" ADD CHECK ("currency" IS NULL OR "currency" ~ '^[A-Z]{3}$'),
 ADD CHECK ("prize" IS NULL OR "currency" IS NOT NULL);
ALTER TABLE "RosterMember" ADD CHECK ("position" IN ('STARTER','SUBSTITUTE','COACH','BENCH')),
 ADD CHECK (status <> 'CURRENT' OR "end" IS NULL);
ALTER TABLE "Registration" ADD CHECK ("position" IN ('STARTER','SUBSTITUTE','COACH','BENCH'));
ALTER TABLE "FeaturedContent" ADD CHECK (
 CASE kind
 WHEN 'player' THEN "playerId" IS NOT NULL
 WHEN 'team' THEN "orgId" IS NOT NULL
 WHEN 'article' THEN "articleId" IS NOT NULL
 WHEN 'major' THEN "editionId" IS NOT NULL
 ELSE payload IS NOT NULL OR "eventId" IS NOT NULL END);
CREATE INDEX roster_observation ON "Roster" ("orgId",observed);
CREATE INDEX identity_observation ON "OrganizationIdentity" ("orgId",observed);
CREATE INDEX nick_lookup ON "Player" (lower(nick));
COMMIT;
