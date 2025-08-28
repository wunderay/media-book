import busboy, { FileInfo } from 'busboy';
import { writeFile } from 'fs';
import { nanoid } from 'nanoid';
import prisma from '../lib/prisma';
import { Prisma as PrismaNamespace} from '../generated/prisma/client'
import { error } from "../lib/errors";
import { NextRequest } from 'next/server';
import { buffer } from 'stream/consumers';
 
export async function POST(req: NextRequest) {
    const formData = await req.formData();
    const images = formData.getAll('images') as File[];
    const errorList: error [] = [];
    const bb = busboy({})
    
    images.forEach(async (image) => {
        console.log(image);
        try {
            bb.on("file", async function(name, file, info:FileInfo) {

                const buff = await buffer(file)
                const newFileName = nanoid(10) + '_' + info.filename;
                const controller = new AbortController();

                const promise = writeFile(newFileName, buff, (err) => {
                    if (err) throw err;
                    console.log('The file has been saved!');
                });

                await promise;

                file.on('error', error => {
                    controller.abort()
                    throw error;
                })

                console.log("Uploaded: " + info.filename)

                const imageObject = {
                    link: newFileName,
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
                    if (error instanceof PrismaNamespace.PrismaClientKnownRequestError) {
                        errorList.push (
                            {
                                name: image.name,
                                code: error.code,
                                message: error.message
                            }
                        )
                    }
                    console.log(error)
                }
            })

            bb.on('finish', () => {
                console.log("Finished BB")
            })

            bb.on('error', error => { console.log(error)})

            req.pipe(bb)

            } catch (err) {
            // When a request is aborted - err is an AbortError
            console.error(err);
            errorList.push(err as Error);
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