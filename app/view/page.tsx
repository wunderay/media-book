// TODO shows thumbnail gallery of all images

import { ImageList, ImageListItem } from "@mui/material";
import { getPhotos } from "../lib/actions";
import { use } from "react";
import Image from "next/image";
import { Photo } from "../generated/prisma/client";
import Link from "next/link";

export default function Page(){
    const images: Photo[] = use((getPhotos()))

    return <div>
        <ImageList variant="masonry" cols={2} gap={0}>
            {images.map(image => (
                <ImageListItem key={image.id}>
                    <Link href={"/view/" + image.id}>
                        <Image src={"/images/" + image.link} alt={image.name ? image.name : 'image'} width={image.width ? image.width : 500} height={image.height ? image.height : 500}/>
                    </Link>
                </ImageListItem>
            ))
                
            }
        </ImageList>
    </div>
}