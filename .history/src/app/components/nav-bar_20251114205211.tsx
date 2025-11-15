"use client";

import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "../../../AuthContext";

type NavProps = {
  currentPage: string;
};

type Page = {
  label: string;
  href: string;
  requiresLogin?: boolean;
};

const pages: Page[] = [
  { label: "Home", href: "/" },
  { label: "Item View", href: "/item-view", requiresLogin: true },
  { label: "Form View", href: "/form-view" },
];

export default function Nav({ currentPage }: NavProps) {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  const router = useRouter();

  const visiblePages = pages.filter((page) => {
    if (page.requiresLogin && !isLoggedIn) return false;
    return page.href.toLowerCase() !== currentPage.toLowerCase();
  });

  const handleLogout = () => {
    setIsLoggedIn(false);
    router.push("/unauthenticated");
  };

  return (
    <header className="w-full bg-slate-900 text-white shadow-sm">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/bulldog_glasses_red.jpg"
            alt="Opportunity Tracker Logo"
            width={40}
            height={40}
            className="rounded-full object-cover"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold">Opportunity Tracker</span>
            <span className="text-xs text-blue-200">Athens / UGA</span>
          </div>
        </Link>

        <ul className="flex flex-wrap items-center gap-4 text-sm font-medium">
          {visiblePages.map((page) => (
            <li key={page.label}>
              <Link
                href={page.href}
                className="rounded-md px-3 py-2 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 text-sm font-semibold">
          {isLoggedIn ? (
            <>
              <span className="text-white/70">Signed in</span>
              <button
                onClick={handleLogout}
                className="rounded-md bg-red-500 px-4 py-2 hover:bg-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/unauthenticated"
                className="rounded-md border border-white/30 px-4 py-2 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Login
              </Link>
              <Link
                href="/form-view"
                className="rounded-md bg-blue-500 px-4 py-2 hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
