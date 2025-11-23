"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { doCredentialLogin } from "../../actions";

const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const result = await doCredentialLogin(formData);

    if (!result.success) {
      setError("Invalid email or password");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <div className="loginPanelContainer">
      <form onSubmit={onSubmit} className="logInPanel">
        <h1 className="text-white text-xl pb-6">Log In</h1>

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
          Enter
        </button>

        {error && <p className="text-red-400 pt-2">{error}</p>}

        <p className="text-white pt-4">
          Don&apos;t you have an account?
          <Link href="/signup" className="mx-2 underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
