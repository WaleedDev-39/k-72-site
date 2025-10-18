import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'

const Agence = () => {


  gsap.registerPlugin(ScrollTrigger)
  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    '/images/Carl_480x640.jpg',
    '/images/Olivier_480x640.jpg',
    '/images/Lawrence_480x640.jpg',
    '/images/HugoJoseph_480x640.jpg',
    '/images/ChantalG_480x640.jpg',
    '/images/MyleneS_480x640.jpg',
    '/images/SophieA_480x640.jpg',
    '/images/Claire_480x640.jpg',
    '/images/Michele_480X640.jpg',
    '/images/MEL_480X640.jpg',
    '/images/CAMILLE_480X640_2.jpg',
    '/images/MAXIME_480X640_2.jpg',
    '/images/MEGGIE_480X640_2.jpg',
    '/images/joel_480X640_3.jpg'
  ]

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        start: 'top 12%',
        end: 'top -120%',
        pin: true,
        // pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: 1,
        // anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {

          const imageIndex = Math.floor(elem.progress * imageArray.length);
          if (imageIndex >= imageArray.length) {
            imageIndex = imageArray.length - 1;
          }

          imageRef.current.src = imageArray[imageIndex];
        }
      }
    })
  })

  return (
    <div id='heroTop' className='text-black'>
      <div className='section1 py-1'>
        <div ref={imageDivRef} className='absolute lg:h-[20vw] h-[30vw] overflow-hidden lg:w-[15vw] w-[25vw] lg:rounded-4xl rounded-xl -top-40 lg:top-40 lg:left-[30vw] left-[30vw]'>
          <img ref={imageRef} className='h-full w-full object-cover ' src="../public/images/Carl_480x640.jpg" alt="" />
        </div>

        <div className='relative font-[font2]'>
          <div className='lg:mt-[55vh] mt-[30vh]'>
            <h1 className='text-[20vw] text-center uppercase leading-[17.5vw]'>
              Soixan7e  <br />
              Douze
            </h1>

            <div className='lg:pl-[40%] lg:mt-20 mt-5 p-3'>
              <p className='lg:text-6xl text-xl leading-tight text-justify '>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='section2'>

      </div>
    </div>
  )
}

export default Agence