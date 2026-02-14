import { ImageList, ImageListItem } from "@mui/material";
import { use } from "react";
import Image from "next/image";
import { Photo } from "../generated/prisma/client";
import Link from "next/link";
import { DataRequest, getPhotoList, isPhotoArray } from "../lib/data";
import { notFound } from "next/navigation";

export default function Page(imageList: Array<Photo>) {
    if (!isPhotoArray(imageList)) {
        notFound();
    }
    return <div>
        <ImageList variant="masonry" cols={2} gap={0}>
            {imageList.map(image => (
                <ImageListItem key={image.id}>
                    <Link href={"/view/" + image.id}>
                        <Image src={"/images/" + image.link} alt={image.name ? image.name : 'image'} width={image.width ? image.width : 500} height={image.height ? image.height : 500} />
                    </Link>
                </ImageListItem>
            ))}
        </ImageList>
    </div>
}