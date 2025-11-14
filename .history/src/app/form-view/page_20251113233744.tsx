"use client"

import Nav from "../components/nav-bar";

import { usePathname } from "next/navigation";
import {JobCard} from "../components/job-card";

export default function FormView() {
    const pathName = usePathname();

    return (<div>
        <Nav currentPage={pathName}></Nav>
        <p>FormView Page</p>
    </div>)
}