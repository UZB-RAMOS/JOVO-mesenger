-- AlterTable
ALTER TABLE "Chat" ADD COLUMN "username" VARCHAR(32);

-- CreateIndex
CREATE UNIQUE INDEX "Chat_username_key" ON "Chat"("username");
