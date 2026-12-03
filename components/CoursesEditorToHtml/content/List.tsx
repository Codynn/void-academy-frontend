export function List({ id, data }: { id: string; data: any }) {
  const domParser = new DOMParser();

  return (
    <>
      {data.style === "unordered" && (
        <ul id={id}>
          {data?.items?.map((listItem: string, i: number) => {
            const parsedDocument = domParser.parseFromString(
              listItem,
              "text/html"
            );
            const parsedBody = parsedDocument.body;

            // Update links in the list item
            const links = parsedBody.querySelectorAll("a");
            links.forEach((link) => {
              link.setAttribute("target", "_blank");
              link.style.textDecoration = "underline blue";
              link.style.color = "blue";
              link.style.textUnderlineOffset = "2px";
            });

            return (
              <div key={listItem} className="flex gap-1">
                <span>•</span>
                <li
                  dangerouslySetInnerHTML={{
                    __html: parsedBody.innerHTML,
                  }}
                ></li>
              </div>
            );
          })}
        </ul>
      )}
      {data.style === "ordered" && (
        <ol id={id}>
          {data?.items?.map((listItem: string, i: number) => {
            const parsedDocument = domParser.parseFromString(
              listItem,
              "text/html"
            );
            const parsedBody = parsedDocument.body;

            // Update links in the list item
            const links = parsedBody.querySelectorAll("a");
            links.forEach((link) => {
              link.setAttribute("target", "_blank");
              link.style.textDecoration = "underline blue";
              link.style.color = "blue";
              link.style.textUnderlineOffset = "2px";
            });

            return (
              <div key={listItem} className="flex">
                {i + 1}.
                <li
                  dangerouslySetInnerHTML={{
                    __html: parsedBody.innerHTML,
                  }}
                ></li>
              </div>
            );
          })}
        </ol>
      )}
    </>
  );
}
