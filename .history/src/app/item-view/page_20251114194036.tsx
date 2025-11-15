"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Nav from "../components/nav-bar";

type StatusValue = "applied" | "accepted" | "rejected" | "";
type Item = {
  title: string;
  company: string;
  description: string;
  status: StatusValue;
  color: "green" | "yellow" | "red" | "";
};

const statusColorMap: Record<Exclude<StatusValue, "">, Item["color"]> = {
  applied: "yellow",
  accepted: "green",
  rejected: "red",
};

const colorHexMap: Record<Item["color"], string> = {
  green: "#22c55e",
  yellow: "#facc15",
  red: "#ef4444",
  "": "#9ca3af",
};

export default function FormView() {
  const pathName = usePathname();
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<StatusValue>("");
  const [color, setColor] = useState<Item["color"]>("");
  const [items, setItems] = useState<Item[]>([]);

  const handleStatusChange = (value: StatusValue) => {
    setStatus(value);
    setColor(value ? statusColorMap[value] : "");
  };

  const addItem = () => {
    if (!title.trim() || !company.trim()) return;
    setItems([...items, { title, company, description, status, color }]);
    setTitle("");
    setCompany("");
    setDescription("");
    handleStatusChange("");
  };

  return (
    <div className="min-h-screen w-full bg-blue-50 p-6">
      <Nav currentPage={pathName} />

      <div className="flex flex-col gap-6 mt-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Internship Finder</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Logout
          </button>
        </div>

        <div className="flex flex-col gap-4 bg-white rounded-xl shadow-sm p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">New Application</h2>
            <button
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              onClick={addItem}
            >
              Add
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
                placeholder="Frontend Developer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
                placeholder="Acme Corp"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200 text-gray-700"
                value={status}
                onChange={(e) => handleStatusChange(e.target.value as StatusValue)}
              >
                <option value="">Select status</option>
                <option value="applied">Applied</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="flex flex-col md:col-span-2">
              <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
              <input
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
                placeholder="Write short details about the role..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {items.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="flex flex-col justify-between bg-white shadow-sm rounded-xl p-4 w-[300px] h-[220px]"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-700">
                    <span
                      className="inline-block w-3 h-3 rounded-full"
                      style={{ backgroundColor: colorHexMap[item.color] }}
                    />
                    <span className="uppercase">{item.status || "Pending"}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {item.description || "No description provided."}
                </p>
              </div>
              <button
                className="self-start px-3 py-1 text-xs font-medium text-red-600"
                onClick={() => setItems(items.filter((_, i) => i !== index))}
              >
                Delete
              </button>
            </div>
          ))}
          {items.length === 0 && (
            <p className="text-gray-500 text-sm">No applications yet. Add one above!</p>
          )}
        </div>
      </div>
    </div>
  );
}
