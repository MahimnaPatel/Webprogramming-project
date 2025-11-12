"use client"

import { usePathname } from "next/navigation";
import Nav from "../components/nav-bar";

export default function ItemView() {
    const pathName = usePathname();

    return (<div>
        <Nav currentPage={pathName}></Nav>
        <p>ItemView Page</p>
    </div>)
}