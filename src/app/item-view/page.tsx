"use client"

import { usePathname } from "next/navigation";
import Nav from "../components/nav-bar";
import { useState } from "react";
import "../../../css/itemPage.css";

export default function ItemView() {
    const pathName = usePathname();
    const [activeStatus, setActiveStatus] = useState(""); // track which button is active

    return (
        <>
            <Nav currentPage={pathName} />
            <div className="item_Page">
                <div className="input_wrapper">

                    <div className="wrapper_text">
                        <p>Title:</p>
                    </div>

                    <div className="input_container">
                        <input type="text" placeholder="Enter title..." className="text_input" />
                    </div>

                    <div className="wrapper_text">
                        <p>Description:</p>
                    </div>

                    <div className="input_container">
                        <input type="text" placeholder="Enter description..." className="text_input" />
                    </div>

                    <div className="wrapper_text">
                        <p>Status:</p>
                    </div>

                    <div className="status_row">
                        <input type="text" placeholder="Enter status..." className="text_input status_box" />
                        <div className="status_buttons">
                            <button
                                className={`status_btn green ${activeStatus === "green" ? "active" : ""}`}
                                onClick={() => setActiveStatus("green")}
                            >
                            </button>
                            <button
                                className={`status_btn yellow ${activeStatus === "yellow" ? "active" : ""}`}
                                onClick={() => setActiveStatus("yellow")}
                            >
                            </button>
                            <button
                                className={`status_btn red ${activeStatus === "red" ? "active" : ""}`}
                                onClick={() => setActiveStatus("red")}
                            >
                            </button>
                        </div>
                    </div>

                    <div className="add_button">
                        <button className="add_button_itself"> Add
                        </button>
                    </div>

                </div>
            </div>
        </>
    )
}
