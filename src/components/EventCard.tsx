import Link from "next/link";
import type { Event } from "@/types/events";

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm hover:shadow-lg transition">
      <img
        src={event.thumbnail || "/event-default.jpg"}
        alt={event.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <span className="text-sm font-semibold text-blue-600">
          {event.type}
        </span>

        <h2 className="mt-2 text-xl font-bold text-gray-900">
          {event.title}
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          {event.location}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          {new Date(event.eventDate).toLocaleDateString()}
        </p>

        <p className="mt-3 text-gray-600 line-clamp-2">
          {event.description}
        </p>

        <Link
          href={`/events/${event._id}`}
          className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
