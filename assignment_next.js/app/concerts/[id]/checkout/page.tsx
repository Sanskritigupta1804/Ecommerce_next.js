'use client'
import { useEffect, useState } from 'react'

export default function CheckoutPage({ params }: { params: { id: string } }) {
  const [concert, setConcert] = useState<any>(null)

  useEffect(() => {
    fetch(`https://turbo-concert.onrender.com/api/concerts/${params.id}`)
      .then(res => res.json())
      .then(setConcert)
  }, [params.id])

  if (!concert) return <p>Loading...</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Checkout (CSR)</h1>
      <p>You are booking: <strong>{concert.title}</strong></p>
      <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">Confirm Booking</button>
    </div>
  )
}
