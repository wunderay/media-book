import { Fab } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete'
import { deletePhotos } from "../lib/actions";

export function DeleteButton() {
    return <div>
        <Fab color="primary" aria-label="add" onClick={deletePhotos}>
            <DeleteIcon />
        </Fab>
    </div>

}