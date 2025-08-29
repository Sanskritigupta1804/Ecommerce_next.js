interface Concert {
  id: number;
  title: string;
  date: string;
  venue: string;
}

export default function ConcertCard({ concert }: { concert: Concert }) {
  return (
    <div className="p-4 border rounded-xl shadow bg-green">
      <h2 className="font-bold">{concert.title}</h2>
      <p>{concert.date}</p>
      {/* <p className="text-sm text-gray-600">{concert.venue?.address as string}</p> */}
    </div>
  )
}
