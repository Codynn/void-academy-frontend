"use client";

import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import MiniCertificateTemp from "../certificate/MiniCertificateTemp";
import { useGetMyCertificates } from "@/services/Rquery/CertificateQuery";
import { useUserContext } from "@/contexts/UserDataProvider";
import Link from "next/link";
import { DomainUrl } from "@/constants/DomainUrl";

const Completed = ({ courseData }: { courseData: any }) => {
  const { data: certificateList } = useGetMyCertificates();
  const { userData } = useUserContext();

  const isCertificateUnlocked = certificateList?.data?.courseCertificates?.find(
    (certificate: any) =>
      certificate?.course?._id === courseData?.data?.course?._id,
  );
  // Rendered only after mount so the certificate template text never
  // appears in the server HTML and can't be indexed as duplicate content.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <section className=" border border-[#9D9D9D] dark:border-[#454545] hover:border-black dark:hover:border-[#f5f5f5] shadow-md rounded-[16px] p-4 flex flex-col items-center justify-center gap-2">
      <MiniCertificateTemp
        name={
          userData?.firstName
            ? userData?.firstName + " " + userData?.lastName
            : (userData?.username ?? "")
        }
        courseName={isCertificateUnlocked?.course?.courseName}
        courseType="Course"
        completionDate={isCertificateUnlocked?.createdAt}
        certificateID={isCertificateUnlocked?.ID}
        className="max-w-[300px] rounded-lg "
      />
      <span className="font-medium text-xl">
        Your Certificate has been Unlocked
      </span>
      <p className="text-black/60 dark:text-[rgba(255,255,255,0.6)] font-medium text-lg">
        You&apos;ve earned it! Your certificate is ready to be claimed.
      </p>

      <Link
        href={`${DomainUrl}/certificate?certificateID=${isCertificateUnlocked?.ID}`}
      >
        <Button className="font-normal bg-black text-white hover:bg-black/85 dark:bg-[#f5f5f5] dark:text-black dark:hover:bg-white text-[12px] px-6 rounded-xl">
          {" "}
          Claim Certificate{" "}
        </Button>
      </Link>
    </section>
  );
};

export default Completed;
