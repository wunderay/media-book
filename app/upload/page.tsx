import UploadForm from "./uploadForm";
import { getTagList, getAlbumList} from "../lib/data";

export default async function Page() {
    const tagList = await getTagList();
    const albumList = await getAlbumList();

    return <>
        <UploadForm tagList={tagList} albumList={albumList} />
    </>
}