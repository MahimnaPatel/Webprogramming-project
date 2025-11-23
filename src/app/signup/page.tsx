"use client";

import SignupForm from "../components/SignupForm";
import Nav from "../components/nav-bar";
import { usePathname } from "next/navigation";

const SignupPage = () => {
  const pathName = usePathname();
  return (
    <div className="bg-black min-h-screen flex flex-col">
      <Nav currentPage={pathName} />
      <div className="flex flex-1 items-center justify-center">
        <SignupForm />
      </div>
    </div>
  );
};

export default SignupPage;
