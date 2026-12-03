import { IoBulbOutline } from 'react-icons/io5'

export function ExtraCues({ id, data }: { id: string; data: any }) {
  return (
    <div className='flex mt-3 mb-1 flex-col gap-1 text-[#FFFFFF99] items-center w-10/12 mx-auto bg-[#2F455066] py-2 px-5 rounded-2xl'>
      <div className='font-normal flex items-center gap-3'>
        <IoBulbOutline />
        <h3 className=''>{data?.cueType}</h3>
      </div>
      <p>{data?.cueInfo}</p>
    </div>
  )
}
