"use client"

import Nav from "../components/nav-bar";
import Footer from "../components/footer";
import { usePathname } from "next/navigation";

export default function FormView() {
    const pathName = usePathname();

    return (<div>
        <Nav currentPage={pathName}></Nav>
        <p>FormView Page</p>
    </div>)
}