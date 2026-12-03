'use client'

import { Search } from 'lucide-react'
import React, { useState } from 'react'
import SearchScreen from './SearchScreen'

const SearchBar = () => {
  const [showSearchScreen, setShowSearchScreen] = useState(false)

  return (
    <>
      <div
        onClick={() => setShowSearchScreen(true)}
        className='rounded-full bg-white flex items-center gap-3 w-full mb-6 md:w-64 px-4 h-10 dark:bg-[#1f1f1f]'
      >
        <Search color='gray' />
        <input type='text' placeholder='Search Courses' />
      </div>
      {showSearchScreen && (
        <SearchScreen
          setShowSearchScreen={setShowSearchScreen}
        />
      )}
    </>
  )
}

export default SearchBar
