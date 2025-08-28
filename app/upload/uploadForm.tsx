'use client'
import React, { useActionState } from "react";
import { handleCreatePhoto, State } from '@/app/lib/actions';
import { Button, FormControl, Grid } from "@mui/material";

export default function UploadForm({children}: {children: Array<React.ReactNode> | React.ReactNode}) {
    const initialState: State = { errors: [], tags: [], albums: [] };

    const [state, formAction] = useActionState(handleCreatePhoto, initialState)

    return  <form action={formAction}>
                <Grid container spacing={2}>

                {children?.length ? children.map((child: React.ReactNode, index: number) => {
                return <Grid size={12} key={index}>
                            <FormControl>{child}</FormControl>
                        </Grid>
                }): children}
                <Button variant="contained" type="submit">Submit</Button>
                </Grid>
            </form>
}