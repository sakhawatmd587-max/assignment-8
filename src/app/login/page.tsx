"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveUserEmail } from "@/lib/utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    saveUserEmail(email.trim().toLowerCase());
    router.push("/events");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-5">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow"
      >
        <h1 className="text-center text-3xl font-bold text-gray-900">
          Login
        </h1>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full rounded-lg border p-3 text-gray-900"
          required
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 text-white"
        >
          Continue
        </button>
      </form>
    </main>
  );
}
