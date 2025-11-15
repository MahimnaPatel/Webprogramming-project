import Link from "next/link";

type CurrentPage = {
  currentPage : string;
}

type Page = {
  visibleName: string;
  link: string;
};

const pages: Page[] = [
  { visibleName: "Home", link: "/" },
  { visibleName: "Login", link: "/unauthenticated" },
  { visibleName: "Item View", link: "/item-view" },
  { visibleName: "Form View", link: "/form-view" },
];

export default function Nav({ currentPage }: CurrentPage) {
  return (
    <nav>
      <ul>
        {pages.filter((page) => page.link.toLowerCase() !== currentPage.toLowerCase())
          .map((page) => (
            <li key={page.visibleName}>
              <Link href={page.link}>{page.visibleName}</Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
