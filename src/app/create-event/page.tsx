
import EventForm from "@/components/EventForm";
import router from "next/dist/shared/lib/router/router";

export default function CreateEventPage() {

  
  return (
    <main className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-6 text-3xl font-bold text-gray-900">
          Create New Event
        </h1>
     
        <EventForm />
       
      </div>
    </main>
  );
}
