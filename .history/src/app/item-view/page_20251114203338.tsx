"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Nav from "../components/nav-bar";

type StatusValue = "applied" | "accepted" | "rejected" | "";
type Item = {
  title: string;
  company: string;
  description: string;
  status: StatusValue;
  image: string;
};

const getColorForStatus = (status: StatusValue) => {
  if (status === "accepted") return "#22c55e";
  if (status === "rejected") return "#ef4444";
  if (status === "applied") return "#facc15";
  return "#9ca3af";
};

const staticItems: Item[] = [
  {
    title: "UX Design Intern",
    company: "Arcadia Labs",
    description: "Support the design team with mockups and user testing.",
    status: "applied",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=60",
  },
  {
    title: "Marketing Associate",
    company: "Summit Ventures",
    description: "Coordinate campus marketing campaigns for a fintech startup.",
    status: "accepted",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=60",
  },
  {
    title: "Community Coordinator",
    company: "Athens Cares",
    description: "Plan nonprofit outreach events and manage volunteers.",
    status: "rejected",
    image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=600&q=60",
  },
];

const blankForm: Item = {
  title: "",
  company: "",
  description: "",
  status: "",
  image: "",
};

export default function FormView() {
  const pathName = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [items, setItems] = useState<Item[]>(staticItems);
  const [formData, setFormData] = useState<Item>(blankForm);

  const updateField =
    (field: keyof Item) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isLoggedIn) return;

    if (!formData.title.trim() || !formData.company.trim() || !formData.image.trim()) {
      return;
    }

    setItems((prev) => [...prev, { ...formData }]);
    setFormData(blankForm);
  };

  return (
    <div className="min-h-screen w-full bg-blue-50 p-6">
      <Nav
        currentPage={pathName}
        isLoggedIn={isLoggedIn}
        onLogout={() => setIsLoggedIn(false)}
      />

      {isLoggedIn ? (
        <div className="flex flex-col gap-6 mt-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Internship Finder</h1>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              onClick={() => setIsLoggedIn(false)}
            >
              Logout
            </button>
          </div>

          <form
            className="flex flex-col gap-4 bg-white rounded-xl shadow-sm p-6"
            onSubmit={handleSubmit}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-800">New Application</h2>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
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
                  value={formData.title}
                  onChange={updateField("title")}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
                  placeholder="Acme Corp"
                  value={formData.company}
                  onChange={updateField("company")}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200 text-gray-700"
                  value={formData.status}
                  onChange={updateField("status")}
                >
                  <option value="">Select status</option>
                  <option value="applied">Applied</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
                  placeholder="https://example.com/internship.jpg"
                  value={formData.image}
                  onChange={updateField("image")}
                />
              </div>

              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
                  placeholder="Write short details about the role..."
                  value={formData.description}
                  onChange={updateField("description")}
                />
              </div>
            </div>
          </form>

          <div className="flex flex-wrap gap-4">
            {items.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="flex flex-col bg-white shadow-sm rounded-xl overflow-hidden w-[300px]"
              >
                <div className="relative h-36 w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-4 h-[200px]">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                        <p className="text-sm text-gray-500">{item.company}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-700 uppercase">
                        <span
                          className="inline-block w-3 h-3 rounded-full"
                          style={{ backgroundColor: getColorForStatus(item.status) }}
                        />
                        <span>{item.status || "Pending"}</span>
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
              </div>
            ))}
            {items.length === 0 && (
              <p className="text-gray-500 text-sm">No applications yet. Add one above!</p>
            )}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 mt-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-900">You are logged out</h2>
          <p className="text-gray-600 max-w-md">
            Log in to review your saved opportunities, add new applications, or update their status.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/unauthenticated"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Go to Login
            </Link>
            <button
              className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
              onClick={() => setIsLoggedIn(true)}
            >
              View Demo Board
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
