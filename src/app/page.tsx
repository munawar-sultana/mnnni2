// src/app/page.tsx
export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white text-center p-6">
      <h1 className="text-5xl font-extrabold text-green-600 mb-4">
        GoLink
      </h1>
      <p className="text-lg text-gray-700 max-w-xl">
        Welcome to GoLink — your simple and smart way to stay connected.  
        Share, explore, and connect with the world in just one click.
      </p>
      <button className="mt-6 px-6 py-3 bg-green-500 text-white rounded-xl shadow hover:bg-green-600">
        Get Started
      </button>
    </main>
  );
}
