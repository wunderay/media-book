'use client'
import TextField from '@mui/material/TextField';
import { Album, Tag} from '../generated/prisma/client'
import { Autocomplete } from '@mui/material';
import { use } from 'react';

interface Props {
    items: Promise<Tag[] | Album[]>, 
    label: string, 
    placeholder: string
    id: string,
    name: string
}

export default function FormAutocomplete(props: Props) {
    const items = use(props.items)

    return  <Autocomplete
                multiple
                limitTags={2}
                options={items}
                id={props.id}
                getOptionLabel={(option) => option.name}
                renderInput={(params) => (
                    <TextField {...params} label={props.label} placeholder={props.placeholder} name={props.name} />
                )}
                sx={{ width: '500px' }}
            />
}