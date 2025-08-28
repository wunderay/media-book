import { List, ListItem } from "@mui/material";
import { getTagList,  isTagArray } from "../lib/data";


export default async function Page(){
    const tags = await getTagList();

    if (!tags) {
        return <div>Null Array</div>
    }

    if (!isTagArray(tags)) {
        return <div>Error Page</div>
    }


    return <div>
        <List>
            {
                tags && tags.map((tag) => 
                <ListItem key={tag.name}>
                    {tag.name}
                </ListItem>)
            }
        </List>
    </div>
}