"use client"

import Link from "next/link";
import { useContext } from "react";
import { AuthContext } from "../../../AuthContext";
import { useRouter } from "next/navigation";

type CurrentPage = {
  currentPage : string;
}

type Page = {
  visibleName: string;
  link: string;
  requiresLogin: boolean
};

const pages: Page[] = [
  { visibleName: "Home", link: "/", requiresLogin: false },
  { visibleName: "Item View", link: "/item-view", requiresLogin: true},
  { visibleName: "Form View", link: "/form-view", requiresLogin: true},
];

export default function Nav({ currentPage }: CurrentPage) {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  const router = useRouter();

  return (
    <nav>
      <ul>
        {pages
          .filter((page) => {
            if (page.requiresLogin && !isLoggedIn) { return false; }
            else { return true;} })
          .map((page) => (
            <li key={page.visibleName}>
              <Link href={page.link}
                  className={ page.link.toLowerCase() === currentPage.toLowerCase() ? "text-gray-400" : "text-black"}>
                {page.visibleName}
              </Link>
            </li>
        ))}

        <li>
          {isLoggedIn ? (
            <button onClick={() => {
              setIsLoggedIn(false)
              router.push("/unauthenticated");
            }} className="text-black">Log Out</button>
          ) : (
            <Link href="/unauthenticated">Login</Link>
          )}
        </li>
      </ul>
    </nav>
  );
}
