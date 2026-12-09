import { Heart } from 'lucide-react'

export default function App() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 text-center">
      <Heart className="size-10 text-secondary" />
      <h1 className="text-4xl font-semibold">We're getting married</h1>
      <p className="text-base-content/70">Details coming soon.</p>
    </main>
  )
}
