const FooterButton = ({ text }: { text: string }) => {
  return (
    <button
      className={` overflow-hidden flex items-center text-left bg-transparent tracking-tighter lg-1:w-[250px] lg-1:h-[40px] w-[150px] h-[25px]  text-[#626262] group relative dark:text-[rgba(255,255,255,0.8)] `}
    >
      <div className='pointer-events-none group-hover:text-transparent absolute group-hover:translate-y-[-200%] group-hover:skew-y-[20deg] duration-500'>
        {text}
      </div>
      <div className='pointer-events-none translate-y-[200%] absolute group-hover:translate-y-[-5%] skew-y-[20deg] group-hover:skew-y-[0deg] duration-500'>
        {text}
      </div>
    </button>
  )
}
export default FooterButton
