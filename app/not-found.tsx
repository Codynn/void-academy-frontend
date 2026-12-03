"use client";

import heroImage from "@/public/assets/HeroImage.png";
import notFound from "@/public/assets/404.png";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  if (typeof window === "undefined") return null;

  return (
    <main
      className={`flex flex-col my-12 max-w-[700px] mx-auto items-center justify-center min-h-screen`}
    >
      <Image
        className="self-start"
        src={notFound}
        alt="not found"
        width={120}
        height={120}
      />
      <Image src={heroImage} alt="hero image" />
      <div className="text-4xl mt-3 mb-2">
        <span className="font-bold">Oops, </span>
        <span className="text-[25px]">Your page could not be found.</span>
      </div>
      <div className="text-[#8f8f8f] text-[16px] dark:text-[rgba(255,255,255,0.6)]">Try Reloading</div>
      <div className="space-x-8">
        <Button
          className="bg-white dark:bg-[#1f1f1f] inline-block mt-3 border border-black dark:border-[#f5f5f5]  text-black dark:text-[#f5f5f5] px-10 w-36 py-2 text-[16px] rounded-full hover:bg-black dark:hover:bg-[#454545] hover:text-white"
          onClick={() => history.go(-1)}
        >
          Go back
        </Button>
        <Button
          className="bg-black dark:bg-[#454545] mt-3 px-10 inline-block py-2 text-[16px] rounded-full w-36 hover:bg-[#141414]"
          onClick={() => window.location.reload()}
        >
          Reload
        </Button>
      </div>
    </main>
  );
};

export default NotFoundPage;
