"use client"

import Nav from "../components/nav-bar";
import Footer from "../components/footer";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function FormView() {
    const pathName = usePathname();

    const [results, setResults] = useState([]);
    const [searchTerms, setSearchTerms] = useState("");

    async function handleSearch() {
        const response = await fetch(`/api/search?query=${searchTerms}`);
        const data = await response.json();
        setResults(data.results || []);
    }

    return (<div>
        <Nav currentPage={pathName}></Nav>
        <div className="page-container">
            <div className="panel-container">
                <div className="panel">
                    <h2 className="text-white text-4xl font-bold">Search for Internships</h2>
                    <div className="search-bar">
                        <button
                            className="rounded border border-white/40 px-3 py-1 hover:bg-white/10 text-black"
                            onClick={handleSearch}>
                            Search
                        </button>
                        <input type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Search"
                            value={searchTerms}
                            onChange={(e) => setSearchTerms(e.target.value)}/>
                    </div>

                    <div className="text-white mt-6 w-full">
                        {results.slice(0, 3).map((job, index) => (
                        <div key={index} className="p-4 mb-4 bg-gray-800 rounded-lg">
                            <h3 className="text-xl font-bold">{job.title}</h3>
                            <p className="text-sm text-gray-300">{job.company?.display_name}</p>
                            <p className="text-sm text-gray-400">{job.location?.display_name}</p>
                            <p className="mt-2 text-gray-200 line-clamp-3">{job.description}</p>
                            <a
                            href={job.redirect_url}
                            target="_blank"
                            className="text-blue-400 underline mt-2 inline-block"
                            >
                            View Job
                            </a>
                        </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>)
}