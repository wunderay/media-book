import { getTagList } from "../lib/data";
import Link from "next/link";
import StickyTable from "../lib/stickyTable";
import { Button } from "@mui/material";
import Add from '@mui/icons-material/Add'

const columns = [
    { id: 'name', label: "Name", minWidth: 170 },
    { id: 'description', label: "Description", minWidth: 170 },
    { id: 'count', label: "Count", minWidth: 170 }
]

export default async function Page() {
    const tags = await getTagList();

    console.log(tags)

    if (!tags.length) {
        return <div><h1>No Tags found</h1>
            <Link href={"/tags/add"}><span>Add Tag</span></Link>
        </div>
    }

    return <div>
        <Link href="/tags/add">
            <Button variant="contained" startIcon={<Add />}>Create New Tag</Button>
        </Link>
        <StickyTable rows={tags} columns={columns} />
    </div>
}