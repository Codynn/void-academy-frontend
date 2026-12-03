'use client'

import { bold_poppins, normal_poppins } from '../lib/fonts'
import Image from 'next/image'
import nepalFlag from '../navbars/assets/nepalFlag.svg'
import { useUserContext } from '../contexts/UserDataProvider'

const ProfileView = () => {
  const { userData } = useUserContext()

  return (
    <div
      className={`${normal_poppins.className} grid gap-y-1 place-items-center`}
    >
      <div className={`${bold_poppins.className} text-[28px]`}>
        {userData?.first_name ? userData.first_name : 'N/A'}
        &nbsp; {userData?.last_name ? userData.last_name : 'N/A'}
      </div>
      <div className='text-[#909090] text-[14px] dark:text-[rgba(255,255,255,0.6)]'>
        {userData?.username ? `@${userData?.username}` : 'N/A'}
      </div>
      <div className='mb-6 text-[14px] flex items-center gap-8'>
        <div className='flex items-center space-x-2'>
          <Image width={12} height={12} src={nepalFlag} alt='np' />
          <span>{userData?.country ? ` ${userData.country}` : 'N/A'}</span>{' '}
        </div>

        <div>{userData?.age ? ` ${userData.age}` : 'N/A'}</div>
      </div>
    </div>
  )
}

export default ProfileView
