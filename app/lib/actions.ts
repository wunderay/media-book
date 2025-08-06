'use server'
import prisma from "./prisma";
import { Album, Photo, Prisma as PrismaNamespace, Tag} from '../generated/prisma/client'
import { writeFile } from "fs/promises";
import { nanoid } from "nanoid";
import imageSize from "image-size";
import { redirect } from "next/navigation";

export type error = {
    name?: string | null,
    code?: string | null,
    message?: string | null
}

export type State = {
    errors?: error[],
    message: string | null
}

export type TagState = {
    error?: error,
    tag?: Tag
    tags?: Tag[]
}

export type ImageObject = {
    link: string;
    name: string;
    size: number;
    height: number;
    width: number;
}

async function getSettings(settingName: string){}

export async function setSettings(prevState: State, formData: FormData) {
    // TODO save settings to database
    // TODO validate settings
    // TODO return errors if any
    // TODO return message if successful

    const data = formData.getAll('settings') as string[];
    const settings = data.map((setting) => {
        const [key, value] = setting.split('=')
        return { key, value }
    })  
}

export async function uploadImages(images: File[]): Promise<{ images: Photo[]; errors: error[]; }> {
    const errorList: error[] = [];
    const imageList: Photo[] = [];
    
    const combinedResults = await Promise.all(images.map(async (image) => {
        try {
                const newFileName = nanoid(10) + '_' + image.name;
                const controller = new AbortController();
                const { signal } = controller;
                const arrayBuffer = await image.arrayBuffer()
                const buffer = new Uint8Array(arrayBuffer);
                const dimensions = imageSize(buffer);
                const promise = writeFile('images/' + newFileName, buffer, { signal });
                await promise;
                console.log("Uploaded: " + newFileName)


                const imageObject: ImageObject = {
                    link: "images/" + newFileName,
                    name: image.name,
                    size: image.size,
                    height: dimensions.height,
                    width: dimensions.width
                };

                try {
                    const result = await prisma.photo.create({
                        data: {
                            ...imageObject
                        }
                    });

                    console.log(result);
                    imageList.push(result);
                    return result;

                } catch (error) {
                    if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
                        errorList.push(
                            {
                                name: image.name,
                                code: error.code,
                                message: error.message
                            }
                        )
                    }
                    else if (error instanceof PrismaNamespace.PrismaClientUnknownRequestError) {
                        errorList.push(
                            {
                                name: image.name,
                                message: error.message
                            }
                        )
                    }
                    console.log(error)
                }

            } catch (err) {
            // When a request is aborted - err is an AbortError
            console.error(err);
            errorList.push({
                message: "AbortError"
            });
        } 
    }))

    console.log(combinedResults)

    return  { images: imageList, errors: errorList }
}

export async function getPhotos(photoIdList?: string[]) {
    if (!photoIdList) {
        // Return first 10 photos
        const result = await prisma.photo.findMany()

        return result;
    }
    
    const response = await prisma.photo.findMany({
        where: {
            id: {in: photoIdList}
        }
    })

    return response;
}

export async function handleEditPhoto (prevState: State, formData: FormData) {
    const photoId = formData.get('photoId') as string;
    const tags = formData.getAll('tags') as string [];

    const userTags = new Set(tags);

    const databaseTags = await prisma.tagsOnPhotos.findMany({where: {
        photoId
    }});

    const dbTags = new Set(databaseTags);

    const addTags = userTags.difference(dbTags);
    const subTags = dbTags.difference(userTags);

    if (addTags.size > 0) {
        const response = await prisma.tagsOnPhotos.createMany
    }

}

export async function createTag(prevState: State, formData: FormData): Promise<TagState> {
    const tagName = formData.get('tagName') as string;
    const tagDescription = formData.get('tagDescription')? formData.get('tagDescription') as string : '';

    try {
        const request = await prisma.tag.create({data: {
            name: tagName,
            description: tagDescription
        }});

        if (request) {
            const response: TagState = {tag: request} 
            return response; 
        }
    } catch (error) {
        if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
            const tagError: error = { 
                name: tagName,
                code: error.code,
                message: error.message
            }

            const response: TagState = {
                error: tagError,
            } 
            return response
        }
        console.log(error)
    }
    const response: TagState = {
        error: {
            message: "Unknown error when creating tag"
        },
    } 
    return response
}

export async function getTag(prevState: State, formData: FormData) {
    const tagName = formData.get('tagName') as string;

    try {
        const request = await prisma.tag.findFirstOrThrow({where: {name: tagName}});
        return request;
    } catch (error) {
        if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
            const tagError: error = { 
                name: tagName,
                code: error.code,
                message: error.message
            }

            const response: TagState = {
                error: tagError,
            } 
            return response
        }
        console.log(error)
    }

        const response: TagState = {
        error: {
            message: "Encountered error searching for tag"
        },
    } 
    return response
}

export async function getTagList() {
    try {
        const response = await prisma.tag.findMany();
        if (response) {
            return response;
        }
    } catch (error) {
        if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
            const tagError: error = { 
                code: error.code,
                message: error.message
            };

            console.log(tagError);

            return [];
        }
        if (error instanceof PrismaNamespace.PrismaClientUnknownRequestError) {
            console.log(error);
            return [];
        }
        console.log(error);
    }
    return [];
}

