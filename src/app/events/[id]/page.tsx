
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getEventById, joinEvent } from "@/lib/api";
import { getUserEmail } from "@/lib/utils";
import type { Event } from "@/types/events";

export default function EventDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getEventById(id)
      .then(setEvent)
      .catch((err) => setMessage(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleJoin() {
    const email = getUserEmail();

    if (!email) {
      setMessage("Please login first.");
      return;
    }

    try {
      await joinEvent(id, email);
      setMessage("Successfully joined the event!");
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Join failed"
      );
    }
  }

  if (loading) return <p className="p-10">Loading...</p>;

  if (!event) {
    return <p className="p-10 text-red-600">
      {message || "Event not found"}
    </p>;
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-12">
      <img
        src={event.thumbnail}
        alt={event.title}
        className="h-80 w-full rounded-xl object-cover"
      />

      <span className="mt-6 inline-block text-blue-600">
        {event.type}
      </span>

      <h1 className="mt-2 text-4xl font-bold text-gray-900">
        {event.title}
      </h1>

      <p className="mt-4 text-gray-600">
        {event.description}
      </p>

      <div className="mt-6 space-y-2 text-gray-700">
        <p>Location: {event.location}</p>
        <p>
          Date: {new Date(event.eventDate).toLocaleString()}
        </p>
        <p>Organizer: {event.creatorEmail}</p>
      </div>

      <button
        onClick={handleJoin}
        className="mt-8 rounded-lg bg-blue-600 px-8 py-3 text-white"
      >
        Join Event
      </button>

      {message && (
        <p className="mt-4 text-blue-600">{message}</p>
      )}
    </main>
  );
}
