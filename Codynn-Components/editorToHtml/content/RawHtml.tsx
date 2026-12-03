export function RawHtml({ id, data }: { id: string; data: any }) {
  return (
    <>
      <pre
        id={id}
        className='bg-[#1e2128] p-4 mt-3 mb-1 rounded-xl border border-blue-500'
      >
        {data.html}
      </pre>
      <br />
    </>
  )
}