export async function editTag(prevState: State, formData: FormData) {
    const tagName = formData.get('tagName') as string;
    const newDescription = formData.get('newTagDescription') as string;
    try {
        const request = await prisma.tag.update({where: {name: tagName}, data: {description: newDescription}})

        return request;

    } catch (error) {
                console.log(error)

    }

}

export async function deleteTag(prevState: State, formData: FormData) {
    const idString = formData.get('tagId') as string;
    const tagId = parseInt(idString);

    try {
        const deleteTagsOnPhotos = prisma.tagsOnPhotos.deleteMany({
            where: {
                tagId: tagId
            }
        });

        const deleteTagsOnAlbums = prisma.tagsOnAlbums.deleteMany({
            where: {
                tagId: tagId
            }
        });

        const deleteTag = prisma.tag.delete({where: {id: tagId}})


         const transaction = await prisma.$transaction([deleteTagsOnPhotos, deleteTagsOnAlbums, deleteTag]);

        if (transaction) {
            return {
                message: "Successfully deleted tag"
            }
        }
    } catch (error) {
         if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
            const tagError: error = { 
                name: tagId.toString(),
                code: error.code,
                message: error.message
            }

            const response: TagState = {
                error: tagError,
            } 
            return response
        }
        console.log(error)
    }
    const response: TagState = {
        error: {
            message: "Unknown error deleting tag"
        },
    }; 
    return response;
}

export async function deletePhotos (photoIdList: string[]) {
    if (!photoIdList) {
        return {
            errors: [],
            message: 'No list of photos to delete'
        }
    }

    try {
        const deleteTagsOnPhotos = prisma.tagsOnPhotos.deleteMany({
            where: {
                photoId: {in: photoIdList}
            }
        })
        
        const deletePhotosInAlbums = prisma.photosInAlbums.deleteMany({
            where: {
                photoId: {in: photoIdList}
            }
        })

        const deletePhotos = prisma.photo.deleteMany({
            where: {
                id: { in: photoIdList}
            }
        })

        const transaction = await prisma.$transaction([deleteTagsOnPhotos, deletePhotosInAlbums, deletePhotos]);

        if (transaction) {
            return {
                message: "Successfully deleted photos"
            }
        }


    }

    catch (error) {
        console.log(error)
        return {
            errors: [error],
            message: "Encountered Error deleting photo(s)"
        }
    }
}

export async function createAlbum(prevState: State, formData: FormData) {}
export async function getAlbum(prevState: State, formData: FormData) {}
export async function getAlbumList() {
    try {
        const albums = await prisma.album.findMany();
        return albums
    } catch (error) {
        console.log(error);
    }
    const response: Album[] = []

    return response;
}
export async function updateAlbum(prevState: State, formData: FormData) {}
export async function deleteAlbum(prevState: State, formData: FormData) {}

export async function handleCreatePhoto(prevState: State, formData: FormData){
    const images = formData.getAll('images') as File[];
    const tags = formData.getAll('tags') as unknown as Tag[];
    const albums = formData.getAll('albums') as unknown as Album[];
    const errorList:error[] = [];

    const imageResult = await uploadImages(images);

    if (imageResult.errors?.length) {
        // add errors to errorlist if any
        errorList.push(...imageResult.errors)
    }

    if (imageResult.images?.length) {
        //verify tags exist
        //if tag doesn't exist create new tags

        //apply tags to each image
        imageResult.images.forEach(async image=> {
            try {
                if (albums?.length) {
                    await prisma.photosInAlbums.createMany({data: albums.map(album => {return {albumId: album.id, photoId: image.id}})})
                }
                if (tags?.length) {
                    await prisma.tagsOnPhotos.createMany({data: tags.map(tag=> {return {photoId: image.id, tagId: tag.id}})})
                }
            } catch (error) {
                if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
                    errorList.push(
                        {
                            name: image.name,
                            code: error.code,
                            message: error.message
                        }
                    )
                }
                else if (error instanceof PrismaNamespace.PrismaClientUnknownRequestError) {
                    errorList.push(
                        {
                            name: image.name,
                            message: error.message
                        }
                    )
                }
                console.log(error)
            }
        })

        if (albums?.length) {
            if (tags?.length) {
                albums.forEach(async album => {
                    //apply tags to each album if any
                    try {
                        await prisma.tagsOnAlbums.createMany({data: tags.map(tag => {return {albumId: album.id, tagId: tag.id}}), skipDuplicates:true})

                    } catch (error) {
                        if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
                            errorList.push(
                                {
                                    name: album.name ? album.name: "Untitled Album",
                                    code: error.code,
                                    message: error.message
                                }
                            )
                        }
                        else if (error instanceof PrismaNamespace.PrismaClientUnknownRequestError) {
                            errorList.push(
                                {
                                    name: album.name ? album.name: "Untitled Album",
                                    message: error.message
                                }
                            )
                        }
                console.log(error)
                    }
                })
            }

        }
    }

    console.log("Success");
    console.log(imageResult.images[0])
    redirect("/view/" + imageResult.images[0].id)
}