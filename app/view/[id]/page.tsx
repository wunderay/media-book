//TODO view individual photo
import { fetchPhoto } from "@/app/lib/data";
import Image from "next/image";

export default async function Page(props: { params: Promise<{id: string}>}) {
    const params = await props.params;
    const id = params.id;
    const photo = await fetchPhoto(id)

    if (!photo) {
        // Redirect to error page with missing image
        return <div>Error Page</div>
    }

    return <main>
        <Image src={"/images/" + photo.link} alt={photo.name ? photo.name : 'Photo'} width={photo.width ? photo.width : 500} height={photo.height ? photo.height : 500}/>
    </main>
}