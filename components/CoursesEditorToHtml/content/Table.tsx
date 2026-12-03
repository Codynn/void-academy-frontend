import { table } from "console";
import { Divide } from "lucide-react";

export function Table({ id, data }: { id: string; data: any }) {
  const domParser = new DOMParser();

  return (
    <>
      <table border={1} className="border border-black dark:border-[#f5f5f5] text-center px-2.5 py-1 rounded-xl">
        <thead className="border border-black dark:border-[#f5f5f5] text-center px-2.5 py-1">
          <tr className="border border-black dark:border-[#f5f5f5] text-center px-2.5 py-1">
            {data.content[0].map((content: string, i: number) => {
              const parsedDocument = domParser.parseFromString(
                content,
                "text/html"
              );

              return (
                <th
                className="border border-black dark:border-[#f5f5f5] text-center px-2.5 py-1"
                  key={content}
                  dangerouslySetInnerHTML={{
                    __html: parsedDocument.body.innerHTML,
                  }}
                ></th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {data.content.map((row: string[], i: number) => {
            if (i == 0) return; //returning the first row as its the heading.
            return (
              <tr key={i}>
                {row.map((element: string, i) => {
                  const parsedDoc = domParser.parseFromString(
                    element,
                    "text/html"
                  );

                  return (
                    <td
                    className="border border-black dark:border-[#f5f5f5] text-center px-2.5 py-1"
                      dangerouslySetInnerHTML={{
                        __html: parsedDoc.body.innerHTML,
                      }}
                      key={element}
                    ></td>
                  );
                })}
              </tr>
            );
          })}
          <tr></tr>
        </tbody>
      </table>
    </>
  );
}
