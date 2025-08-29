export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold">🎵 Turbo Concerts</h1>
      <p className="mt-2 text-lg">Browse concerts and artists</p>
      <div className="mt-4 space-x-4">
        <a href="/concerts" className="text-blue-500 underline">Concerts</a>
        <a href="/artists/1" className="text-blue-500 underline">Artist 1</a>
      </div>
    </div>
  )
}
