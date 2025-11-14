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
        <div className="flex flex-col gap-6 mt-6">
            <div className="flex justify-between items-center w-full">
                <h1 className="text-2xl font-bold text-gray-900">Internship Finder</h1>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Logout</button>
            </div>


            <div className="flex justify0between items-center w-full">
                <h2 className="text-lg font-medium text-gray-800">Internship Tracker</h2>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">Add New Application</button>
            </div>

            <div className="flex flex-wrap gap-4 w-full">
  {jobMonitor.map((job, index) => (
    <JobCard
      key={index}
      title={job.title}
      company={job.company}
      description={job.description}
      status={job.status}
    />
  ))}
</div>

            </div>

        </div>




        </div>

    );
};