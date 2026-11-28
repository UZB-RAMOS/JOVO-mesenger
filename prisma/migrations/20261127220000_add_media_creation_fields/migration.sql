-- M37 media creation & editing: voice messages, round videos, GIFs, the photo
-- and video editor output, spoiler media and self-destructing media.

-- AlterTable
ALTER TABLE "Message" ADD COLUMN "captionAbove" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "MessageAttachment" ADD COLUMN "mediaRole" VARCHAR(16) NOT NULL DEFAULT 'PLAIN';
ALTER TABLE "MessageAttachment" ADD COLUMN "durationMs" INTEGER;
ALTER TABLE "MessageAttachment" ADD COLUMN "waveform" VARCHAR(512);
ALTER TABLE "MessageAttachment" ADD COLUMN "spoiler" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "MessageAttachment" ADD COLUMN "ttlSeconds" INTEGER;
ALTER TABLE "MessageAttachment" ADD COLUMN "viewOnce" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "MessageAttachment" ADD COLUMN "viewedAt" TIMESTAMPTZ(3);
ALTER TABLE "MessageAttachment" ADD COLUMN "destroyedAt" TIMESTAMPTZ(3);
ALTER TABLE "MessageAttachment" ADD COLUMN "trimStartMs" INTEGER;
ALTER TABLE "MessageAttachment" ADD COLUMN "trimEndMs" INTEGER;
ALTER TABLE "MessageAttachment" ADD COLUMN "mutedAudio" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "MessageAttachment" ADD COLUMN "coverId" UUID;

-- CreateIndex
CREATE INDEX "MessageAttachment_coverId_idx" ON "MessageAttachment"("coverId");

-- AddForeignKey
ALTER TABLE "MessageAttachment" ADD CONSTRAINT "MessageAttachment_coverId_fkey" FOREIGN KEY ("coverId") REFERENCES "MessageAttachment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
