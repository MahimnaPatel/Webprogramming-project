"use client";

<<<<<<< HEAD
import { usePathname } from "next/navigation";
import Nav from "../components/nav-bar";
import Footer from "../components/footer";
import { useState } from "react";
import "../../../css/itemPage.css";
import "../../../css/formView.css";

export default function ItemView() {
    const pathName = usePathname();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [activeStatus, setActiveStatus] = useState("");
    const [blocks, setBlocks] = useState<
        { title: string; description: string; status: string; color: string }[]
    >([]);

    const addBlock = () => {
        if (!title) return;
        setBlocks([
            ...blocks,
            {
                title,
                description,
                status,
                color: activeStatus,
            },
        ]);
        setTitle("");
        setDescription("");
        setStatus("");
        setActiveStatus("");
    };

    const getColorHex = (color: string) => {
        switch (color) {
            case "green":
                return "#28a745";
            case "yellow":
                return "#ffc107";
            case "red":
                return "#dc3545";
            default:
                return "#ffffff";
        }
    };

    return (
        <div className="page-container">

            <Nav currentPage={pathName} />

            <div className="page-content">
                <div className="item_Page">
                    <div className="input_wrapper">

                        <div className="wrapper_text"><p>Title:</p></div>
                        <div className="input_container">
                            <input
                                type="text"
                                placeholder="Enter title..."
                                className="text_input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        <div className="wrapper_text"><p>Description:</p></div>
                        <div className="input_container">
                            <input
                                type="text"
                                placeholder="Enter description..."
                                className="text_input"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="wrapper_text"><p>Status:</p></div>
                        <div className="status_row">
                            <input
                                type="text"
                                placeholder="Enter status..."
                                className="text_input status_box"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            />
                            <div className="status_buttons">
                                <button
                                    className={`status_btn green ${activeStatus === "green" ? "active" : ""}`}
                                    onClick={() => setActiveStatus("green")}
                                ></button>
                                <button
                                    className={`status_btn yellow ${activeStatus === "yellow" ? "active" : ""}`}
                                    onClick={() => setActiveStatus("yellow")}
                                ></button>
                                <button
                                    className={`status_btn red ${activeStatus === "red" ? "active" : ""}`}
                                    onClick={() => setActiveStatus("red")}
                                ></button>
                            </div>
                        </div>

                        <div className="add_button">
                            <button className="add_button_itself" onClick={addBlock}>
                                Add
                            </button>
                        </div>
                    </div>

                    <div className="squares_container">
                        {blocks.map((block, index) => (
                            <div className="square" key={index}>
                                <p className="square_title">{block.title}</p>
                                <hr className="square_hr" />
                                <p className="square_description">{block.description}</p>
                                <p style={{ color: getColorHex(block.color) }}>{block.status}</p>
                                <button
                                    className="delete_button"
                                    onClick={() => {
                                        setBlocks(blocks.filter((_, i) => i !== index));
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />

        </div>
    );
=======
import { useState } from "react";
import Nav from "../components/nav-bar";
import { usePathname } from "next/navigation";

type Item = {
  title: string;
  company: string;
  description: string;
  status: string;
  color: string;
};

export default function ItemView() {
  const pathName = usePathname();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [statusChoice, setStatusChoice] = useState("");
  const [items, setItems] = useState<Item[]>([]);

  const addItem = () => {
    if (!title || !company || !statusChoice) return;

    let color = "";
    if (statusChoice === "accepted") color = "green";
    if (statusChoice === "applied") color = "yellow";
    if (statusChoice === "rejected") color = "red";

    const newItem: Item = {
      title: title,
      company: company,
      description: description,
      status: statusChoice,
      color: color,
    };

    setItems([...items, newItem]);

    setTitle("");
    setCompany("");
    setDescription("");
    setStatusChoice("");
  };

  const deleteItem = (index: number) => {
    setItems(items.filter((_, currentIndex) => currentIndex !== index));
  };

  const getColorHex = (color: string) => {
    if (color === "green") return "#66bb6a";
    if (color === "yellow") return "#f1c40f";
    if (color === "red") return "#ef5350";
    return "#9ca3af";
  };

  return (
    <div className="min-h-screen w-full bg-blue-50 p-6">
      <Nav currentPage={pathName} />

      <div className="flex flex-col gap-6 mt-6">
        <div className="flex justify-between items-center w-full">
          <h1 className="text-2xl font-bold text-gray-900">Application Builder</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Logout</button>
        </div>

        <div className="flex flex-col gap-4 bg-white rounded-xl shadow-sm p-6">
          <input
            className="border border-gray-300 rounded-lg px-3 py-2"
            placeholder="Job title..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <input
            className="border border-gray-300 rounded-lg px-3 py-2"
            placeholder="Company name..."
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />

          <textarea
            className="border border-gray-300 rounded-lg px-3 py-2"
            placeholder="Description..."
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <select
            className="border border-gray-300 rounded-lg px-3 py-2"
            value={statusChoice}
            onChange={(event) => setStatusChoice(event.target.value)}
          >
            <option value="">Pick a status</option>
            <option value="accepted">Accepted</option>
            <option value="applied">Applied</option>
            <option value="rejected">Rejected</option>
          </select>

          <button
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
            onClick={addItem}
          >
            Add
          </button>
        </div>

        <div className="flex flex-wrap gap-4 w-full">
          {items.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="flex flex-col justify-between bg-white shadow-sm rounded-xl p-4 w-[300px] h-[240px]"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.company}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getColorHex(item.color) }}
                    />
                    <span className="text-sm text-gray-600 capitalize">
                      {item.status}
                    </span>
                  </div>
                </div>

                <div className="text-sm text-gray-600 mt-3 h-16 overflow-y-auto break-words">
                  {item.description || "No description provided."}
                </div>
              </div>

              <button
                className="self-start px-3 py-1 text-xs font-medium text-red-600"
                onClick={() => deleteItem(index)}
              >
                Delete
              </button>
            </div>
          ))}

          {items.length === 0 && (
            <p className="text-gray-500 text-sm">No items yet. Add one above!</p>
          )}
        </div>
      </div>
    </div>
  );
>>>>>>> 5f8f634 (made changes to combine item-view and form-view)
}
