import ConcertCard from '../../components/ConcertCard'

async function getConcert(id: string) {
  const res = await fetch(`https://turbo-concert.onrender.com/api/concerts/${id}`, {
    cache: 'no-store'
  })
  return res.json()
}

export default async function ConcertDetail({ params }: { params: { id: string } }) {
  const concert = await getConcert(params.id)
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Concert Detail (SSR)</h1>
      <ConcertCard concert={concert} />
      <a href={`/concerts/${concert.id}/checkout`} className="mt-4 inline-block text-blue-500 underline">Checkout</a>
    </div>
  )
}
