"use client"

import Nav from "../components/nav-bar";
import Footer from "../components/footer";
import { usePathname } from "next/navigation";
import "../../../css/formView.css";

export default function FormView() {
    const pathName = usePathname();

    return (
    <div className="page-container">
      <Nav currentPage={pathName} />
      <div className="page-content">
        <p>FormView Page</p>
      </div>
      <Footer />
    </div>
  );
}