import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
  return (
    <div className='mt-14 lg:mt-0'>
      <div className='font-[font1] text-white text-center pt-4 mt-12 md:mt-0'>
      <div className='lg:text-[9.5vw] text-[12vw] uppercase lg:leading-[8vw] leading-[10vw] flex items-center justify-center mb-2 md:mb-0'>
        L'étincelle
      </div>
      <div className='lg:text-[9.5vw] text-[12vw] uppercase lg:leading-[8vw] leading-[10vw] flex items-center justify-center mb-2 md:mb-0'>
        qui
        <div className='lg:h-[7vw] h-[9vw] lg:w-[16vw] w-[24vw] -mt-3 rounded-full overflow-hidden'>
          <Video />
        </div>
        génèrey
      </div>
      <div className='lg:text-[9.5vw] text-[12vw] uppercase lg:leading-[8vw] leading-[10vw] flex items-center justify-center mb-4 md:mb-0 '>
        la créativité
      </div>

      <div className='flex justify-end items-end '>
        <p className='lg:w-[20%] w-[220px] text-left text-[12px] md:text-[14px] pb-10'>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.
      </p>
      </div>
    </div>
    </div>
  )
}

export default HomeHeroText