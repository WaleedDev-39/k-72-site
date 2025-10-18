import React from 'react'

const ProjectCards = (props) => {
    return (
        <>

            <div className='relative group lg:w-1/2 w-full h-full overflow-hidden hover:rounded-[40px] transition-all ease-in-out duration-[0.3s]'>
                <img className=' h-full w-full object-cover' src={props.image1} alt="" />
                <div className='opacity-0 group-hover:opacity-100 transition-all absolute flex items-center justify-center top-0 left-0 h-full w-full hover:bg-black/10 cursor-pointer'>
                    <h2 className='font-[font1] text-6xl border-2 pt-2 px-4 rounded-full  uppercase '>Vior Le Projet</h2>
                </div>
            </div>
            <div className='relative group lg:w-1/2 w-full h-full overflow-hidden hover:rounded-[40px] transition-all ease-in-out duration-[0.3s]'>
                <img className=' h-full w-full object-cover' src={props.image2} alt="" />
                <div className='opacity-0 group-hover:opacity-100 transition-all absolute flex items-center justify-center top-0 left-0 h-full w-full hover:bg-black/10 cursor-pointer'>
                    <h2 className='font-[font1] text-6xl border-2 pt-2 px-4 rounded-full  uppercase '>Vior Le Projet</h2>
                </div>
            </div>

        </>
    )
}

export default ProjectCards