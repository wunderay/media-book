'use client'
import { useActionState } from "react";
import { State, uploadImages } from '@/app/lib/actions'

declare module "react" {
    interface InputHTMLAttributes<T> extends HTMLAttributes<T> {
        webkitdirectory?: string;
    }
}



export default function Page() {
    const initialState: State = { message: null, errors: [] };

    const [state, formAction] = useActionState(uploadImages, initialState)

    return <>
    <h1>Upload Images</h1>
        <div>
            <h2>{state.message}</h2>
            {state.errors.length > 0 && <div>Errors: 
                 <ol>{state.errors?.map(error => <li key={error.name}>
                    <p>{error.code}</p>
                    <p>{error.message}</p>
                    <p>File: {error.name}</p>
                 </li>)}
                </ol>
            </div>}
        </div>
        <form action={formAction}>
            <p>This is a form to upload images</p>
            <label>Upload Image: 
            <input type="file" id="fileInput" name="images" accept="image/*" multiple/>
            </label>
            <button type="submit">Upload Images</button>
        </form>
    </>
}