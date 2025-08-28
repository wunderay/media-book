//TODO view individual photo
import { Photo } from "@/app/generated/prisma/client";
import { DataRequest, getPhoto, isError, isPhoto } from "@/app/lib/data";
import identifyError from "@/app/lib/errors";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id;
    const imageFile: DataRequest = await getPhoto(id);

    if (!isPhoto(imageFile)) {
        // Redirect to error page with missing image
        notFound();
    }
    const photo: Photo = imageFile
    return <main>
        <Image src={"/images/" + photo.link} alt={photo.name ? photo.name : 'Photo'} width={photo.width ? photo.width : 500} height={photo.height ? photo.height : 500} />
    </main>
}