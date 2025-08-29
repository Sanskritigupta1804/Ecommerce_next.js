import ConcertCard from '../components/ConcertCard'  

async function getConcerts() {
  const res = await fetch('https://turbo-concert.onrender.com/api/concerts', {
    next: { revalidate: 60 }
  })
  return res.json()
}

export default async function ConcertsPage() {
  const concerts = await getConcerts()
  console.log(concerts);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Concerts (ISR)</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {concerts.map((c: any) => (
          <ConcertCard key={c.id} concert={c} />
        ))}
      </div>
    </div>
  )
}
