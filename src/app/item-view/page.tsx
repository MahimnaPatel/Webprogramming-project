"use client";

import { FormEvent, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Nav from "../components/nav-bar";

type StatusValue = "applied" | "accepted" | "rejected" | "";
type Item = {
  _id?: string;
  email?: string;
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

const bulldogImagePath = "/images/bulldog_glasses_red.jpg";

const blankForm: Item = {
  title: "",
  company: "",
  description: "",
  status: "",
  image: bulldogImagePath,
};

export default function FormView() {
  const pathName = usePathname();
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Item>(blankForm);


  useEffect(() => {
    if (!session?.user?.email) return;

    const loadItems = async () => {
      try {
        const res = await fetch(`/api/items?email=${session.user.email}`);
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Error loading items:", err);
      }
      setLoading(false);
    };

    loadItems();
  }, [session]);

  const updateField =
    (field: keyof Item) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
    };

const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  if (!isLoggedIn || !session?.user?.email) return;

  if (!formData.title.trim() || !formData.company.trim()) {
    return;
  }

  try {
    const res = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: session.user.email,
        title: formData.title,
        company: formData.company,
        description: formData.description,
        status: formData.status,
        image: formData.image,
      }),
    });

    const newItem = await res.json();

    setItems((prev) => [...prev, newItem]);

    setFormData(blankForm);
  } catch (err) {
    console.error("Error Couldn't Add Job:", err);
  }
};


  return (
    <div className="min-h-screen w-full bg-blue-50 p-6">
      <Nav currentPage={pathName} />

      {isLoggedIn ? (
        <div className="flex flex-col gap-6 mt-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Internship Finder</h1>
            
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
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Frontend Developer"
                  value={formData.title}
                  onChange={updateField("title")}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Acme Corp"
                  value={formData.company}
                  onChange={updateField("company")}
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  className="border border-gray-300 rounded-lg px-3 py-2"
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
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="/images/bulldog_glasses_red.jpg"
                  value={formData.image}
                  onChange={updateField("image")}
                />
              </div>

              <div className="flex flex-col md:col-span-2">
                <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Write short details about the role..."
                  value={formData.description}
                  onChange={updateField("description")}
                />
              </div>
            </div>
          </form>

          {loading ? (
            <p className="text-gray-600">Loading your applications…</p>
          ) : (
            <div className="flex flex-wrap gap-4">
              {items.length === 0 ? (
                <p className="text-gray-500 text-sm">No applications found.</p>
              ) : (
                items.map((item, index) => (
                  <div
                    key={item._id || index}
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
                        onClick={async () => {
                          if (!item._id) return;
                        
                          try {
                            await fetch(`/api/items/delete?id=${item._id}`, {
                              method: "DELETE",
                            });
                            setItems((prev) => prev.filter((it) => it._id !== item._id));
                          } catch (err) {
                            console.error("Can't Delete Item:", err);
                          }
                        }}
                      >
                        Delete
                    </button>

                    <button
                      className="self-start px-3 py-1 text-xs font-medium text-red-600"
                      onClick={async () => {
                        const newTitle = prompt("New title:", item.title);
                        if (newTitle === null) return;
                        const newCompany = prompt("New company:", item.company);
                        if (newCompany === null) return;
                        const newDescription = prompt("New description:", item.description);
                        if (newDescription === null) return;
                        const newStatus = prompt(
                          "New status (applied, accepted, rejected):",
                          item.status
                        );
                        if (newStatus === null) return;
                        const newImage = prompt("New image URL:", item.image);
                        if (newImage === null) return;
                        const res = await fetch(`/api/items/update?id=${item._id}`, {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            title: newTitle,
                            company: newCompany,
                            description: newDescription,
                            status: newStatus,
                            image: newImage,
                          }),
                        });
                        const data = await res.json();
                        setItems((prev) =>
                          prev.map((i) => (i._id === item._id ? data.item : i))
                        );
                      }}
                    >
                      Edit
                    </button>


                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 mt-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-900">You are logged out</h2>
          <p className="text-gray-600 max-w-md">
            Log in to review your saved opportunities or add new ones.
          </p>
          <Link
            href="/login"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Go to Login
          </Link>
        </div>
      )}
    </div>
  );
}
