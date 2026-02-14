"use server";
import prisma from "./prisma";
import {
  Album,
  Photo,
  Prisma as PrismaNamespace,
  Tag,
} from "../generated/prisma/client";
import { rm, writeFile } from "fs/promises";
import { nanoid } from "nanoid";
import imageSize from "image-size";
import { redirect } from "next/navigation";
import identifyError, { error } from "./errors";

export type State = {
  errors?: error;
  message: string;
};

export type TagState = {
  errors?: unknown;
  message?: string | null;
};

export type ImageObject = {
  link: string;
  name: string;
  size: number;
  height: number;
  width: number;
};

async function getSettings(settingName: string) {}

export async function setSettings(prevState: State, formData: FormData) {
  // TODO save settings to database
  // TODO validate settings
  // TODO return errors if any
  // TODO return message if successful

  const data = formData.getAll("settings") as string[];
  const settings = data.map((setting) => {
    const [key, value] = setting.split("=");
    return { key, value };
  });
}

const pathname = "public/images/";

async function uploadPhoto(buffer: Uint8Array<ArrayBuffer>, filename: string) {
  const controller = new AbortController();
  const { signal } = controller;
  await writeFile(pathname + filename, buffer, {
    signal,
  });
  console.log("Uploaded: " + filename);
}

async function createPhoto(
  images: File[],
): Promise<{ images: Photo[]; errors: error[] }> {
  const errorList: error[] = [];
  const imageList: Photo[] = [];

  await Promise.all(
    images.map(async (image) => {
      try {
        const newFileName = nanoid(10) + "_" + image.name.slice(0, 30);
        const arrayBuffer = await image.arrayBuffer();
        const buffer = new Uint8Array(arrayBuffer);
        const dimensions = imageSize(buffer);
        await uploadPhoto(buffer, newFileName);

        const imageObject: ImageObject = {
          link: newFileName,
          name: image.name,
          size: image.size,
          height: dimensions.height,
          width: dimensions.width,
        };

        try {
          const result = await prisma.photo.create({
            data: {
              ...imageObject,
            },
          });

          imageList.push(result);
          return result;
        } catch (error) {
          const foundError = identifyError(error);
          errorList.push(foundError);
        }
      } catch (err) {
        // When a request is aborted - err is an AbortError
        const foundError = identifyError(err);
        errorList.push(foundError);
      }
    }),
  );
  return { images: imageList, errors: errorList };
}

export async function handleEditPhoto(prevState: State, formData: FormData) {
  const photoId = formData.get("photoId") as string;
  const tags = formData.getAll("tags") as string[];

  const userTags = new Set(tags);

  const databaseTags = await prisma.tagsOnPhotos.findMany({
    where: {
      photoId,
    },
  });

  const dbTags = new Set(databaseTags);

  const addTags = userTags.difference(dbTags);
  const subTags = dbTags.difference(userTags);

  if (addTags.size > 0) {
  }
}

export async function createTag(
  prevState,
  formData: FormData,
): Promise<TagState> {
  const tagName = formData.get("tagName") as string;
  const tagDescription = formData.get("tagDescription")
    ? (formData.get("tagDescription") as string)
    : "";

  try {
    const request = await prisma.tag.create({
      data: {
        name: tagName,
        description: tagDescription,
      },
    });

    if (!request) {
      throw request;
    }
  } catch (error) {
    if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
      const tagError: error = {
        name: tagName,
        code: error.code,
        message: error.message,
      };

      const response: TagState = {
        errors: tagError,
      };
      return response;
    }
    console.log(error);
  }
  redirect("/tags");
}

export async function editTag(prevState: State, formData: FormData) {
  const tagName = formData.get("tagName") as string;
  const newDescription = formData.get("newTagDescription") as string;
  try {
    const request = await prisma.tag.update({
      where: { name: tagName },
      data: { description: newDescription },
    });

    return request;
  } catch (error) {
    console.log(error);
  }
}

export async function deleteTag(prevState: State, formData: FormData) {
  const idString = formData.get("tagId") as string;
  const tagId = parseInt(idString);

  try {
    const deleteTagsOnPhotos = prisma.tagsOnPhotos.deleteMany({
      where: {
        tagId: tagId,
      },
    });

    const deleteTagsOnAlbums = prisma.tagsOnAlbums.deleteMany({
      where: {
        tagId: tagId,
      },
    });

    const deleteTag = prisma.tag.delete({ where: { id: tagId } });

    const transaction = await prisma.$transaction([
      deleteTagsOnPhotos,
      deleteTagsOnAlbums,
      deleteTag,
    ]);

    if (transaction) {
      return {
        message: "Successfully deleted tag",
      };
    }
  } catch (error) {
    if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
      const tagError: error = {
        name: tagId.toString(),
        code: error.code,
        message: error.message,
      };

      const response: TagState = {
        errors: tagError,
      };
      return response;
    }
    console.log(error);
  }
  const response: TagState = {
    errors: {
      message: "Unknown error deleting tag",
    },
  };
  return response;
}

