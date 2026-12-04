
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { deleteEvent, getMyEvents } from "@/lib/api";
import { getUserEmail } from "@/lib/utils";
import EventForm from "@/components/EventForm";
import type { Event } from "@/types/events";

export default function ManageEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [editing, setEditing] = useState<Event | null>(null);
  const [error, setError] = useState("");
  const router = useRouter();

  async function loadEvents() {
    const email = getUserEmail();

    if (!email) {
      router.push("/login");
      return;
    }

    try {
      const data = await getMyEvents(email);
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed");
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      await deleteEvent(id);
      setEvents((previous) =>
        previous.filter((event) => event._id !== id)
      );
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  if (editing) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-12">
        <h1 className="mb-6 text-3xl font-bold text-gray-900">
          Update Event
        </h1>

        <EventForm event={editing} />

        <button
          onClick={() => setEditing(null)}
          className="mt-4 rounded-lg border px-5 py-2"
        >
          Cancel
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-12">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">
        Manage My Events
      </h1>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      {events.length === 0 && (
        <p className="text-gray-600">No events created yet.</p>
      )}

      <div className="space-y-4">
        {events.map((event) => (
          <div
            key={event._id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-white p-5"
          >
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {event.title}
              </h2>
              <p className="text-gray-500">{event.location}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setEditing(event)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-white"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(event._id)}
                className="rounded-lg bg-red-600 px-4 py-2 text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
