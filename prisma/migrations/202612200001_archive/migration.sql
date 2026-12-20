BEGIN;
-- CreateEnum
CREATE TYPE "Publication" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "AccessRole" AS ENUM ('READER', 'EDITOR', 'ADMIN');

-- CreateEnum
CREATE TYPE "Side" AS ENUM ('A', 'B');

-- CreateEnum
CREATE TYPE "MatchStatus" AS ENUM ('SCHEDULED', 'LIVE', 'FINISHED', 'CANCELLED');

-- CreateTable
CREATE TABLE "GameVersion" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "GameVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Player" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "nick" TEXT NOT NULL,
    "name" TEXT,
    "fullName" TEXT,
    "country" TEXT,
    "secondCountry" TEXT,
    "born" DATE,
    "status" TEXT,
    "bio" TEXT,
    "externalId" TEXT,
    "verifiedAt" DATE,
    "portraitId" TEXT,
    "role" TEXT,
    "period" TEXT,
    "focus" TEXT,
    "teamId" TEXT,
    "profileUrl" TEXT,
    "position" INTEGER,

    CONSTRAINT "Player_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Organization" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,
    "country" TEXT,
    "founded" DATE,
    "closed" DATE,
    "status" TEXT,
    "history" TEXT,
    "externalId" TEXT,
    "code" TEXT,
    "shortName" TEXT,
    "color" TEXT,
    "era" TEXT,
    "logo" TEXT,
    "position" INTEGER,

    CONSTRAINT "Organization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrganizationIdentity" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "start" DATE,
    "end" DATE,
    "orgId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "logoId" TEXT,
    "colors" TEXT[],
    "observed" DATE,

    CONSTRAINT "OrganizationIdentity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Roster" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "start" DATE,
    "end" DATE,
    "orgId" TEXT NOT NULL,
    "gameId" TEXT NOT NULL,
    "core" TEXT,
    "name" TEXT NOT NULL,
    "observed" DATE,

    CONSTRAINT "Roster_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RosterMember" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "start" DATE,
    "end" DATE,
    "playerId" TEXT NOT NULL,
    "rosterId" TEXT NOT NULL,
    "role" TEXT,
    "status" TEXT NOT NULL,
    "captain" BOOLEAN,
    "position" TEXT,

    CONSTRAINT "RosterMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TournamentSeries" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "TournamentSeries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TournamentEdition" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "start" DATE,
    "end" DATE,
    "name" TEXT NOT NULL,
    "seriesId" TEXT NOT NULL,
    "organizer" TEXT NOT NULL,
    "city" TEXT,
    "country" TEXT,
    "venue" TEXT,
    "gameId" TEXT NOT NULL,
    "prize" DECIMAL(16,2),
    "currency" TEXT,
    "format" TEXT,
    "teamCount" INTEGER,
    "tier" TEXT,
    "major" BOOLEAN NOT NULL DEFAULT false,
    "artId" TEXT,
    "color" TEXT,
    "milestone" TEXT,
    "summary" TEXT,
    "resultUrl" TEXT,
    "position" INTEGER,

    CONSTRAINT "TournamentEdition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TournamentParticipant" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "editionId" TEXT NOT NULL,
    "gameId" TEXT NOT NULL,
    "orgId" TEXT NOT NULL,
    "rosterId" TEXT,
    "place" INTEGER,
    "prize" DECIMAL(16,2),

    CONSTRAINT "TournamentParticipant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Registration" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "participantId" TEXT NOT NULL,
    "editionId" TEXT NOT NULL,
    "playerId" TEXT NOT NULL,
    "role" TEXT,
    "position" TEXT,

    CONSTRAINT "Registration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Match" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "editionId" TEXT NOT NULL,
    "gameId" TEXT NOT NULL,
    "stage" TEXT NOT NULL,
    "date" DATE,
    "aId" TEXT NOT NULL,
    "bId" TEXT NOT NULL,
    "bestOf" INTEGER NOT NULL,
    "scoreA" INTEGER,
    "scoreB" INTEGER,
    "winner" "Side",
    "status" "MatchStatus" NOT NULL,

    CONSTRAINT "Match_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GameMap" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "start" DATE,
    "end" DATE,
    "name" TEXT NOT NULL,
    "gameId" TEXT NOT NULL,
    "imageId" TEXT,
    "history" TEXT,

    CONSTRAINT "GameMap_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MatchMap" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "matchId" TEXT NOT NULL,
    "gameId" TEXT NOT NULL,
    "mapId" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "scoreA" INTEGER,
    "scoreB" INTEGER,
    "overtime" BOOLEAN,
    "winner" "Side",

    CONSTRAINT "MatchMap_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PlayerStat" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "registrationId" TEXT NOT NULL,
    "editionId" TEXT NOT NULL,
    "matchId" TEXT,
    "matchMapId" TEXT,
    "kills" INTEGER,
    "deaths" INTEGER,
    "assists" INTEGER,
    "adr" DOUBLE PRECISION,
    "kast" DOUBLE PRECISION,
    "rating" DOUBLE PRECISION,
    "ratingVersion" TEXT,
    "headshot" DOUBLE PRECISION,
    "openingKills" INTEGER,
    "openingDeaths" INTEGER,
    "sourceUrl" TEXT NOT NULL,

    CONSTRAINT "PlayerStat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Achievement" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "type" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "date" DATE,
    "playerId" TEXT,
    "orgId" TEXT,
    "editionId" TEXT,

    CONSTRAINT "Achievement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoricalEvent" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "start" DATE,
    "end" DATE,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "articleId" TEXT,
    "imageId" TEXT,
    "video" TEXT,
    "sourceUrl" TEXT NOT NULL,

    CONSTRAINT "HistoricalEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Article" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "content" TEXT,
    "category" TEXT NOT NULL,
    "author" TEXT,
    "status" "Publication" NOT NULL DEFAULT 'DRAFT',
    "publishedAt" TIMESTAMP(3),
    "imageId" TEXT,
    "when" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "event" TEXT NOT NULL,
    "videoId" TEXT,
    "position" INTEGER,

    CONSTRAINT "Article_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MediaAsset" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "type" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "alt" TEXT,
    "author" TEXT,
    "period" TEXT,
    "width" INTEGER,
    "height" INTEGER,
    "status" TEXT NOT NULL,
    "credit" JSONB,
    "position" INTEGER,

    CONSTRAINT "MediaAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Source" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "url" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "organization" TEXT,
    "type" TEXT NOT NULL,
    "consulted" DATE,
    "notes" TEXT,
    "status" TEXT NOT NULL,
    "position" INTEGER,

    CONSTRAINT "Source_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FeaturedContent" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "start" TIMESTAMP(3),
    "end" TIMESTAMP(3),
    "kind" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "title" TEXT,
    "description" TEXT,
    "payload" JSONB,
    "imageId" TEXT,
    "playerId" TEXT,
    "orgId" TEXT,
    "editionId" TEXT,
    "eventId" TEXT,
    "articleId" TEXT,

    CONSTRAINT "FeaturedContent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Profile" (
    "id" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "role" "AccessRole" NOT NULL DEFAULT 'READER',
    "enabled" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Profile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_GameVersionEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_GameVersionEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_PlayerEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_PlayerEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_OrganizationEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_OrganizationEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_OrganizationIdentityEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_OrganizationIdentityEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_RosterEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_RosterEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_RosterMemberEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_RosterMemberEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_RegistrationEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_RegistrationEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_MatchEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_MatchEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_GameMapEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_GameMapEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_MatchMapEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_MatchMapEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_AchievementEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_AchievementEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_HistoricalEventToPlayer" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_HistoricalEventToPlayer_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_HistoricalEventToOrganization" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_HistoricalEventToOrganization_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_HistoricalEventToTournamentEdition" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_HistoricalEventToTournamentEdition_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_HistoricalEventToMatch" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_HistoricalEventToMatch_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_HistoricalEventEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_HistoricalEventEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ArticleToPlayer" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ArticleToPlayer_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ArticleToOrganization" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ArticleToOrganization_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ArticleToTournamentEdition" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ArticleToTournamentEdition_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ArticleToMatch" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ArticleToMatch_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_ArticleEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ArticleEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_MediaAssetEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_MediaAssetEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_TournamentSeriesEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_TournamentSeriesEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_TournamentEditionEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_TournamentEditionEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_TournamentParticipantEvidence" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_TournamentParticipantEvidence_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "GameVersion_name_key" ON "GameVersion"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Player_externalId_key" ON "Player"("externalId");

-- CreateIndex
CREATE UNIQUE INDEX "Player_position_key" ON "Player"("position");

-- CreateIndex
CREATE INDEX "Player_country_idx" ON "Player"("country");

-- CreateIndex
CREATE UNIQUE INDEX "Organization_name_key" ON "Organization"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Organization_externalId_key" ON "Organization"("externalId");

-- CreateIndex
CREATE UNIQUE INDEX "Organization_position_key" ON "Organization"("position");

-- CreateIndex
CREATE UNIQUE INDEX "OrganizationIdentity_orgId_start_key" ON "OrganizationIdentity"("orgId", "start");

-- CreateIndex
CREATE UNIQUE INDEX "OrganizationIdentity_id_orgId_key" ON "OrganizationIdentity"("id", "orgId");

-- CreateIndex
CREATE INDEX "Roster_orgId_start_idx" ON "Roster"("orgId", "start");

-- CreateIndex
CREATE INDEX "Roster_core_idx" ON "Roster"("core");

-- CreateIndex
CREATE UNIQUE INDEX "Roster_id_orgId_gameId_key" ON "Roster"("id", "orgId", "gameId");

-- CreateIndex
CREATE INDEX "RosterMember_playerId_start_idx" ON "RosterMember"("playerId", "start");

-- CreateIndex
CREATE UNIQUE INDEX "RosterMember_rosterId_playerId_key" ON "RosterMember"("rosterId", "playerId");

-- CreateIndex
CREATE UNIQUE INDEX "TournamentSeries_name_key" ON "TournamentSeries"("name");

-- CreateIndex
CREATE UNIQUE INDEX "TournamentEdition_name_key" ON "TournamentEdition"("name");

-- CreateIndex
CREATE UNIQUE INDEX "TournamentEdition_position_key" ON "TournamentEdition"("position");

-- CreateIndex
CREATE INDEX "TournamentEdition_major_start_idx" ON "TournamentEdition"("major", "start");

-- CreateIndex
CREATE INDEX "TournamentEdition_seriesId_idx" ON "TournamentEdition"("seriesId");

-- CreateIndex
CREATE UNIQUE INDEX "TournamentEdition_id_gameId_key" ON "TournamentEdition"("id", "gameId");

-- CreateIndex
CREATE INDEX "TournamentParticipant_orgId_place_idx" ON "TournamentParticipant"("orgId", "place");

-- CreateIndex
CREATE UNIQUE INDEX "TournamentParticipant_editionId_orgId_key" ON "TournamentParticipant"("editionId", "orgId");

-- CreateIndex
CREATE UNIQUE INDEX "TournamentParticipant_id_editionId_key" ON "TournamentParticipant"("id", "editionId");

-- CreateIndex
CREATE INDEX "Registration_playerId_idx" ON "Registration"("playerId");

-- CreateIndex
CREATE UNIQUE INDEX "Registration_participantId_playerId_key" ON "Registration"("participantId", "playerId");

-- CreateIndex
CREATE UNIQUE INDEX "Registration_id_editionId_key" ON "Registration"("id", "editionId");

-- CreateIndex
CREATE INDEX "Match_editionId_date_idx" ON "Match"("editionId", "date");

-- CreateIndex
CREATE UNIQUE INDEX "Match_id_gameId_key" ON "Match"("id", "gameId");

-- CreateIndex
CREATE UNIQUE INDEX "Match_id_editionId_key" ON "Match"("id", "editionId");

-- CreateIndex
CREATE UNIQUE INDEX "GameMap_id_gameId_key" ON "GameMap"("id", "gameId");

-- CreateIndex
CREATE UNIQUE INDEX "GameMap_name_gameId_start_key" ON "GameMap"("name", "gameId", "start");

-- CreateIndex
CREATE UNIQUE INDEX "MatchMap_matchId_order_key" ON "MatchMap"("matchId", "order");

-- CreateIndex
CREATE UNIQUE INDEX "MatchMap_id_matchId_key" ON "MatchMap"("id", "matchId");

-- CreateIndex
CREATE INDEX "PlayerStat_editionId_matchId_idx" ON "PlayerStat"("editionId", "matchId");

-- CreateIndex
CREATE INDEX "Achievement_playerId_type_idx" ON "Achievement"("playerId", "type");

-- CreateIndex
CREATE UNIQUE INDEX "Article_position_key" ON "Article"("position");

-- CreateIndex
CREATE INDEX "Article_status_publishedAt_idx" ON "Article"("status", "publishedAt");

-- CreateIndex
CREATE UNIQUE INDEX "MediaAsset_path_key" ON "MediaAsset"("path");

-- CreateIndex
CREATE UNIQUE INDEX "MediaAsset_position_key" ON "MediaAsset"("position");

-- CreateIndex
CREATE UNIQUE INDEX "Source_url_key" ON "Source"("url");

-- CreateIndex
CREATE UNIQUE INDEX "Source_position_key" ON "Source"("position");

-- CreateIndex
CREATE UNIQUE INDEX "FeaturedContent_kind_position_key" ON "FeaturedContent"("kind", "position");

-- CreateIndex
CREATE INDEX "_GameVersionEvidence_B_index" ON "_GameVersionEvidence"("B");

-- CreateIndex
CREATE INDEX "_PlayerEvidence_B_index" ON "_PlayerEvidence"("B");

-- CreateIndex
CREATE INDEX "_OrganizationEvidence_B_index" ON "_OrganizationEvidence"("B");

-- CreateIndex
CREATE INDEX "_OrganizationIdentityEvidence_B_index" ON "_OrganizationIdentityEvidence"("B");

-- CreateIndex
CREATE INDEX "_RosterEvidence_B_index" ON "_RosterEvidence"("B");

-- CreateIndex
CREATE INDEX "_RosterMemberEvidence_B_index" ON "_RosterMemberEvidence"("B");

-- CreateIndex
CREATE INDEX "_RegistrationEvidence_B_index" ON "_RegistrationEvidence"("B");

-- CreateIndex
CREATE INDEX "_MatchEvidence_B_index" ON "_MatchEvidence"("B");

-- CreateIndex
CREATE INDEX "_GameMapEvidence_B_index" ON "_GameMapEvidence"("B");

-- CreateIndex
CREATE INDEX "_MatchMapEvidence_B_index" ON "_MatchMapEvidence"("B");

-- CreateIndex
CREATE INDEX "_AchievementEvidence_B_index" ON "_AchievementEvidence"("B");

-- CreateIndex
CREATE INDEX "_HistoricalEventToPlayer_B_index" ON "_HistoricalEventToPlayer"("B");

-- CreateIndex
CREATE INDEX "_HistoricalEventToOrganization_B_index" ON "_HistoricalEventToOrganization"("B");

-- CreateIndex
CREATE INDEX "_HistoricalEventToTournamentEdition_B_index" ON "_HistoricalEventToTournamentEdition"("B");

-- CreateIndex
CREATE INDEX "_HistoricalEventToMatch_B_index" ON "_HistoricalEventToMatch"("B");

-- CreateIndex
CREATE INDEX "_HistoricalEventEvidence_B_index" ON "_HistoricalEventEvidence"("B");

-- CreateIndex
CREATE INDEX "_ArticleToPlayer_B_index" ON "_ArticleToPlayer"("B");

-- CreateIndex
CREATE INDEX "_ArticleToOrganization_B_index" ON "_ArticleToOrganization"("B");

-- CreateIndex
CREATE INDEX "_ArticleToTournamentEdition_B_index" ON "_ArticleToTournamentEdition"("B");

-- CreateIndex
CREATE INDEX "_ArticleToMatch_B_index" ON "_ArticleToMatch"("B");

-- CreateIndex
CREATE INDEX "_ArticleEvidence_B_index" ON "_ArticleEvidence"("B");

-- CreateIndex
CREATE INDEX "_MediaAssetEvidence_B_index" ON "_MediaAssetEvidence"("B");

-- CreateIndex
CREATE INDEX "_TournamentSeriesEvidence_B_index" ON "_TournamentSeriesEvidence"("B");

-- CreateIndex
CREATE INDEX "_TournamentEditionEvidence_B_index" ON "_TournamentEditionEvidence"("B");

-- CreateIndex
CREATE INDEX "_TournamentParticipantEvidence_B_index" ON "_TournamentParticipantEvidence"("B");

-- AddForeignKey
ALTER TABLE "Player" ADD CONSTRAINT "Player_portraitId_fkey" FOREIGN KEY ("portraitId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Player" ADD CONSTRAINT "Player_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Player" ADD CONSTRAINT "Player_profileUrl_fkey" FOREIGN KEY ("profileUrl") REFERENCES "Source"("url") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrganizationIdentity" ADD CONSTRAINT "OrganizationIdentity_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrganizationIdentity" ADD CONSTRAINT "OrganizationIdentity_logoId_fkey" FOREIGN KEY ("logoId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Roster" ADD CONSTRAINT "Roster_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Roster" ADD CONSTRAINT "Roster_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "GameVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RosterMember" ADD CONSTRAINT "RosterMember_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RosterMember" ADD CONSTRAINT "RosterMember_rosterId_fkey" FOREIGN KEY ("rosterId") REFERENCES "Roster"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentEdition" ADD CONSTRAINT "TournamentEdition_seriesId_fkey" FOREIGN KEY ("seriesId") REFERENCES "TournamentSeries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentEdition" ADD CONSTRAINT "TournamentEdition_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "GameVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentEdition" ADD CONSTRAINT "TournamentEdition_artId_fkey" FOREIGN KEY ("artId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentEdition" ADD CONSTRAINT "TournamentEdition_resultUrl_fkey" FOREIGN KEY ("resultUrl") REFERENCES "Source"("url") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentParticipant" ADD CONSTRAINT "TournamentParticipant_editionId_gameId_fkey" FOREIGN KEY ("editionId", "gameId") REFERENCES "TournamentEdition"("id", "gameId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentParticipant" ADD CONSTRAINT "TournamentParticipant_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentParticipant" ADD CONSTRAINT "TournamentParticipant_rosterId_orgId_gameId_fkey" FOREIGN KEY ("rosterId", "orgId", "gameId") REFERENCES "Roster"("id", "orgId", "gameId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_participantId_editionId_fkey" FOREIGN KEY ("participantId", "editionId") REFERENCES "TournamentParticipant"("id", "editionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Registration" ADD CONSTRAINT "Registration_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_editionId_gameId_fkey" FOREIGN KEY ("editionId", "gameId") REFERENCES "TournamentEdition"("id", "gameId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_aId_editionId_fkey" FOREIGN KEY ("aId", "editionId") REFERENCES "TournamentParticipant"("id", "editionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Match" ADD CONSTRAINT "Match_bId_editionId_fkey" FOREIGN KEY ("bId", "editionId") REFERENCES "TournamentParticipant"("id", "editionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GameMap" ADD CONSTRAINT "GameMap_gameId_fkey" FOREIGN KEY ("gameId") REFERENCES "GameVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GameMap" ADD CONSTRAINT "GameMap_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatchMap" ADD CONSTRAINT "MatchMap_matchId_gameId_fkey" FOREIGN KEY ("matchId", "gameId") REFERENCES "Match"("id", "gameId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MatchMap" ADD CONSTRAINT "MatchMap_mapId_gameId_fkey" FOREIGN KEY ("mapId", "gameId") REFERENCES "GameMap"("id", "gameId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlayerStat" ADD CONSTRAINT "PlayerStat_registrationId_editionId_fkey" FOREIGN KEY ("registrationId", "editionId") REFERENCES "Registration"("id", "editionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlayerStat" ADD CONSTRAINT "PlayerStat_matchId_editionId_fkey" FOREIGN KEY ("matchId", "editionId") REFERENCES "Match"("id", "editionId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlayerStat" ADD CONSTRAINT "PlayerStat_matchMapId_matchId_fkey" FOREIGN KEY ("matchMapId", "matchId") REFERENCES "MatchMap"("id", "matchId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlayerStat" ADD CONSTRAINT "PlayerStat_sourceUrl_fkey" FOREIGN KEY ("sourceUrl") REFERENCES "Source"("url") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Achievement" ADD CONSTRAINT "Achievement_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Achievement" ADD CONSTRAINT "Achievement_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Achievement" ADD CONSTRAINT "Achievement_editionId_fkey" FOREIGN KEY ("editionId") REFERENCES "TournamentEdition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoricalEvent" ADD CONSTRAINT "HistoricalEvent_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoricalEvent" ADD CONSTRAINT "HistoricalEvent_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoricalEvent" ADD CONSTRAINT "HistoricalEvent_sourceUrl_fkey" FOREIGN KEY ("sourceUrl") REFERENCES "Source"("url") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Article" ADD CONSTRAINT "Article_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeaturedContent" ADD CONSTRAINT "FeaturedContent_imageId_fkey" FOREIGN KEY ("imageId") REFERENCES "MediaAsset"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeaturedContent" ADD CONSTRAINT "FeaturedContent_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeaturedContent" ADD CONSTRAINT "FeaturedContent_orgId_fkey" FOREIGN KEY ("orgId") REFERENCES "Organization"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeaturedContent" ADD CONSTRAINT "FeaturedContent_editionId_fkey" FOREIGN KEY ("editionId") REFERENCES "TournamentEdition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeaturedContent" ADD CONSTRAINT "FeaturedContent_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "HistoricalEvent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FeaturedContent" ADD CONSTRAINT "FeaturedContent_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_GameVersionEvidence" ADD CONSTRAINT "_GameVersionEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "GameVersion"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_GameVersionEvidence" ADD CONSTRAINT "_GameVersionEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PlayerEvidence" ADD CONSTRAINT "_PlayerEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_PlayerEvidence" ADD CONSTRAINT "_PlayerEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrganizationEvidence" ADD CONSTRAINT "_OrganizationEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrganizationEvidence" ADD CONSTRAINT "_OrganizationEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrganizationIdentityEvidence" ADD CONSTRAINT "_OrganizationIdentityEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "OrganizationIdentity"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrganizationIdentityEvidence" ADD CONSTRAINT "_OrganizationIdentityEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RosterEvidence" ADD CONSTRAINT "_RosterEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Roster"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RosterEvidence" ADD CONSTRAINT "_RosterEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RosterMemberEvidence" ADD CONSTRAINT "_RosterMemberEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "RosterMember"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RosterMemberEvidence" ADD CONSTRAINT "_RosterMemberEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegistrationEvidence" ADD CONSTRAINT "_RegistrationEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_RegistrationEvidence" ADD CONSTRAINT "_RegistrationEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MatchEvidence" ADD CONSTRAINT "_MatchEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MatchEvidence" ADD CONSTRAINT "_MatchEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_GameMapEvidence" ADD CONSTRAINT "_GameMapEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "GameMap"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_GameMapEvidence" ADD CONSTRAINT "_GameMapEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MatchMapEvidence" ADD CONSTRAINT "_MatchMapEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "MatchMap"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MatchMapEvidence" ADD CONSTRAINT "_MatchMapEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AchievementEvidence" ADD CONSTRAINT "_AchievementEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Achievement"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AchievementEvidence" ADD CONSTRAINT "_AchievementEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToPlayer" ADD CONSTRAINT "_HistoricalEventToPlayer_A_fkey" FOREIGN KEY ("A") REFERENCES "HistoricalEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToPlayer" ADD CONSTRAINT "_HistoricalEventToPlayer_B_fkey" FOREIGN KEY ("B") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToOrganization" ADD CONSTRAINT "_HistoricalEventToOrganization_A_fkey" FOREIGN KEY ("A") REFERENCES "HistoricalEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToOrganization" ADD CONSTRAINT "_HistoricalEventToOrganization_B_fkey" FOREIGN KEY ("B") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToTournamentEdition" ADD CONSTRAINT "_HistoricalEventToTournamentEdition_A_fkey" FOREIGN KEY ("A") REFERENCES "HistoricalEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToTournamentEdition" ADD CONSTRAINT "_HistoricalEventToTournamentEdition_B_fkey" FOREIGN KEY ("B") REFERENCES "TournamentEdition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToMatch" ADD CONSTRAINT "_HistoricalEventToMatch_A_fkey" FOREIGN KEY ("A") REFERENCES "HistoricalEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventToMatch" ADD CONSTRAINT "_HistoricalEventToMatch_B_fkey" FOREIGN KEY ("B") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventEvidence" ADD CONSTRAINT "_HistoricalEventEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "HistoricalEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HistoricalEventEvidence" ADD CONSTRAINT "_HistoricalEventEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToPlayer" ADD CONSTRAINT "_ArticleToPlayer_A_fkey" FOREIGN KEY ("A") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToPlayer" ADD CONSTRAINT "_ArticleToPlayer_B_fkey" FOREIGN KEY ("B") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToOrganization" ADD CONSTRAINT "_ArticleToOrganization_A_fkey" FOREIGN KEY ("A") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToOrganization" ADD CONSTRAINT "_ArticleToOrganization_B_fkey" FOREIGN KEY ("B") REFERENCES "Organization"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToTournamentEdition" ADD CONSTRAINT "_ArticleToTournamentEdition_A_fkey" FOREIGN KEY ("A") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToTournamentEdition" ADD CONSTRAINT "_ArticleToTournamentEdition_B_fkey" FOREIGN KEY ("B") REFERENCES "TournamentEdition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToMatch" ADD CONSTRAINT "_ArticleToMatch_A_fkey" FOREIGN KEY ("A") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleToMatch" ADD CONSTRAINT "_ArticleToMatch_B_fkey" FOREIGN KEY ("B") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleEvidence" ADD CONSTRAINT "_ArticleEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Article"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArticleEvidence" ADD CONSTRAINT "_ArticleEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MediaAssetEvidence" ADD CONSTRAINT "_MediaAssetEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "MediaAsset"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MediaAssetEvidence" ADD CONSTRAINT "_MediaAssetEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TournamentSeriesEvidence" ADD CONSTRAINT "_TournamentSeriesEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TournamentSeriesEvidence" ADD CONSTRAINT "_TournamentSeriesEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "TournamentSeries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TournamentEditionEvidence" ADD CONSTRAINT "_TournamentEditionEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TournamentEditionEvidence" ADD CONSTRAINT "_TournamentEditionEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "TournamentEdition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TournamentParticipantEvidence" ADD CONSTRAINT "_TournamentParticipantEvidence_A_fkey" FOREIGN KEY ("A") REFERENCES "Source"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TournamentParticipantEvidence" ADD CONSTRAINT "_TournamentParticipantEvidence_B_fkey" FOREIGN KEY ("B") REFERENCES "TournamentParticipant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Domain constraints beyond Prisma's data model.
ALTER TABLE "Organization" ADD CONSTRAINT "Organization_valid" CHECK ("closed" >= "founded");
ALTER TABLE "TournamentEdition" ADD CONSTRAINT "TournamentEdition_valid" CHECK ("prize" >= 0 AND "teamCount" >= 2 AND ("prize" IS NULL OR "currency" ~ '^[A-Z]{3}$'));
ALTER TABLE "TournamentParticipant" ADD CONSTRAINT "TournamentParticipant_valid" CHECK (place > 0 AND prize >= 0);
ALTER TABLE "Match" ADD CONSTRAINT "Match_valid" CHECK ("bestOf" IN (1,3,5) AND "aId" <> "bId" AND
 (("scoreA" IS NULL AND "scoreB" IS NULL AND status <> 'FINISHED' AND winner IS NULL) OR
 ("scoreA" IS NOT NULL AND "scoreB" IS NOT NULL AND LEAST("scoreA","scoreB") >= 0 AND
 ((status = 'FINISHED' AND winner IS NOT NULL AND GREATEST("scoreA","scoreB") = "bestOf"/2+1 AND
 ((winner='A' AND "scoreA">"scoreB") OR (winner='B' AND "scoreB">"scoreA"))) OR
 (status <> 'FINISHED' AND winner IS NULL AND GREATEST("scoreA","scoreB") <= "bestOf"/2)))));
ALTER TABLE "MatchMap" ADD CONSTRAINT "MatchMap_valid" CHECK ("order" > 0 AND (("scoreA" IS NULL AND "scoreB" IS NULL AND winner IS NULL) OR
 ("scoreA" IS NOT NULL AND "scoreB" IS NOT NULL AND LEAST("scoreA","scoreB") >= 0 AND
 ((winner IS NULL AND "scoreA"="scoreB") OR (winner IS NOT NULL AND ((winner='A' AND "scoreA">"scoreB") OR (winner='B' AND "scoreB">"scoreA")))))));
ALTER TABLE "PlayerStat" ADD CONSTRAINT "PlayerStat_valid" CHECK (kills >= 0 AND deaths >= 0 AND assists >= 0 AND adr >= 0 AND adr < 'Infinity' AND kast BETWEEN 0 AND 100 AND headshot BETWEEN 0 AND 100 AND rating >= 0 AND rating < 'Infinity' AND
 (rating IS NULL OR nullif(trim("ratingVersion"),'') IS NOT NULL) AND
 "openingKills" >= 0 AND "openingDeaths" >= 0 AND "openingKills" <= kills AND "openingDeaths" <= deaths AND ("matchMapId" IS NULL OR "matchId" IS NOT NULL));
ALTER TABLE "MediaAsset" ADD CONSTRAINT "MediaAsset_valid" CHECK (width > 0 AND height > 0);
ALTER TABLE "FeaturedContent" ADD CONSTRAINT "FeaturedContent_valid" CHECK (position >= 0 AND num_nonnulls("playerId","orgId","articleId","editionId","eventId") <= 1);
ALTER TABLE "Achievement" ADD CONSTRAINT "Achievement_valid" CHECK (num_nonnulls("playerId","orgId") >= 1);
ALTER TABLE "OrganizationIdentity" ADD CHECK ("end" >= "start");
ALTER TABLE "Roster" ADD CHECK ("end" >= "start");
ALTER TABLE "RosterMember" ADD CHECK ("end" >= "start");
ALTER TABLE "TournamentEdition" ADD CHECK ("end" >= "start");
ALTER TABLE "GameMap" ADD CHECK ("end" >= "start");
ALTER TABLE "HistoricalEvent" ADD CHECK ("end" >= "start");
ALTER TABLE "FeaturedContent" ADD CHECK ("end" >= "start");
ALTER TABLE "Organization" ADD CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "Player" ADD CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "HistoricalEvent" ADD CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "Article" ADD CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "TournamentEdition" ADD CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "GameVersion" ADD CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "TournamentSeries" ADD CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
CREATE UNIQUE INDEX single_champion ON "TournamentParticipant" ("editionId") WHERE place=1;
CREATE UNIQUE INDEX current_team ON "RosterMember" ("playerId") WHERE status='CURRENT';
CREATE UNIQUE INDEX edition_name ON "TournamentEdition" (lower(trim(name)));
CREATE UNIQUE INDEX player_identity ON "Player" (lower(trim(nick)),lower(trim(name))) WHERE name IS NOT NULL;
CREATE UNIQUE INDEX stat_scope ON "PlayerStat" ("registrationId","matchId","matchMapId","sourceUrl","ratingVersion") NULLS NOT DISTINCT;

-- Reject stats for an unrelated side in the same tournament.
CREATE FUNCTION check_stat_side() RETURNS trigger LANGUAGE plpgsql SET search_path FROM CURRENT AS $$
BEGIN
 IF NEW."matchId" IS NOT NULL AND NOT EXISTS (
 SELECT FROM "Match" m JOIN "Registration" r ON r."participantId" IN (m."aId",m."bId")
 WHERE m.id=NEW."matchId" AND r.id=NEW."registrationId"
 ) THEN RAISE EXCEPTION 'Registration is not a side in this match'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER stat_side BEFORE INSERT OR UPDATE ON "PlayerStat" FOR EACH ROW EXECUTE FUNCTION check_stat_side();

-- No public API policy, including for Prisma's implicit join tables.
ALTER TABLE "GameVersion" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Player" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Organization" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "OrganizationIdentity" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Roster" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "RosterMember" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "TournamentSeries" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "TournamentEdition" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "TournamentParticipant" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Registration" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Match" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "GameMap" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "MatchMap" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PlayerStat" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Achievement" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "HistoricalEvent" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Article" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "MediaAsset" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Source" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "FeaturedContent" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Profile" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_GameVersionEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_PlayerEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_OrganizationEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_OrganizationIdentityEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_RosterEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_RosterMemberEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_RegistrationEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_MatchEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_GameMapEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_MatchMapEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_AchievementEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_HistoricalEventToPlayer" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_HistoricalEventToOrganization" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_HistoricalEventToTournamentEdition" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_HistoricalEventToMatch" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_HistoricalEventEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_ArticleToPlayer" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_ArticleToOrganization" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_ArticleToTournamentEdition" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_ArticleToMatch" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_ArticleEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_MediaAssetEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_TournamentSeriesEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_TournamentEditionEvidence" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "_TournamentParticipantEvidence" ENABLE ROW LEVEL SECURITY;

COMMIT;
