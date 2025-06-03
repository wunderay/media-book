import prisma from "./prisma";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";

export type error = {
    name?: string | null,
    code?: string | null,
    message?: string | null
}

export type State = {
    errors: error[],
    message: string | null
}

export async function uploadImages(prevState: State, formData: FormData) {
    const images = formData.getAll('images') as File[];

    const uploadPromises = images.map((image) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = (e) => {
                const dataURL = e.target?.result as string
                resolve(dataURL)
            }
            reader.onerror = (e) => {
                reject(e)
            }
            reader.readAsDataURL(image)
        })
    })
    const dataURLs = await Promise.all(uploadPromises)

    console.log(typeof dataURLs)
    console.log(dataURLs[0])

    const errorList: error [] = [];
    
    images.forEach(async (image, index) => {
        const dataURL = dataURLs[index]
        const imageObject = {
            link: dataURL as string,
            name: image.name,
            size: image.size,
        }

        try {
            await prisma.photo.create({
                data: {
                    ...imageObject
                }
            })
        } catch (error) {
            // if (error instanceof PrismaClientKnownRequestError) {
            //     errorList.push (
            //         {
            //             name: image.name,
            //             code: error.code,
            //             message: error.message
            //         }
            //     )
                
            // }
        }
    })

    if (errorList.length > 0) {
        return {
            errors: errorList,
            message: 'Encountered errors while uploading photos'
        }
    }

    return  { message: 'Images Uploaded Successfully', errors: [] }
}