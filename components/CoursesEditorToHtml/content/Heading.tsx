import React from "react";

export function Heading({ id, data }: { id: string; data: any }) {
  const htmlParser = new DOMParser();
  const parsedDocument = htmlParser.parseFromString(data.text, "text/html");
  const parsedBody = parsedDocument.body;
  console.log(data.level);
  switch (data.level) {
    case 1:
      return (
        <h1
          id={id}
          dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
          className="text-black dark:text-[#f5f5f5] text-3xl font-bold flex flex-wrap"
        ></h1>
      );
    case 2:
      return (
        <h2
          id={id}
          dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
          className="text-black dark:text-[#f5f5f5] text-2xl font-bold flex flex-wrap"
        ></h2>
      );
    case 3:
      return (
        <h3
          id={id}
          dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
          className="text-black dark:text-[#f5f5f5] text-xl font-bold flex flex-wrap"
        ></h3>
      );
    case 4:
      return (
        <h4
          id={id}
          dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
          className="text-black dark:text-[#f5f5f5] text-lg font-bold flex flex-wrap"
        ></h4>
      );
    case 5:
      return (
        <h5
          id={id}
          dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
          className="text-black dark:text-[#f5f5f5] text-base font-bold flex flex-wrap"
        ></h5>
      );
    default:
      return (
        <h6
          id={id}
          dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
          className="text-black dark:text-[#f5f5f5] text-base font-bold flex flex-wrap"
        ></h6>
      );
  }
  // return (
  //   <h1
  //     id={id}
  //     dangerouslySetInnerHTML={{ __html: parsedBody.innerHTML }}
  //     className="text-black dark:text-[#f5f5f5] text-2xl font-bold flex flex-wrap"
  //   ></h1>
  // );
  // return (
  //   <h1 id={id} className="text-black dark:text-[#f5f5f5] text-2xl font-bold flex flex-wrap">
  //     {data.text}
  //   </h1>
  // );
}
