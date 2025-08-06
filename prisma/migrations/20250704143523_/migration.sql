/*
  Warnings:

  - You are about to drop the column `authorId` on the `Album` table. All the data in the column will be lost.
  - The primary key for the `Photo` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `authorId` on the `Photo` table. All the data in the column will be lost.
  - The primary key for the `PhotosInAlbums` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `TagsOnPhotos` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `size` to the `Photo` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Album" DROP CONSTRAINT "Album_authorId_fkey";

-- DropForeignKey
ALTER TABLE "Photo" DROP CONSTRAINT "Photo_authorId_fkey";

-- DropForeignKey
ALTER TABLE "PhotosInAlbums" DROP CONSTRAINT "PhotosInAlbums_photoId_fkey";

-- DropForeignKey
ALTER TABLE "TagsOnPhotos" DROP CONSTRAINT "TagsOnPhotos_photoId_fkey";

-- AlterTable
ALTER TABLE "Album" DROP COLUMN "authorId";

-- AlterTable
ALTER TABLE "Photo" DROP CONSTRAINT "Photo_pkey",
DROP COLUMN "authorId",
ADD COLUMN     "name" TEXT,
ADD COLUMN     "size" INTEGER NOT NULL,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Photo_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Photo_id_seq";

-- AlterTable
ALTER TABLE "PhotosInAlbums" DROP CONSTRAINT "PhotosInAlbums_pkey",
ALTER COLUMN "photoId" SET DATA TYPE TEXT,
ADD CONSTRAINT "PhotosInAlbums_pkey" PRIMARY KEY ("albumId", "photoId");

-- AlterTable
ALTER TABLE "TagsOnPhotos" DROP CONSTRAINT "TagsOnPhotos_pkey",
ALTER COLUMN "photoId" SET DATA TYPE TEXT,
ADD CONSTRAINT "TagsOnPhotos_pkey" PRIMARY KEY ("photoId", "tagId");

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "Settings" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Settings_name_key" ON "Settings"("name");

-- AddForeignKey
ALTER TABLE "TagsOnPhotos" ADD CONSTRAINT "TagsOnPhotos_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "Photo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PhotosInAlbums" ADD CONSTRAINT "PhotosInAlbums_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "Photo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
