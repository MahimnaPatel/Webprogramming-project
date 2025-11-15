"use client";

import Nav from "./components/nav-bar";
import Link from "next/link";
import Footer from "./components/footer";
import "../../css/splash.css";
import { usePathname } from "next/navigation";

export default function Home() {
  const pathName = usePathname();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white">
      <Nav currentPage={pathName} />

      <main className="splash-container">
        <section className="splash-square">
          <h1 className="splash-title">Athens/UGA Opportunity Tracker</h1>

          <p className="splash-text">
            Discover and track local <strong>jobs, internships</strong>, and{" "}
            <strong>volunteer opportunities</strong> tailored to your skills. Paste
            your resume or select skills — our app finds matches and helps you stay
            organized with applications, interviews, and offers.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/unauthenticated" className="splash-button">
              Login to Continue
            </Link>
            <Link
              href="/form-view"
              className="splash-button secondary-button"
            >
              Sign Up
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
