-- CreateEnum
CREATE TYPE "LearningRoute" AS ENUM ('YANGYANG', 'TONGTONG');

-- CreateEnum
CREATE TYPE "ChildGender" AS ENUM ('BOY', 'GIRL');

-- CreateEnum
CREATE TYPE "VocabularyType" AS ENUM ('word', 'phrase', 'sentence');

-- CreateTable
CREATE TABLE "ParentUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ParentUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ChildProfile" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "gender" "ChildGender" NOT NULL,
    "route" "LearningRoute" NOT NULL,
    "avatarPath" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ChildProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Theme" (
    "id" TEXT NOT NULL,
    "route" "LearningRoute" NOT NULL,
    "titleZh" TEXT NOT NULL,
    "titleEn" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "Theme_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Level" (
    "id" TEXT NOT NULL,
    "themeId" TEXT NOT NULL,
    "route" "LearningRoute" NOT NULL,
    "title" TEXT NOT NULL,
    "orderInTheme" INTEGER NOT NULL,

    CONSTRAINT "Level_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VocabularyItem" (
    "id" TEXT NOT NULL,
    "levelId" TEXT NOT NULL,
    "route" "LearningRoute" NOT NULL,
    "type" "VocabularyType" NOT NULL,
    "english" TEXT NOT NULL,
    "chinese" TEXT NOT NULL,
    "phonetic" TEXT,
    "partOfSpeech" TEXT,
    "exampleSentence" TEXT,
    "imagePath" TEXT,

    CONSTRAINT "VocabularyItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AudioAsset" (
    "id" TEXT NOT NULL,
    "vocabularyItemId" TEXT NOT NULL,
    "normalPath" TEXT,
    "slowPath" TEXT,
    "provider" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AudioAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExerciseAttempt" (
    "id" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "levelId" TEXT NOT NULL,
    "vocabularyItemId" TEXT NOT NULL,
    "exerciseType" TEXT NOT NULL,
    "isCorrect" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ExerciseAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LevelResult" (
    "id" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "levelId" TEXT NOT NULL,
    "score" INTEGER NOT NULL,
    "passed" BOOLEAN NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LevelResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ReviewItem" (
    "id" TEXT NOT NULL,
    "childId" TEXT NOT NULL,
    "vocabularyItemId" TEXT NOT NULL,
    "dueAt" TIMESTAMP(3) NOT NULL,
    "mistakes" INTEGER NOT NULL DEFAULT 1,
    "mastered" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ReviewItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ParentUser_email_key" ON "ParentUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ChildProfile_name_key" ON "ChildProfile"("name");

-- CreateIndex
CREATE INDEX "Theme_route_sortOrder_idx" ON "Theme"("route", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "Theme_route_titleEn_key" ON "Theme"("route", "titleEn");

-- CreateIndex
CREATE INDEX "Level_route_idx" ON "Level"("route");

-- CreateIndex
CREATE UNIQUE INDEX "Level_themeId_orderInTheme_key" ON "Level"("themeId", "orderInTheme");

-- CreateIndex
CREATE INDEX "VocabularyItem_route_idx" ON "VocabularyItem"("route");

-- CreateIndex
CREATE UNIQUE INDEX "VocabularyItem_levelId_english_key" ON "VocabularyItem"("levelId", "english");

-- CreateIndex
CREATE UNIQUE INDEX "AudioAsset_vocabularyItemId_key" ON "AudioAsset"("vocabularyItemId");

-- CreateIndex
CREATE INDEX "ExerciseAttempt_childId_createdAt_idx" ON "ExerciseAttempt"("childId", "createdAt");

-- CreateIndex
CREATE INDEX "ExerciseAttempt_levelId_idx" ON "ExerciseAttempt"("levelId");

-- CreateIndex
CREATE INDEX "LevelResult_childId_completedAt_idx" ON "LevelResult"("childId", "completedAt");

-- CreateIndex
CREATE INDEX "LevelResult_levelId_idx" ON "LevelResult"("levelId");

-- CreateIndex
CREATE INDEX "ReviewItem_childId_dueAt_idx" ON "ReviewItem"("childId", "dueAt");

-- CreateIndex
CREATE UNIQUE INDEX "ReviewItem_childId_vocabularyItemId_key" ON "ReviewItem"("childId", "vocabularyItemId");

-- AddForeignKey
ALTER TABLE "Level" ADD CONSTRAINT "Level_themeId_fkey" FOREIGN KEY ("themeId") REFERENCES "Theme"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VocabularyItem" ADD CONSTRAINT "VocabularyItem_levelId_fkey" FOREIGN KEY ("levelId") REFERENCES "Level"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AudioAsset" ADD CONSTRAINT "AudioAsset_vocabularyItemId_fkey" FOREIGN KEY ("vocabularyItemId") REFERENCES "VocabularyItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseAttempt" ADD CONSTRAINT "ExerciseAttempt_childId_fkey" FOREIGN KEY ("childId") REFERENCES "ChildProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseAttempt" ADD CONSTRAINT "ExerciseAttempt_levelId_fkey" FOREIGN KEY ("levelId") REFERENCES "Level"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseAttempt" ADD CONSTRAINT "ExerciseAttempt_vocabularyItemId_fkey" FOREIGN KEY ("vocabularyItemId") REFERENCES "VocabularyItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LevelResult" ADD CONSTRAINT "LevelResult_childId_fkey" FOREIGN KEY ("childId") REFERENCES "ChildProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LevelResult" ADD CONSTRAINT "LevelResult_levelId_fkey" FOREIGN KEY ("levelId") REFERENCES "Level"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewItem" ADD CONSTRAINT "ReviewItem_childId_fkey" FOREIGN KEY ("childId") REFERENCES "ChildProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReviewItem" ADD CONSTRAINT "ReviewItem_vocabularyItemId_fkey" FOREIGN KEY ("vocabularyItemId") REFERENCES "VocabularyItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;
