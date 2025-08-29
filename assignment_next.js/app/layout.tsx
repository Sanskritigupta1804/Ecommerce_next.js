import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Turbo Concerts',
  description: 'Concert booking platform demo',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="container mx-auto p-6">{children}</body>
    </html>
  )
}
