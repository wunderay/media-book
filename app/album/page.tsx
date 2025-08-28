import { Album } from "../generated/prisma/client";
import { getAlbumList } from "../lib/data";


export default async function Page() {
    const albums = await getAlbumList();

    return <div>
        <ul>
            {albums.map((album: Album, index: number) => {
                return <li key={index}><a><span>{album.name}</span></a></li>
            })}
        </ul>
    </div>
}