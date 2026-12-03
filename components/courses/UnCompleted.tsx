"use client";

import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import MiniCertificateTemp from "../certificate/MiniCertificateTemp";
import { useUserContext } from "@/contexts/UserDataProvider";

const Completed = ({ courseData }: { courseData: any }) => {
  const { userData } = useUserContext();
  // Rendered only after mount so the placeholder certificate text never
  // appears in the server HTML and can't be indexed as duplicate content.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Only for signed-in learners: crawlers (never logged in) never get this
  // repeated "certificate locked" block, even when they run JavaScript.
  if (!mounted || !userData) return null;
  return (
    <section data-nosnippet className=" border border-[#9D9D9D] dark:border-[#454545] hover:border-black dark:hover:border-[#f5f5f5] shadow-md rounded-[16px] p-4 flex flex-col items-center justify-center gap-3">
      <div className="pointer-events-none">
        <MiniCertificateTemp
          name={
            userData?.firstName
              ? userData?.firstName + " " + (userData?.lastName || "")
              : userData?.username || "Codynn"
          }
          courseName={courseData?.data?.course?.courseName}
          courseType="Course"
          completionDate={new Date().toISOString()}
          certificateID="123"
          className="max-w-[300px] rounded-lg grayscale pointer-events-none"
        />
      </div>

      <span className="font-medium text-xl">
        Your Certificate is Currently Locked
      </span>
      <p className="text-black/60 dark:text-[rgba(255,255,255,0.6)] font-medium text-lg">
        Keep going! Complete all courses to unlock your certificate!
      </p>

      <Button
        variant="outline"
        className=" bg-transparent border-black dark:border-[#f5f5f5]  border-2 text-black dark:text-[#f5f5f5]  text-[12px] px-6 rounded-xl"
      >
        {" "}
        Claim Certificate{" "}
      </Button>
    </section>
  );
};

export default Completed;
