/*
  Warnings:

  - You are about to drop the column `assignedBy` on the `PhotosInAlbums` table. All the data in the column will be lost.
  - You are about to drop the column `assignedBy` on the `TagsOnAlbums` table. All the data in the column will be lost.
  - You are about to drop the column `assignedBy` on the `TagsOnPhotos` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "PhotosInAlbums" DROP COLUMN "assignedBy";

-- AlterTable
ALTER TABLE "TagsOnAlbums" DROP COLUMN "assignedBy";

-- AlterTable
ALTER TABLE "TagsOnPhotos" DROP COLUMN "assignedBy";
