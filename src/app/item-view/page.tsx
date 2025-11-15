"use client";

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
}
