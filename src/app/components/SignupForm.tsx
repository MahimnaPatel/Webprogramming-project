"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const SignupForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const username = formData.get("username") as string | null;
    const email = formData.get("email") as string | null;
    const password = formData.get("password") as string | null;

    if (!username || !email || !password) {
      setError("All fields are required");
      return;
    }

    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setError(data.message || "Signup failed");
      return;
    }

    router.push("/login");
  }

  return (
    <div className="loginPanelContainer">
      <form onSubmit={handleSubmit} className="logInPanel">
        <h1 className="text-white text-xl pb-6">Signup</h1>

        <div className="loginTextBoxContainer">
          <label htmlFor="username" className="text-white">Username:</label>
          <input
            type="text"
            name="username"
            id="username"
            required
            className="bg-[#424242] text-white px-2 py-1 rounded"
          />
        </div>

        <div className="loginTextBoxContainer">
          <label htmlFor="email" className="text-white">Email:</label>
          <input
            type="email"
            name="email"
            id="email"
            required
            className="bg-[#424242] text-white px-2 py-1 rounded"
          />
        </div>

        <div className="loginTextBoxContainer">
          <label htmlFor="password" className="text-white">Password:</label>
          <input
            type="password"
            name="password"
            id="password"
            required
            className="bg-[#424242] text-white px-2 py-1 rounded"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
        >
          Signup
        </button>

        {error && <p className="text-red-400 pt-2">{error}</p>}

        <p className="text-white pt-4">
          Already have an account?
          <Link href="/login" className="mx-2 underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignupForm;
