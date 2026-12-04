
"use client";

import { useEffect, useState } from "react";
import { getJoinedEvents } from "@/lib/api";
import { getUserEmail } from "@/lib/utils";
import EventCard from "@/components/EventCard";
import Loading from "@/components/Loading";
import type { Event } from "@/types/events";

export default function JoinedEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const email = getUserEmail();

    if (!email) {
      setError("Please login first.");
      setLoading(false);
      return;
    }

    getJoinedEvents(email)
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-12">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        My Joined Events
      </h1>

      {error && <p className="text-red-600">{error}</p>}

      {!error && events.length === 0 && (
        <p className="text-gray-600">
          You have not joined any events yet.
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </main>
  );
}
