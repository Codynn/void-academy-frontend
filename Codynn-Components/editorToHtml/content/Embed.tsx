export function Embed({ data }: { data: any }) {
  return (
    <div className='mt-3 mb-1'>
      <iframe
        src={data.embed}
        width='580'
        height='330'
        title='Embedded content'
      />
    </div>
  )
}
