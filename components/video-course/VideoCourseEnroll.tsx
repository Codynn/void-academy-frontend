import { useUserContext } from "@/contexts/UserDataProvider";
import React, { startTransition } from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  revalidateCourse,
  revalidateVideoCourse,
} from "@/services/invalidation/courseInvalidation";
import codynn_coin from "@/public/dashboard/codynn_coin.png";
import { DomainUrl } from "@/constants/DomainUrl";
import { useEnrollToVideoCourse } from "@/services/Rquery/VideoCourseQuery";
import LoginPopup from "@/components/auth/LoginPopup";
import { useQueryClient } from "@tanstack/react-query";

const VideoCourseEnroll = ({
  courseId,
  price,
  slug,
  setOpen,
}: {
  courseId: string;
  price: number;
  slug: string;
  setOpen?: any;
}) => {
  const router = useRouter();

  const { mutate: enrollToCourse } = useEnrollToVideoCourse();
  const queryClient = useQueryClient();

  const { looksLoggedIn: isLoggedIn } = useUserContext();

  const handleEnroll = () => {
    if (!isLoggedIn) {
      localStorage.setItem("redirect", `/courses/video/${slug}`);
      router.push(`${DomainUrl}/login`);
    }
    enrollToCourse(courseId, {
      onSuccess: () => {
        toast.success("Enrolled successfully");

        // Invalidate and refresh server-side courseData
        startTransition(() => {
          revalidateVideoCourse(slug);
        });
        queryClient.invalidateQueries({
          queryKey: ["video-course-enrollment", slug],
        });
        if (setOpen) {
          setOpen(false);
        }
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message ||
            "Couldn't enroll, do you have enough coins?",
        );
      },
    });
  };
  return (
    <div className="flex items-center gap-3">
      {!isLoggedIn ? (
        <LoginPopup
          trigger={
            <Button className=" px-6 py-2 text-[12px] h-fit rounded-[14px]">
              Login to Enroll Now
            </Button>
          }
        />
      ) : (
        <Button
          onClick={handleEnroll}
          className=" px-6 py-2 text-[12px] h-fit rounded-[14px]"
        >
          Enroll Now
        </Button>
      )}
      <span className="border border-[#F8971C] bg-[#F8971C] w-1.5 h-1.5 rounded-full"></span>
      <span className="text-[#F8971C] text-2xl font-medium  flex gap-1 items-center">
        {price}
        <Image
          src={codynn_coin}
          width={24}
          height={24}
          alt="Codynn Coins logo"
        ></Image>
      </span>
    </div>
  );
};

export default VideoCourseEnroll;
