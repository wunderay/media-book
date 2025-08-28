import FormAutocomplete from "./formAutocomplete";
import UploadButton from "./uploadButton";
import { Suspense } from "react";
import UploadForm from "./uploadForm";
import { Skeleton } from "@mui/material";
import { getTagList, getAlbumList, isTagArray, isAlbumArray } from "../lib/data";
import { Album, Tag } from "../generated/prisma/client";

export default async function Page() {
    const tagList = await getTagList();
    const albumList = await getAlbumList();

    const tags: Tag[] = isTagArray(tagList) ? tagList : [];
    const albums: Album[] = isAlbumArray(albumList) ? albumList : [];

    return <>
        <UploadForm>
            <UploadButton/>
            <Suspense fallback={<Skeleton variant="rectangular" width={500} height={56}/>}>
                <FormAutocomplete items={tags} label="Add Tags" placeholder="Tags" id="tag-autocomplete" name="tags"/>
            </Suspense>
            <Suspense fallback={<Skeleton variant="rectangular" width={500} height={56}/>}>
                <FormAutocomplete items={albums} label="Add to Album(s)" placeholder="Albums" id="album-autocomplete" name="albums"/>
            </Suspense>
        </UploadForm>
    </>
}