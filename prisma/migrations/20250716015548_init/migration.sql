-- AlterTable
ALTER TABLE "Photo" ADD COLUMN     "height" INTEGER,
ADD COLUMN     "width" INTEGER,
ALTER COLUMN "size" DROP NOT NULL;
