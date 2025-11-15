import Link from "next/link";

type NavProps = {
  currentPage: string;
  isLoggedIn?: boolean;
  onLogout?: () => void;
};

type Page = {
  visibleName: string;
  link: string;
};

const basePages: Page[] = [
  { visibleName: "Home", link: "/" },
  { visibleName: "Login", link: "/unauthenticated" },
  { visibleName: "Item View", link: "/item-view" },
  { visibleName: "Form View", link: "/form-view" },
];

export default function Nav({ currentPage, isLoggedIn = false, onLogout }: NavProps) {
  const visiblePages = basePages.filter((page) => {
    if (!isLoggedIn && page.link === "/item-view") {
      return false;
    }
    return page.link.toLowerCase() !== currentPage.toLowerCase();
  });

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-black px-4 py-3 text-white">
      <Link href="/" className="text-xl font-semibold">
        Opportunity Tracker
      </Link>

      <ul className="flex flex-wrap items-center gap-4">
        {visiblePages.map((page) => (
          <li key={page.visibleName}>
            <Link href={page.link}>{page.visibleName}</Link>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        {isLoggedIn ? (
          <button
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white"
            onClick={onLogout}
          >
            Logout
          </button>
        ) : (
          <>
            <Link href="/unauthenticated" className="text-sm font-medium">
              Login
            </Link>
            <Link
              href="/form-view"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
