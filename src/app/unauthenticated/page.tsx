"use client";

import Nav from "../components/nav-bar";
import Footer from "../components/footer";
import { usePathname } from "next/navigation";
import "../../../css/formView.css";
import { useContext } from "react";
import { AuthContext } from "../../../AuthContext";

export default function Unauthenticated() {
  const pathName = usePathname();
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  return (
    <div className="page-container bg-black">
      
      <Nav currentPage={pathName} />

      <div className="page-content">
        <section className="loginPanelContainer">
          <form method="POST" action="" className="logInPanel">

            <h1 className="text-white text-xl pb-10">Log In</h1>

            <div className="loginTextBoxContainer">
              <label htmlFor="username" className="text-white pb-4">Username:</label>
              <input 
                type="text"
                id="username"
                name="username"
                required
                className="bg-[#424242] text-white"
              />
            </div>

            <div className="loginTextBoxContainer">
              <label htmlFor="password" className="text-white pb-4">Password:</label>
              <input
                type="text"
                id="password"
                name="password"
                required
                className="bg-[#424242]"
              />
            </div>

            <button type="button" className="bg-[#424242] text-white p-2" onClick={() => setIsLoggedIn(true)}>
              Enter
            </button>
          </form>
        </section>
      </div>

      <Footer />

    </div>
  );
}
