import { delay } from "@/utils/utils";
import Image from "next/image";
import React, { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function ImgAndContent({ id, data }: { id: string; data: any }) {
  const [isImgLoading, setIsImgLoading] = useState<boolean>(true);

  const domParser = new DOMParser();
  const parsedDocument = domParser.parseFromString(data.content.replace(/\n/g, "<br g/>"), "text/html");
  const parsedBody = parsedDocument.body;
  switch (data?.imgPosition?.toLowerCase()) {
    case "right":
      return (
        <div className="flex px-5 gap-40 w-full justify-between">
          <div>
            <h2 className="font-semibold text-xl mb-5">{data?.title}</h2>
            <p
              dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
              className="text-base font-normal text-wrap"
            ></p>
          </div>
          {isImgLoading && (
            <>
              <Skeleton className="w-[400px] h-[400px] mx-auto bg-gray-200 mb-4 dark:bg-[#333333]" />
            </>
          )}
          <Image
            src={data?.imageUrl}
            alt="Image"
            width={150}
            height={200}
            className={`${isImgLoading ? "h-0" : "h-auto"} mx-auto`}
            onLoad={async (e) => setIsImgLoading(false)}
          ></Image>
        </div>
      );
      break;
    case "left":
      return (
        <div className="flex px-5 gap-40 w-full justify-between">
          {isImgLoading && (
            <>
              <Skeleton className="w-[400px] h-[400px] mx-auto bg-gray-200 mb-4 dark:bg-[#333333]" />
            </>
          )}
          <Image
            src={data?.imageUrl}
            alt="Image"
            width={150}
            height={200}
            className={`${isImgLoading ? "h-0" : "h-auto"} mx-auto`}
            onLoad={async (e) => setIsImgLoading(false)}
            loading="lazy"
          ></Image>
          <div className="text-right">
            <h2 className="font-semibold text-xl">{data?.title}</h2>
            <p
              className="text-base font-normal text-wrap"
              dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
            ></p>
          </div>
        </div>
      );
      break;
    case "center":
      return (
        <div className="flex flex-col px-5 w-full justify-between">
          {isImgLoading && (
            <>
              <Skeleton className="w-[400px] h-[400px] mx-auto bg-gray-200 mb-4 dark:bg-[#333333]" />
            </>
          )}
          <Image
            src={data?.imageUrl}
            className={`${isImgLoading ? "h-0" : "h-auto"} mx-auto`}
            alt="Image"
            width={400}
            height={400}
            onLoad={async (e) => setIsImgLoading(false)}
            loading="lazy"
          ></Image>
          <div className="text-center">
            <h2 className="font-semibold text-xl">{data?.title}</h2>
            <p
              className="text-base font-normal text-wrap"
              dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
            ></p>
          </div>
        </div>
      );
      break;
    default:
      return (
        <p className="text-xl font-semibold">
          Image Typ must be one of |center|left|right|.
        </p>
      );
  }
}

//{type, }
//continue
