'use client'
import { createAlbum, createTag } from "@/app/lib/actions";
import { Button, FormControl, Grid, TextField } from "@mui/material";
import { useActionState } from "react";


export default function AddTagPage() {
    const initialState = { message: "", errors: {} }

    const [state, formAction] = useActionState(createAlbum, initialState)

    return <div>
        <form action={formAction}>
            <Grid container spacing={1}>
                <FormControl>
                    <TextField
                        placeholder="Album Name"
                        required
                        label="Album Name"
                        id="albumName"
                        name="name"
                    ></TextField>
                </FormControl>
                <FormControl>
                    <TextField
                        placeholder="Description"
                        size="medium"
                        label="Album Description"
                        id="albumDescription"
                        name="description"
                    >
                    </TextField>
                </FormControl>
                <FormControl>
                    {/* TODO ADD TAGS */}
                </FormControl>
                <FormControl>
                    <Button variant="contained" type="reset">Clear</Button>
                    <Button variant="contained" type="submit">Submit</Button>
                </FormControl>
            </Grid>
        </form>
    </div>
}