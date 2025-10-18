import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='text-white font-[font2] flex justify-center items-center gap-2'>
      <div className='hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-20 lg:border-3 border-2 leading-6 lg:leading-14 rounded-full border-white px-2 lg:px-2 py-0 uppercase flex items-center'>
        <Link to='/projects' className='text-[5.5vw] md:my-2 lg:mt-2'>Projets </Link>
      </div>

      <div className='hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-20 lg:border-3 border-2 leading-6 lg:leading-14 rounded-full border-white px-2 lg:px-2 py-0 uppercase flex items-center'>
        <Link to='/agence' className='text-[5.5vw] md:my-2 lg:mt-2'>Agence </Link>
      </div>
    </div>
  )
}

export default HomeBottomText