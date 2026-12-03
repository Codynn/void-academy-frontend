import { IoMdCheckmarkCircleOutline } from 'react-icons/io'

export function FinalPage({ data }: { data: any }) {
  return (
    <div className='flex mt-3 mb-1 flex-col h-full justify-around items-center'>
      <span className='text-9xl text-[#038000]'>
        <IoMdCheckmarkCircleOutline />
      </span>
      <h1 id='Final-Chapter' className='text-white text-2xl flex'>
        Congratulations on completing the chapter
      </h1>
      <button className='bg-[#940000] text-white hover:bg-[#026600] rounded-3xl py-2 px-6'>
        End here
      </button>
    </div>
  )
}
