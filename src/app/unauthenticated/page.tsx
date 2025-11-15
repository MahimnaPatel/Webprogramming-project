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

            <h2>Log In</h2>

            <div className="loginTextBoxContainer">
              <label htmlFor="username">Username:</label>
              <input 
                type="text"
                id="username"
                name="username"
                required
                className="bg-[#424242]"
              />
            </div>

            <div className="loginTextBoxContainer">
              <label htmlFor="password">Password:</label>
              <input
                type="text"
                id="password"
                name="password"
                required
                className="bg-[#424242]"
              />
            </div>

            <button type="button" className="bg-[#424242]" onClick={() => setIsLoggedIn(true)}>
              Enter
            </button>
          </form>
        </section>
      </div>

      <Footer />

    </div>
  );
}
