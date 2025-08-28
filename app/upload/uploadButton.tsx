'use client'
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useState } from 'react';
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

export default function UploadButton() {
  const [state, setState] = useState<FileList | null>(null);
  return <div>
    <ImageList sx={{ width: 500, height: 500 }} cols={1}>
      {
        state && state ? Array.from(state).map((img) => {
          return <ImageListItem key={img.name}>
            <img src={URL.createObjectURL(img)} loading='lazy' alt='image preview' />
          </ImageListItem>
        }) : (<div></div>)
      }
    </ImageList>
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Upload files
      <VisuallyHiddenInput
        type="file"
        multiple
        name='images'
        onChange={(event) => { console.log(event.target.files); setState(event.target.files) }}
      />
    </Button>
  </div>

}