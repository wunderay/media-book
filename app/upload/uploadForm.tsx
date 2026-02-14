'use client'
import React, { FormEvent, ReactHTMLElement, Suspense, useActionState, useEffect, useRef, useState } from "react";
import { handleCreatePhoto, State } from '@/app/lib/actions';
import { Autocomplete, Box, Button, FormControl, Grid, Paper, Skeleton, TextField, Typography } from "@mui/material";
import { Tag, Album } from "../generated/prisma/client";
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { ImageList, ImageListItem } from '@mui/material';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

export default function UploadForm({ tagList, albumList }: { tagList: Tag[], albumList: Album[] }) {
    const [tags, setTags] = useState<Tag[]>([]);
    const [albums, setAlbums] = useState<Album[]>([]);
    const initialState = { tags: tags, albums: albums };
    const [uploadedImages, setUploadedImages] = useState<FileList | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const [state, formAction] = useActionState(handleCreatePhoto, initialState)

    const onFormSubmit = (formData: FormData) => {
        const data = formData;
        console.log("Initial Form Data: ");
        data.set('tags', JSON.stringify(tags));
        data.set('albums', JSON.stringify(albums));
        handleCreatePhoto(formData)
    }

    const handleDrop = (e: DragEvent) => {
        e.preventDefault();
        const files = e.dataTransfer?.files;
        if (!files) {
            return;
        }
        const dataTransfer = new DataTransfer();
        Array.from(files).forEach(file => {
            if (!file.type.startsWith('image/')) {
                return;
            }
            dataTransfer.items.add(file);
        });
        setUploadedImages(dataTransfer.files)
        if (inputRef && inputRef.current) {
            inputRef.current.files = dataTransfer.files;
        }
    };

    return <form action={onFormSubmit}>
        <Box
            sx={{
                maxWidth: 1280,
                mx: 'auto',
                mt: 5,
                p: 3,
                border: '1px solid #ccc',
                borderRadius: 2,
            }}
        >
            <Grid size={12}>
                <FormControl>
                    <Paper
                        elevation={3}
                        sx={{
                            p: 2,
                            textAlign: 'center',
                            border: '2px dashed #aaa',
                            mb: 2,
                            bgcolor: '#fafafa',
                            cursor: 'pointer',
                        }}
                        onClick={() => inputRef.current?.click()}
                        onDrop={handleDrop}
                        onDragOver={(e: Event) => e.preventDefault()}
                    >
                        <CloudUploadIcon sx={{ fontSize: 40, color: '#888' }} />
                        <Typography variant="body2" sx={{ mt: 1 }}>
                            Click or drag and drop to upload image
                        </Typography>
                        <VisuallyHiddenInput
                            type="file"
                            multiple
                            name='images'
                            ref={inputRef}
                            onChange={(event) => { setUploadedImages(event.target.files) }}
                        />
                        <ImageList sx={{ width: 720, height: 'auto' }} cols={1}>
                            {
                                uploadedImages && uploadedImages ? Array.from(uploadedImages).map((img) => {
                                    return <ImageListItem key={img.name}>
                                        <img src={URL.createObjectURL(img)} loading='lazy' alt='image preview' />
                                    </ImageListItem>
                                }) : (<div></div>)
                            }
                        </ImageList>
                    </Paper>
                </FormControl>
            </Grid>
            <Grid size={12}>
                <FormControl>
                    <Suspense fallback={<Skeleton variant="rectangular" width={500} height={56} />}>
                        <Autocomplete
                            multiple
                            limitTags={2}
                            options={tagList}
                            id="tag-autocomplete"
                            getOptionLabel={(option) => option.name}
                            onChange={(e, newValue) => { setTags(newValue); }}
                            renderInput={(params) => (
                                <TextField {...params} label="Add Tags" placeholder="Tags" name="tags" value={tags} />
                            )}
                            sx={{ width: '500px' }}
                        />
                    </Suspense>
                </FormControl>
            </Grid>
            <Grid size={12}>
                <FormControl>
                    <Suspense fallback={<Skeleton variant="rectangular" width={500} height={56} />}>
                        <Autocomplete
                            multiple
                            limitTags={2}
                            options={albumList}
                            id="album-autocomplete"
                            getOptionLabel={(option) => option.name}
                            value={albums}
                            onChange={(e, newValue) => setAlbums(newValue)}
                            renderInput={(params) => (
                                <TextField {...params} label="Add to Album(s)" placeholder="Albums" name="albums" />
                            )}
                            sx={{ width: '500px' }}
                        />
                    </Suspense>
                </FormControl>
            </Grid>
            {/* <input name="albums" value={["hello, world"]} /> */}
            <Button variant="contained" type="submit">Submit</Button>
        </Box>

    </form>
}