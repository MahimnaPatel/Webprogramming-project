"use client";

import { signIn, signOut } from "next-auth/react";

export async function doLogout() {
  await signOut({ redirect: true, callbackUrl: "/" });
}

export async function doCredentialLogin(formData: FormData) {
  const email = formData.get("email") as string | null;
  const password = formData.get("password") as string | null;

  if (!email || !password) {
    return { success: false, error: "Missing fields" };
  }

  const result = await signIn("credentials", {
    email,
    password,
    redirect: false,
  });

  if (result && result.error) {
    return { success: false, error: result.error };
  }

  return { success: true };
}
