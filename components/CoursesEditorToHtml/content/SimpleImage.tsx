import Image from 'next/image'

export function SimpleImage({ id, data }: { id: string; data: any }) {
  return (
    <>
      {/* <div className="w-auto h-fit relative">
        <div style={{ width: "100%", height: "100%" }}>
        <Image
          layout=""
          // objectFit="contain"
          src={data.url}
          id={id}
          alt="content Image"
        />
        <Image
          src={data.url}
          // width={500}
          // height={500}
          fill={true}
          // objectFit="cover"
          // sizes="100vw"
          // style={{ width: "auto", height: "auto" }}
          alt="content image"
        />
      </div> */}
      <Image
        alt='content Image'
        src={data.url}
        width={0}
        height={0}
        sizes='100vw'
        style={{ width: '100%', height: 'auto' }} // optional
        priority
        onLoad={(e) => {}}
      />
      <br />
    </>
  )
}
