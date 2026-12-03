export function List({ id, data }: { id: string; data: any }) {
  return (
    <div className="mt-3 mb-1">
      {data.style == "unordered" && (
        <ul className="text-black text-opacity-65 pl-4 dark:text-[#f5f5f5]" id={id}>
          {data?.items?.map(
            (listItem: string | { content: string }, i: number) => {
              let listItemString = "";
              if (typeof listItem === "string") {
                listItemString = listItem;
              } else {
                listItemString = listItem?.content;
              }

              return (
                <div key={i} className="flex flex-row gap-2">
                  ●{" "}
                  <li dangerouslySetInnerHTML={{ __html: listItemString }}></li>
                </div>
              );
            },
          )}
        </ul>
      )}
      {data.style == "ordered" && (
        <ol className="text-black text-opacity-65 pl-4 dark:text-[#f5f5f5]" id={id}>
          {data?.items?.map(
            (listItem: string | { content: string }, i: number) => {
              const listItemString =
                typeof listItem === "string" ? listItem : listItem?.content;

              return (
                <div key={i} className="flex">
                  {i + 1}.
                  <li
                    dangerouslySetInnerHTML={{
                      __html: listItemString,
                    }}
                  ></li>
                </div>
              );
            },
          )}
        </ol>
      )}
    </div>
  );
}
