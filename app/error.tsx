"use client";

import leftWave from "@/public/assets/left-wave.svg";
import rightWave from "@/public/assets/right-wave.svg";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { bold_poppins, normal_poppins, syne, thin_poppins } from "@/lib/fonts";
import { useRouter } from "next/navigation";
import { DomainUrl } from "@/constants/DomainUrl";
import { useEffect } from "react";

const ErrorPage = ({ reset, error }: { reset: () => void; error: Error }) => {
  useEffect(() => {
    // Lazy chunk failed on client-side navigation (stale/blocked chunk): reload the
    // target URL right away, once per URL per 30s so a truly broken chunk can't loop.
    if (/Loading chunk|ChunkLoadError|Loading CSS chunk/i.test(`${error?.name} ${error?.message}`)) {
      const key = `chunkReload:${window.location.pathname}`;
      const last = Number(sessionStorage.getItem(key) || 0);
      if (Date.now() - last > 30 * 1000) {
        sessionStorage.setItem(key, String(Date.now()));
        window.location.reload();
        return;
      }
    }
    const lastReloaded = localStorage.getItem("last500Reload");
    let doReload = false;
    if (!lastReloaded || new Date(lastReloaded).toString() === "Invalid Date") {
      doReload = true;
    } else if (
      Math.abs(new Date().getTime() - new Date(lastReloaded).getTime()) >
      5 * 60 * 1000
    ) {
      doReload = true;
    }

    if (doReload) {
      localStorage.setItem("last500Reload", new Date().toISOString());
      setTimeout(() => {
        window.location.reload();
      }, 50);
    }
  }, []);

  const router = useRouter();
  return (
    <main
      className={`${normal_poppins.className} flex flex-col w-screen relative items-center justify-center min-h-screen`}
    >
      <Image
        src={leftWave}
        alt="left wave"
        className="absolute left-0 bottom-0"
      />
      <Image
        src={rightWave}
        alt="right wave"
        className="absolute right-0 bottom-0"
      />

      <div className="flex flex-col mt-[-130px] items-center justify-center z-[10]">
        <div className={`${syne.className} font-bold text-[30px]`}>ERROR!</div>
        <div
          className={`text-[160px] my-[-40px] tracking-tighter ${bold_poppins.className}`}
        >
          500
        </div>

        <div className="flex gap-2 items-center">
          <span className={`${syne.className} font-bold text-[28px]`}>
            Oops,{" "}
          </span>
          <span className="text-[24px]">Site failed to load.</span>
        </div>

        <div
          className={`text-[#838383] mt-1 mb-4 dark:text-[rgba(255,255,255,0.6)] ${thin_poppins.className} text-[14px] max-w-[325px] text-center mx-auto`}
        >
          {error.message}
        </div>
        <div className="space-x-8">
          <Button
            className="bg-white dark:bg-[#1f1f1f] inline-block mt-3 border border-black dark:border-[#f5f5f5]  text-black dark:text-[#f5f5f5] px-10 w-36 py-2 text-[16px] rounded-full hover:bg-black dark:hover:bg-[#454545] hover:text-white"
            onClick={() => history.go(-1)}
          >
            Go back
          </Button>
          <Button
            className="bg-black dark:bg-[#454545] px-9 rounded-full hover:bg-[#2b2b2b]"
            onClick={() => window.location.reload()}
          >
            Reload
          </Button>
          <Button
            className="bg-white dark:bg-[#1f1f1f] inline-block mt-3 border border-black dark:border-[#f5f5f5]  text-black dark:text-[#f5f5f5] px-5 w-36 py-2 text-[16px] rounded-full hover:bg-black dark:hover:bg-[#454545] hover:text-white"
            onClick={() => router.push(DomainUrl)}
          >
            Go To Home
          </Button>
        </div>
      </div>
    </main>
  );
};

export default ErrorPage;
