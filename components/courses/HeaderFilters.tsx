"use client";

import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import SearchBar from "./SearchBar";
import { useEffect } from "react";

const HeaderFilters = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const price = searchParams.get("price") ?? "";

  const handlePriceFilter = (price: string) => {
    if (!price) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete("price");
      router.push(`?${params.toString()}`);
    } else {
      const params = new URLSearchParams(searchParams.toString());
      params.set("price", price);
      router.push(`?${params.toString()}`);
    }
  };


  return (
    <div className="flex md:flex-row flex-col-reverse mt-12 justify-between items-baseline ">
      {/* <div className='flex flex-wrap gap-2 items-center'>
        <button
          style={{
            backgroundColor: price === '' ? '#000' : 'transparent',
            color: price === '' ? '#fff' : '#000'
          }}
          onClick={() => handlePriceFilter('')}
          className='w-[105px] py-1 rounded-full border-black border text-center dark:border-[#f5f5f5]'
        >
          All
        </button>
        <button
          style={{
            backgroundColor: price === 'free' ? '#000' : 'transparent',
            color: price === 'free' ? '#fff' : '#000'
          }}
          onClick={() => handlePriceFilter('free')}
          className='w-[105px] py-1 rounded-full border-black border text-center dark:border-[#f5f5f5]'
        >
          Free
        </button>
        <button
          style={{
            backgroundColor: price === 'premium' ? '#000' : 'transparent',
            color: price === 'premium' ? '#fff' : '#000'
          }}
          onClick={() => handlePriceFilter('premium')}
          className='w-[105px] py-1 rounded-full border-black border text-center dark:border-[#f5f5f5]'
        >
          Premium
        </button>
      </div> */}
      {/* 
      <SearchBar /> */}
    </div>
  );
};

export default HeaderFilters;
