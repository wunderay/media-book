import Add from "@mui/icons-material/Add";
import { Button } from "@mui/material";
import Link from "next/link";
import { getAlbumList, isAlbumArray } from "../lib/data";
import StickyTable from "../lib/stickyTable";

const columns = [
    { id: 'name', label: "Name", minWidth: 170 },
    { id: 'description', label: "Description", minWidth: 170 },
    { id: 'count', label: "Number of Photos", minWidth: 170 }
]

export default async function Page() {
    const albums = await getAlbumList();

    return <div>
        <Link href="/album/add">
            <Button variant="contained" startIcon={<Add />}>Create New Album</Button>
        </Link>
        <StickyTable rows={albums} columns={columns} />
    </div>
}