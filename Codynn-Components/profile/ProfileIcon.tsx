"use client";

import Image from "next/image";
import { normal_poppins } from "../lib/fonts";
import Link from "next/link";
import { cn } from "../lib/utils";

import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

import defaultPfp from "./default_pfp.svg";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { DomainUrl } from "../constants/DomainUrl";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useUserContext } from "../contexts/UserDataProvider";
import { User, Moon } from "lucide-react";
import { TbCoins } from "react-icons/tb";
import { IoLogOutOutline } from "react-icons/io5";

const ProfileIcon = ({
  action = true,
  preview = "",
  size = 50,
  className = "",
  userData,
}: {
  className?: string;
  preview?: string;
  action?: boolean;
  size?: number;
  userData?: { profile_picture?: string } | null;
}) => {
  const router = useRouter();
  const { logout } = useUserContext();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDarkMode = mounted && resolvedTheme === "dark";

  const handleLogout = () => {
    logout();
    router.push(`${DomainUrl}/login`);
    location.reload();
    toast.success("Logged out successfully");
  };
  return (
    <Popover>
      <div className="group relative h-[36px] ">
        <PopoverTrigger
          className={cn(
            `rounded-full ${
              !action ? "pointer-events-none" : null
            } cursor-pointer`,
            className,
          )}
        >
          {preview ? (
            <Image
              src={preview}
              className="rounded-full aspect-square"
              alt="profile_pic"
              width={size}
              height={size}
            />
          ) : (
            <Image
              src={userData?.profile_picture || defaultPfp}
              className="rounded-full aspect-square"
              alt="pfp"
              width={size}
              height={size}
            />
          )}
        </PopoverTrigger>
        {action && (
          <PopoverContent
            align="end"
            sideOffset={10}
            className={`${normal_poppins.className} bg-white dark:bg-[#1f1f1f] w-[200px] flex flex-col gap-[13px] text-[#101010] dark:text-[#f5f5f5] rounded-[14px] p-[14px] shadow-[0px_0px_15px_rgba(0,0,0,0.15)] font-normal text-[14px] leading-[160%]`}
          >
            <Link
              href={`${DomainUrl}/dashboard`}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <User size={22} strokeWidth={1.5} />
              Profile
            </Link>

            <Link
              href={`${DomainUrl}/coins`}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <TbCoins size={22} strokeWidth={1.5} />
              Coins
            </Link>

            <div
              className="flex items-center justify-between hover:opacity-80 transition-opacity cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setTheme(isDarkMode ? "light" : "dark");
              }}
            >
              <div className="flex items-center gap-2">
                <Moon size={22} strokeWidth={1.5} />
                Theme
              </div>
              <div className="flex items-center gap-2">
                <div 
                  className={cn(
                    "w-[34px] h-[20px] rounded-full relative flex items-center px-[2px] transition-colors duration-300",
                    isDarkMode ? "bg-[#f5f5f5]" : "bg-[#D9D9D9]"
                  )}
                >
                  <div 
                    className={cn(
                      "bg-white dark:bg-[#141414] w-[16px] h-[16px] rounded-full shadow-sm transition-transform duration-300",
                      isDarkMode ? "translate-x-[14px]" : "translate-x-0"
                    )}
                  ></div>
                </div>
                <span className="w-[35px]">{isDarkMode ? "Dark" : "Light"}</span>
              </div>
            </div>

            <div
              className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer text-[#FF383C]"
              onClick={handleLogout}
            >
              <IoLogOutOutline size={22} strokeWidth={1.5} />
              Log Out
            </div>
          </PopoverContent>
        )}
      </div>
    </Popover>
  );
};

export default ProfileIcon;
