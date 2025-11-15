"use client";

import Link from "next/link";
import Image from "next/image";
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

  const filteredPages = pages.filter((page) => {
    if (page.requiresLogin && !isLoggedIn) return false;
    return page.href.toLowerCase() !== currentPage.toLowerCase();
  });

  const handleLogout = () => {
    setIsLoggedIn(false);
    router.push("/unauthenticated");
  };

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 text-sm text-slate-700">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <Image
            src="/images/bulldog_glasses_red.jpg"
            alt="Opportunity Tracker logo"
            width={32}
            height={32}
            className="rounded-full"
            priority
          />
          <span>Opportunity Tracker</span>
        </Link>

        <ul className="flex items-center gap-4">
          {filteredPages.map((page) => (
            <li key={page.label}>
              <Link
                href={page.href}
                className="px-2 py-1 text-slate-600 hover:text-slate-900"
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="rounded border border-slate-300 px-3 py-1 text-slate-700 hover:bg-slate-100"
          >
            Logout
          </button>
        ) : (
          <Link
            href="/unauthenticated"
            className="rounded border border-slate-300 px-3 py-1 text-slate-700 hover:bg-slate-100"
          >
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}
