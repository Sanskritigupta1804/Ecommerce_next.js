//SSG
export const revalidate = false; 

async function getArtist(id: string) {
  const res = await fetch(`https://turbo-concert.onrender.com/api/artists/${id}`);
  if (!res.ok) throw new Error("Failed to fetch artist");
  return res.json();
}

export default async function ArtistPage({ params }: { params: { id: string } }) {
  const artist = await getArtist(params.id);

  return (
    <main className="container mx-auto px-4 py-6 space-y-4">
      
      <h1 className="text-2xl font-bold mb-4">{artist.name} (SSG)</h1>
      <p className="text-gray-700">Genre: {artist.genre ?? "Unknown"}</p>

      
      <a
        href={`/artists/${artist.id}/shows`}
        className="text-blue-500 underline hover:text-blue-700"
      >
        See Shows
      </a>
    </main>
  );
}
