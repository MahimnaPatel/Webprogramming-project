"use client"

import { usePathname } from "next/navigation";
import Nav from "../components/nav-bar";
import "../../../css/itemPage.css";

export default function ItemView() {
    const pathName = usePathname();

    return (<>
    <Nav currentPage={pathName}></Nav>
    <div className = "item_Page">
        <p>ItemView Page</p>
    </div></>)
}
