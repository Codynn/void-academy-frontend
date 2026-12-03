import React from "react";

const ViewCoursesSkeleton = () => {
  return (
    <div className="grid md:grid-cols-2 grid-cols-1 w-max gap-12 my-12">
      <div className="rounded-[15px]  shadow-2xl   h-[230px] w-[360px]  bg-[#ededed] dark:bg-[#333333]" />
      <div className="rounded-[15px]  shadow-2xl   h-[230px] w-[360px]  bg-[#ededed] dark:bg-[#333333]" />
      <div className="rounded-[15px]  shadow-2xl   h-[230px] w-[360px]  bg-[#ededed] dark:bg-[#333333]" />
      <div className="rounded-[15px]  shadow-2xl   h-[230px] w-[360px]  bg-[#ededed] dark:bg-[#333333]" />
    </div>
  );
};

export default ViewCoursesSkeleton;
