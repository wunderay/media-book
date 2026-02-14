import prisma from "./prisma";
import { Album, Photo, Tag } from "../generated/prisma/client";
import { error } from "./errors";
import identifyError from "./errors";

type Data = Album | Photo | Tag;

export type DataRequest = Data | Data[] | error;

export function isError(obj: Error | Data | Data[]): obj is Error {
  return (obj as Error)?.message !== undefined;
}

export function isDataArray(obj: Error | Data | Data[]): obj is Data[] {
  return (obj as Array<Data>)?.length !== undefined;
}

export function isData(obj: Error | Data | Data[]): obj is Data {
  return (obj as Data)?.id !== undefined;
}

export function isPhoto(obj: Error | Data | Data[]): obj is Photo {
  return (obj as Photo)?.link !== undefined;
}

export function isPhotoArray(obj: Error | Data | Data[]): obj is Photo[] {
  return isDataArray(obj) && (obj[0] as Photo)?.link !== undefined;
}

export function isTag(obj: Error | Data | Data[]): obj is Tag {
  return (obj as Tag)?.name !== undefined;
}

export function isTagArray(obj: Error | Data | Data[]): obj is Tag[] {
  return isDataArray(obj) && obj?.length !== undefined && isTag(obj[0]);
}

export function isAlbum(obj: Error | Data | Data[]): obj is Album {
  return (obj as Album)?.createdAt !== undefined;
}

export function isAlbumArray(obj: Error | Data | Data[]): obj is Album[] {
  return isDataArray(obj) && obj?.length !== undefined && isAlbum(obj[0]);
}

export async function getTag(tagName: string) {
  try {
    const result = await prisma.tag.findFirst({
      where: {
        name: {
          equals: tagName,
          mode: "insensitive",
        },
      },
    });
    if (!result) {
      throw result;
    }
    const response: Tag = result;
    return response;
  } catch (error) {
    return identifyError(error);
  }
}

export async function getTagList() {
  try {
    const result = await prisma.tag.findMany();
    if (!result) {
      throw result;
    }
    const response: Tag[] = result;
    return response;
  } catch (error) {
    identifyError(error);
  }
  return [];
}

export async function getPhotoTagList(pictureId: string) {
  try {
    const result = await prisma.tagsOnPhotos.findMany({
      where: {
        photoId: pictureId,
      },
      include: {
        tag: true,
      },
      omit: {
        photoId: true,
        tagId: true,
        assignedAt: true,
      },
    });
    console.log("Taglist");
    console.log(result);
    return result;
  } catch (error) {
    identifyError(error);
  }
  return [];
}

export async function getPhoto(photoId: string) {
  try {
    const result = await prisma.photo.findFirst({
      where: {
        id: photoId,
      },
    });
    if (!result) {
      throw result;
    }
    const response: Photo = result;
    return response;
  } catch (error) {
    return identifyError(error);
  }
}

export async function getPhotoList(photoIdList?: string[]) {
  try {
    if (!photoIdList) {
      const result = await prisma.photo.findMany();
      return result;
    }
    const result = await prisma.photo.findMany({
      where: {
        id: { in: photoIdList },
      },
    });
    if (!result) {
      throw result;
    }
    const response: Photo[] = result;
    return response;
  } catch (error) {
    identifyError(error);
  }
  return [];
}

export async function getAlbumList() {
  try {
    const result = await prisma.album.findMany();
    if (!result) {
      throw result;
    }
    const response: Album[] = result;
    return response;
  } catch (error) {
    identifyError(error);
  }
  return [];
}

export async function getPhotosWithTag(searchTagId: number) {
  try {
    const photos = await prisma.photo.findMany({
      where: {
        TagsOnPhotos: {
          some: {
            tagId: searchTagId,
          },
        },
      },
    });
    if (!photos) {
      throw photos;
    }
    return photos;
  } catch (error) {
    identifyError(error);
  }

  return [];
}
