import Button from '@/components/Button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="z-10 max-w-5xl w-full items-center justify-center text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Welcome to Next.js!
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          You've successfully set up a Next.js project with TypeScript, Tailwind CSS, and modern development tools.
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="primary">
            Get Started
          </Button>
          <Button variant="secondary">
            Learn More
          </Button>
        </div>
      </div>
    </main>
  )
}