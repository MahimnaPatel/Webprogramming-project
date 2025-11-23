"use client"

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

type CurrentPage = {
  currentPage: string;
};

type Page = {
  visibleName: string;
  link: string;
  requiresLogin: boolean;
};

const pages: Page[] = [
  { visibleName: "Home", link: "/", requiresLogin: false },
  { visibleName: "Item View", link: "/item-view", requiresLogin: true },
  { visibleName: "Search", link: "/form-view", requiresLogin: true },
];

export default function Nav({ currentPage }: CurrentPage) {
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  return (
    <nav className="w-full border-b border-slate-800 bg-slate-900 text-white">
      <ul className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 text-sm font-medium">
        <li className="nav-left text-lg font-semibold tracking-wide">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-base text-white shadow-md">
            OT
          </span>
          <span className="text-white">Opportunity Tracker</span>
        </li>

        <div className="nav-links">
          {pages
            .filter((page) => {
              if (page.requiresLogin && !isLoggedIn) { return false; }
              else { return true; }
            })
            .map((page) => (
              <li key={page.visibleName || page.link}>
                <Link
                  href={page.link}
                  className={
                    page.link.toLowerCase() === currentPage.toLowerCase()
                      ? "text-blue-300 font-semibold"
                      : "text-white hover:text-blue-200 px-3 py-1"}>
                  {page.visibleName}
                </Link>
              </li>
            ))}
        </div>

        <li className="nav-right">
          {isLoggedIn && (
            <span className="text-white mr-4">
              Welcome, {session?.user?.name || session?.user?.email}
            </span>
          )}
          {isLoggedIn ? (
            <button
              onClick={() => {
                signOut({ callbackUrl: "/" });
              }}
              className="rounded border border-white/40 px-3 py-1 hover:bg-white/10 text-white"
            >
              Log Out
            </button>
          ) : (
            <Link
              href="/login"
              className="rounded border border-white/40 px-3 py-1 hover:bg-white/10 text-white"
            >
              Login
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
