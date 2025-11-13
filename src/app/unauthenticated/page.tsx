"use client";

import Nav from "../components/nav-bar";

import { usePathname } from "next/navigation";

export default function Unauthenicated() {
    const pathName = usePathname();

    return (<div className="bg-black">
        <Nav currentPage={pathName}></Nav>
        <section className="loginPanelContainer">
            <form method="POST" action="" className="logInPanel">

                <h2>Log In</h2>

                <div className="loginTextBoxContainer">
                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" name="username" required className="bg-[#424242]"/>
                </div>

                <div className="loginTextBoxContainer">
                    <label htmlFor="password">Password:</label>
                    <input type="text" id="password" name="password" required className="bg-[#424242]"/>
                </div>

                <button type="submit" className="bg-[#424242]">Enter</button>
            </form>
        </section>
    </div>)
}