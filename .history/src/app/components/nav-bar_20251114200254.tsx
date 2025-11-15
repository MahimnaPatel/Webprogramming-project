"use client";

import Link from "next/link";

type Page = {
  visibleName: string;
  link: string;
};

type NavProps = {
  currentPage: string;
  isLoggedIn?: boolean;
  onLogout?: () => void;
};

const pages: Page[] = [
  { visibleName: "Home", link: "/" },
  { visibleName: "Item View", link: "/item-view" },
  { visibleName: "Form View", link: "/form-view" },
];

export default function Nav({ currentPage, isLoggedIn = false, onLogout }: NavProps) {
  const filteredPages = pages.filter((page) => page.link.toLowerCase() !== currentPage.toLowerCase());

  return (
    <header className="w-full bg-slate-900 text-white shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 font-bold">
            OT
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold">Opportunity Tracker</span>
            <span className="text-xs text-blue-200">Athens / UGA</span>
          </div>
        </Link>

        <ul className="flex items-center gap-4 text-sm font-medium">
          {filteredPages.map((page) => (
            <li key={page.visibleName}>
              <Link
                href={page.link}
                className="rounded-md px-3 py-2 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {page.visibleName}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <button
              onClick={onLogout}
              className="rounded-md bg-red-500 px-4 py-2 text-sm font-semibold hover:bg-red-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/unauthenticated"
                className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Login
              </Link>
              <Link
                href="/form-view"
                className="rounded-md bg-blue-500 px-4 py-2 text-sm font-semibold hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
