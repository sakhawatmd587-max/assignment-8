
import Hero from "@/components/Hero";
import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="mx-auto max-w-7xl px-5 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Manage Your Events Easily
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          Create your own events, explore upcoming events
          and join the events you love.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/events"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            Browse Events
          </Link>

          <Link
            href="/create-event"
            className="rounded-lg border border-blue-600 px-6 py-3 text-blue-600"
          >
            Create Event
          </Link>
        </div>
      </section>
    </main>
  );
}
