//PPR
import ConcertCard from "../../../components/ConcertCard";

async function getArtist(id: string) {
  const res = await fetch(`https://turbo-concert.onrender.com/api/artists/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch artist shows");
  return res.json();
}

export default async function ArtistShowsPage({ params }: { params: { id: string } }) {
  const artist = await getArtist(params.id);

  return (
    <main className="container mx-auto px-4 py-6 space-y-6">
      
      <h1 className="text-2xl font-bold mb-4">{artist.name} Shows (PPR)</h1>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {artist.concerts?.length ? (
          artist.concerts.map((c: any) => (
            <ConcertCard key={c.id} concert={c} />
          ))
        ) : (
          <p className="text-gray-500">No shows available.</p>
        )}
      </div>
    </main>
  );
}
