"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createEvent, updateEvent } from "@/lib/api";
import { getUserEmail } from "@/lib/utils";
import type { Event, EventFormData } from "@/types/events";

interface Props {
  event?: Event;
}

export default function EventForm({ event }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState<EventFormData>({
    title: event?.title || "",
    description: event?.description || "",
    type: event?.type || "",
    thumbnail: event?.thumbnail || "",
    location: event?.location || "",
    eventDate: event?.eventDate
      ? new Date(event.eventDate).toISOString().slice(0, 16)
      : "",
    creatorEmail: event?.creatorEmail || "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const email = getUserEmail();

      if (!email) {
        throw new Error("Please login first");
      }

      const data = {
        ...form,
        creatorEmail: email,
      };

      if (event?._id) {
        await updateEvent(event._id, data);
      } else {
        await createEvent(data);
      }

      router.push("/manage-events");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save event"
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Event Title"
        className={inputClass}
        required
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Event Description"
        className={inputClass}
        rows={4}
        required
      />

      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        className={inputClass}
        required
      >
        <option value="">Select Event Type</option>
        <option value="Technology">Technology</option>
        <option value="Education">Education</option>
        <option value="Sports">Sports</option>
        <option value="Business">Business</option>
        <option value="Social">Social</option>
        <option value="Other">Other</option>
      </select>

      <input
        name="thumbnail"
        value={form.thumbnail}
        onChange={handleChange}
        placeholder="Image URL"
        className={inputClass}
        required
      />

      <input
        name="location"
        value={form.location}
        onChange={handleChange}
        placeholder="Event Location"
        className={inputClass}
        required
      />

      <input
        type="datetime-local"
        name="eventDate"
        value={form.eventDate}
        onChange={handleChange}
        className={inputClass}
        required
      />

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading
          ? "Please wait..."
          : event
            ? "Update Event"
            : "Create Event"}
      </button>
    </form>
  );
}
