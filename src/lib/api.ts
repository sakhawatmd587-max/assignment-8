import type { Event, EventFormData } from "@/types/events";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const baseURL = API_URL.replace(/\/+$/, "");
  const path = endpoint.startsWith("/")
    ? endpoint
    : `/${endpoint}`;

  const response = await fetch(`${baseURL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    cache: "no-store",
  });

  const contentType = response.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
    throw new Error(
      `API returned non-JSON response. Status: ${response.status}. URL: ${baseURL}${path}`
    );
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data as T;
}

export const getEvents = () =>
  request<Event[]>("/events");

export const getEventById = (id: string) =>
  request<Event>(`/events/${id}`);

export const createEvent = (event: EventFormData) =>
  request("/events", {
    method: "POST",
    body: JSON.stringify(event),
  });

export const updateEvent = (
  id: string,
  event: Partial<EventFormData>
) =>
  request(`/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(event),
  });

export const deleteEvent = (id: string) =>
  request(`/events/${id}`, {
    method: "DELETE",
  });

export const getMyEvents = (email: string) =>
  request<Event[]>(`/my-events?email=${encodeURIComponent(email)}`);

export const getJoinedEvents = (email: string) =>
  request<Event[]>(`/joined-events?email=${encodeURIComponent(email)}`);

export const joinEvent = (id: string, userEmail: string) =>
  request(`/events/${id}/join`, {
    method: "POST",
    body: JSON.stringify({ userEmail }),
  });
