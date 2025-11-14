"use client"

import Nav from "../components/nav-bar";

import { usePathname } from "next/navigation";
import {JobCard} from "../components/job-card";

export default function FormView() {
    const pathName = usePathname();

    const jobMonitor = [
     {
        title: "Frontend Developer",
        company: "Tech Corp",
        description: "Develop and maintain web applications.",
        status: "applied"
    },
    {
        title: "Backend Developer",
        company: "Data Solutions",
        description: "Build and optimize server-side logic.",
        status: "interview"
    },
    {
        title: "Full Stack Developer",
        company: "Web Innovations",
        description: "Work on both frontend and backend tasks.",
        status: "offer"
    },
    {
        title: "UI/UX Designer",
        company: "Creative Minds",
        description: "Design user-friendly interfaces.",
        status: "rejected"
    }
    ]
    return (
        <div className="min-h-screen w-full bg-blue-50 p-6">
        <Nav currentPage={pathName}></Nav>
        </div>

    );
};