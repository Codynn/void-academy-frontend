// Shared certificate thumbnail used by codynn-next (dashboard, my-certificates),
// courses and challenges. A certificate is printed paper, so it always renders
// light (white paper, black text) regardless of the site theme.

import React from "react";
import { Ephesis } from "next/font/google";
import { DomainUrl } from "../constants/DomainUrl";
import certificateBg from "./certificate.svg";

const ephesis = Ephesis({ weight: "400", subsets: ["latin"] });
const arial = "Arial, sans-serif";
const bgSrc = typeof certificateBg === "string" ? certificateBg : (certificateBg as any)?.src;

const MiniCertificateTemp = ({
  name,
  courseType,
  courseName,
  completionDate,
  certificateID,
  className = "",
}: {
  name: string;
  courseType: string;
  courseName: string;
  completionDate: string;
  certificateID: string;
  className?: string;
}) => {
  return (
    <a href={`${DomainUrl}/certificate?certificateID=${certificateID}`} className="block">
      <div
        style={{ aspectRatio: "1.68", backgroundImage: `url("${bgSrc}")`, fontFamily: arial }}
        className={`p-1 relative max-w-[400px] bg-white text-black overflow-hidden bg-no-repeat bg-cover ${className}`}
      >
        <div className="flex items-center justify-center gap-4 flex-col h-full w-full">
          <span className="font-bold text-[12px]">Certificate of Completion</span>
          <div className="flex items-center flex-col w-full">
            <span className="text-[6px]">This certifies that</span>
            <span className={`${ephesis.className} text-sm`}>{name}</span>
            <p className="text-center max-w-[60%] text-[6px]">
              for successfully completing the {courseType} <b>{courseName}</b>, we hope the best for you and
              your future. Congratulations {name} for successfully completing the {courseType}{" "}
              <b>{courseName}</b>, we hope the best for you and your future.
            </p>
            <p className="max-w-[350px] text-center pt-2 text-[6px]">
              Presented this day on <span className="font-bold">{formatDate(completionDate)}</span>
            </p>
          </div>
          <div className="text-center border-t md:border-t-2 border-black pt-[1px] px-[1px]">
            <p className="font-semibold text-[6px]">Mr. Bishal Khadka</p>
            <p className="text-[4px]">Founder & CEO</p>
          </div>
          <p className="text-[4px] text-black/60">
            Certification <span>{certificateID}</span>
          </p>
        </div>
      </div>
    </a>
  );
};

export default MiniCertificateTemp;

function formatDate(dateString: string) {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "";
  const day = date.getDate();
  const suffix =
    day % 10 >= 1 && day % 10 <= 3 && Math.floor((day % 100) / 10) !== 1 ? ["st", "nd", "rd"][(day % 10) - 1] : "th";
  return `${day}${suffix} ${date.toLocaleString("en-US", { month: "long" })} ${date.getFullYear()}`;
}
