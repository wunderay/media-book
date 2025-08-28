'use client'
import { createTag } from "@/app/lib/actions";
import { Button, FormControl, Grid, TextField } from "@mui/material";
import { useActionState } from "react";


export default function AddTagPage() {
    const initialState = {message: null, errors: {}}

    const [state, formAction] = useActionState(createTag, initialState)

    return <div>
            <form action={formAction}>
                <Grid container spacing={1}>
                    <FormControl>
                        <TextField
                            placeholder="Tag Name"
                            required
                            label="Tag Name"
                            id="tagName"
                            name="tagName"
                        ></TextField>
                    </FormControl>
                    <FormControl>
                        <TextField
                            placeholder="Description"
                            size="medium"
                            label="Tag Description"
                            id="tagDescription"
                            name="tagDescription"
                            >
                        </TextField>
                    </FormControl>
                    <FormControl>
                        <Button variant="contained" type="reset">Clear</Button>
                        <Button variant="contained" type="submit">Submit</Button>
                    </FormControl>
                </Grid>
            </form>
        </div>
}