import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <div className="fixed w-full min-h-screen inset-0 bg-[#FAF9F6] dark:bg-[#141414] z-[-100]" />
      {children}
      <Footer />
    </>
  );
};

export default layout;
