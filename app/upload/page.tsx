import FormAutocomplete from "./formAutocomplete";
import UploadButton from "./uploadButton";
import { getAlbumList, getTagList } from "../lib/actions";
import { Suspense } from "react";
import UploadForm from "./form";
import { Skeleton } from "@mui/material";

export default async function Page() {
    const tags = getTagList();
    const albums = getAlbumList();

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