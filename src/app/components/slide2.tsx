import React from 'react'
import Navbar from './navbar'
import Image from "next/image";

const slide2 = () => {
  return (
    <div className='relative w-full min-h-screen overflow-hidden'>
      <div className='absolute w-full min-h-screen overflow-hidden'>
        <Image src="/slide_4/bg_2.webp" alt='backgroud' className='absolute inset-0 w-full h-full object-cover' />
      </div>

      <Navbar />

      <div className='relative left-1/2 -translate-x-1/2 flex flex-col items-center z-10'>
        <div>
          <Image src="/slide_2/text.webp" alt='text' className='w-240' />
        </div>
        <div className='flex items-center justify-center'>
          <Image src="/slide_2/bg.webp" alt='background' className='w-260 max-w-full' />
          
          <div className='absolute top-0 left-0 w-full h-full flex flex-col justify-center px-10 py-6 text-black'>
            <h2 className='text-3xl font-bold text-center pb-45 pr-170'>Login Events</h2>
          </div>

          <div className='absolute pb-55 pr-120'>
            <Image src="/slide_2/hiasan.webp" alt='decor' className='w-100' />
          </div>

          <div className='text-black absolute text-sm pb-35 pr-125'>
            <p>
              Participate in the &quot;Dragon of the Ruins&quot; login event to get <br />
              Gaming for Life Stigma Option x1, 120 Crystal, and more!
            </p>
          </div>

          <div className='absolute pt-5 pr-180'>
            <Image src="/slide_2/gift.webp" alt='reward' className='w-35' />
          </div>

          <div className='absolute pt-35 pr-120'>
            <Image src="/slide_2/hiasan.webp" alt='decor' className='w-100' />
          </div>

          <div className='text-black absolute text-sm pt-58 pr-118'>
            <p>
              Participate in the &quot;Evil Dragon&apos;s Treasure&quot; event by opening a <br />
              letter from Carolie on the bridge in-game. Share it to claim <br />
              Battlesuit Supply Card x5!
            </p>
          </div>

          <div className='absolute pt-90 pr-195'>
            <Image src="/slide_2/gift_2.webp" alt='curency' className='w-16' />
          </div>
        </div>

      </div>
    </div>
  )
}

export default slide2