export async function deletePhotos(photoIdList: string[]) {
  if (!photoIdList) {
    return {
      errors: [],
      message: "No list of photos to delete",
    };
  }

  try {
    const deleteTagsOnPhotos = prisma.tagsOnPhotos.deleteMany({
      where: {
        photoId: { in: photoIdList },
      },
    });

    const deletePhotosInAlbums = prisma.photosInAlbums.deleteMany({
      where: {
        photoId: { in: photoIdList },
      },
    });

    const deletePhotos = prisma.photo.deleteMany({
      where: {
        id: { in: photoIdList },
      },
    });

    const filesToBeDeleted = await prisma.photo.findMany({
      where: {
        id: { in: photoIdList },
      },
      select: { name: true },
    });

    const transaction = await prisma.$transaction([
      deleteTagsOnPhotos,
      deletePhotosInAlbums,
      deletePhotos,
    ]);

    if (filesToBeDeleted && transaction) {
      filesToBeDeleted.map((filename) => rm(pathname + filename));

      return {
        message: "Successfully deleted photos",
      };
    }
  } catch (error) {
    identifyError(error);
    return {
      errors: [error],
      message: "Encountered Error deleting photo(s)",
    };
  }
}

export async function createAlbum(prevState: State, formData: FormData) {
  const albumName = formData.get("name") as string;
  const description = formData.get("description") as string;
  const tags: Tag[] = JSON.parse(formData.get("tags") as string);

  try {
    const album = await prisma.album.create({
      data: {
        name: albumName,
        description: description,
      },
    });

    if (album && tags) {
      if (tags?.length > 0) {
        await prisma.tagsOnAlbums.createMany({
          data: tags.map((tag) => {
            return { albumId: album.id, tagId: tag.id };
          }),
        });
      }
    }
  } catch (error) {
    identifyError(error);
    return { message: "Error encountered while creating album. " };
  }
  redirect("/album");
}
export async function updateAlbum(prevState: State, formData: FormData) {}
export async function deleteAlbum(prevState: State, formData: FormData) {}

export async function handleCreatePhoto(formData: FormData) {
  console.log(formData);
  const images = formData.getAll("images") as File[];
  const tags: Tag[] = JSON.parse(formData.get("tags") as string);
  const albums: Album[] = JSON.parse(formData.get("albums") as string);
  console.log("Images");
  console.log(images);
  console.log("Tags:");
  console.log(tags);
  const imageResult = await createPhoto(images);

  if (imageResult.images?.length) {
    //verify tags exist
    //if tag doesn't exist create new tags

    //apply tags to each image
    imageResult.images.forEach(async (image) => {
      try {
        if (albums?.length > 0) {
          console.log("Albums");
          console.log(albums);
          // await prisma.photosInAlbums.createMany({
          //   data: albums.map((album) => {
          //     console.log("trying to create album");
          //     return { albumId: album.id, photoId: image.id };
          //   }),
          // });
        }
        if (tags?.length > 0) {
          // const tagIds = await prisma.tag.findMany({where: {name: }})

          const createTagConnections = prisma.tagsOnPhotos.createMany({
            data: tags.map((tag) => {
              return { photoId: image.id, tagId: tag.id };
            }),
          });

          const updateTagCount = prisma.tag.updateMany({
            where: {
              id: { in: tags.map((tag) => tag.id) },
            },
            data: {
              count: {
                increment: 1,
              },
            },
          });

          await prisma.$transaction([createTagConnections, updateTagCount]);
          console.log("Passed tag transaction");
        }
      } catch (error) {
        identifyError(error);
      }
    });

    if (albums?.length > 0) {
      if (tags?.length > 0) {
        albums.forEach(async (album) => {
          //apply tags to each album if any
          try {
            await prisma.tagsOnAlbums.createMany({
              data: tags.map((tag) => {
                return { albumId: album.id, tagId: tag.id };
              }),
              skipDuplicates: true,
            });
          } catch (error) {
            identifyError(error);
          }
        });
      }
    }
  }

  console.log(imageResult.images[0]);
  redirect("/view/" + imageResult.images[0].id);
}
