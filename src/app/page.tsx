"use client";

import Nav from "./components/nav-bar";

import { usePathname } from "next/navigation";

export default function Home() {
    const pathName = usePathname();

    return (
    <div>
        <Nav currentPage={pathName}></Nav>
        <p>yo wassup you're on the home page</p>
    </div>)
}