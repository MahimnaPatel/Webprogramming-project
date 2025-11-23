"use client";

import Nav from "./components/nav-bar";
import "../../css/splash.css";
import Link from "next/link";
import Footer from "./components/footer";



import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
export default function Home() {
    const pathName = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;
   


    return (
      <div className="splash-container">
         <Nav currentPage={pathName} />
        <div className="splash-square">
          <h1 className="splash-title">Athens/UGA Opportunity Tracker</h1>

          <p className="splash-text">
            Discover and track local <strong>jobs, internships</strong>, and{" "}
            <strong>volunteer opportunities</strong> tailored to your skills.
            Paste your resume or select skills — our app finds matches and helps
            you stay organized with applications, interviews, and offers.
          </p>

          <button type="button" onClick={() => router.push(isLoggedIn ? "/item-view" : "/login")} className="splash-button">
            Get Started
          </button>
        </div>
          <Footer />
      </div>
    );
}
