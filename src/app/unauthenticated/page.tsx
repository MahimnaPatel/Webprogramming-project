"use client";

import Nav from "../components/nav-bar";
import Footer from "../components/footer";
import { usePathname } from "next/navigation";
import "../../../css/formView.css";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Unauthenticated() {
  const pathName = usePathname();
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  return (
    <div className="bg-black min-h-screen flex flex-col">
      <Nav currentPage={pathName} />

      <div className="flex flex-1 items-center justify-center px-4">
        <section className="loginPanelContainer">
          <div className="logInPanel">
            <h1 className="text-white text-xl pb-6">You are not logged in</h1>

            {isLoggedIn ? (
              <p className="text-white">You are already logged in.</p>
            ) : (
              <div className="flex flex-col gap-3 items-center">
                <Link
                  href="/login"
                  className="w-full text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
                >
                  Go to Login
                </Link>
                <Link
                  href="/signup"
                  className="w-full text-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
                >
                  Go to Signup
                </Link>
              </div>
            )}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
