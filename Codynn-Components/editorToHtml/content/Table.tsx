export function Table({ id, data }: { id: string; data: any }) {
  // Rendered on the server too (cells are HTML strings), so crawlers see the table.
  return (
    <div className='mt-3 mb-1'>
      <table border={1}>
        <thead>
          <tr>
            {data.content[0].map((content: string, i: number) => {
              return (
                <th
                  key={content}
                  dangerouslySetInnerHTML={{
                    __html: content
                  }}
                ></th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {data.content.map((row: string[], i: number) => {
            if (i == 0) return //returning the first row as its the heading.
            return (
              <tr key={i}>
                {row.map((element: string, i) => {
                  return (
                    <td
                      dangerouslySetInnerHTML={{
                        __html: element
                      }}
                      key={element}
                    ></td>
                  )
                })}
              </tr>
            )
          })}
          <tr></tr>
        </tbody>
      </table>
    </div>
  )
}
