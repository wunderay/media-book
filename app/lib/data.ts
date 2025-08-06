import prisma from "./prisma";

export async function fetchPhoto(photoId: string) {
    const result = await prisma.photo.findFirst({where: {
        id: photoId
    }})

    return result;
}