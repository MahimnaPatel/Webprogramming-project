"use client"

import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "../../../AuthContext";
import { useRouter } from "next/navigation";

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
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  const router = useRouter();

  return (
    <nav className="w-full border-b border-slate-800 bg-slate-900 text-white">
      <ul className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 text-sm font-medium">
        <li className="flex items-center gap-3 text-lg font-semibold tracking-wide">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-base text-white shadow-md">
            OT
          </span>
          <span className="text-black">Opportunity Tracker</span>
        </li>

        <div className="flex items-center gap-5">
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
                      ? "text-gray"
                      : "text-black hover:text-blue-200"}>
                  {page.visibleName}
                </Link>
              </li>
            ))}
        </div>

        <li>
          {isLoggedIn ? (
            <button
              onClick={() => {
                setIsLoggedIn(false);
                router.push("/unauthenticated");
              }}
              className="rounded border border-white/40 px-3 py-1 hover:bg-white/10 text-black"
            >
              Log Out
            </button>
          ) : (
            <Link
              href="/unauthenticated"
              className="rounded border border-white/40 px-3 py-1 hover:bg-white/10 text-black"
            >
              Login
            </Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
