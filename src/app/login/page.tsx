"use client";

import LoginForm from "../components/LoginForm";
import Nav from "../components/nav-bar";
import { usePathname } from "next/navigation";

const LoginPage = () => {
  const pathName = usePathname();
  return (
    <div className="bg-black min-h-screen flex flex-col">
      <Nav currentPage={pathName} />
      <div className="flex flex-1 items-center justify-center">
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
