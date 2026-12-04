
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative min-h-[600px] md:min-h-[680px] flex items-center justify-center overflow-hidden bg-cover bg-center px-5 py-20"
      style={{
        backgroundImage: `
          linear-gradient(
            120deg,
            rgba(5, 15, 40, 0.92),
            rgba(10, 35, 75, 0.72),
            rgba(5, 15, 40, 0.85)
          ),
          url("/event-hero.jpg")
        `,
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl text-center text-white">

        {/* Top Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-cyan-100 shadow-lg backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          Discover • Connect • Celebrate
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-7xl">
          Discover Amazing
          <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
            Events Around You
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-200 sm:text-lg md:text-xl">
          Explore exciting events, connect with amazing people,
          and create unforgettable experiences.
          Your next great memory starts here!
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <Link
            href="/events"
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 font-bold text-white shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-400 sm:w-auto"
          >
            Explore Events
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="/create-event"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-gray-900 sm:w-auto"
          >
            <span>+</span>
            Create Event
          </Link>

        </div>

        {/* Bottom Highlights */}
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/20 pt-8">

          <div>
            <h3 className="text-xl font-bold text-cyan-300 sm:text-2xl">
              Explore
            </h3>
            <p className="mt-2 text-xs text-gray-300 sm:text-sm">
              Amazing Events
            </p>
          </div>

          <div className="border-x border-white/20">
            <h3 className="text-xl font-bold text-cyan-300 sm:text-2xl">
              Connect
            </h3>
            <p className="mt-2 text-xs text-gray-300 sm:text-sm">
              Meet New People
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-cyan-300 sm:text-2xl">
              Celebrate
            </h3>
            <p className="mt-2 text-xs text-gray-300 sm:text-sm">
              Make Memories
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

