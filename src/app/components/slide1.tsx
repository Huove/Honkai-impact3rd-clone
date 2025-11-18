import React from 'react'
import Image from "next/image";

const slide1 = () => {
  return (
    <div className='relative w-full min-h-screen overflow-hidden'>
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src="/slide_1/bg.webm" type="video/mp4" />
        </video>

        <div className='absolute top-5 left-30'>
            <Image src="/slide_1/logo.webp" alt='logo' className='w-40 h-auto' />
        </div>

        <div className='absolute top-6 right-24'>
            <a href="https://honkaiimpact3.hoyoverse.com/global/en-us/home">
               <Image src="/slide_1/offc.webp" alt='bla' className='w-45 h-auto' />
               <span className='absolute inset-0 flex items-center justify-center text-amber-100 font-semibold top-5'>
                 Official Website
               </span>
            </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
        <div className="flex items-center justify-center">
            <Image src="/slide_1/text.webp" alt='text' className="w-180 max-w-full" />
        </div>
        
        <div className="flex items-center justify-center gap-3">
            <div className="relative">
                <Image src="/slide_1/button.webp" alt='button' className="w-50" />
                <span className="absolute inset-0 flex items-center justify-center text-amber-100 text-sm font-semibold">
                    Download PC Client
                    </span>
                </div>
                
                <div className="relative">
                    <Image src="/slide_1/flower.webp" alt='flower' className="w-18 z-0 animate-[spin_8s_linear_infinite]"/>
                    <Image src="/slide_1/kanan.webp" alt='slide kanan' className="absolute top-0 left-0 z-10"></Image>
                </div>
                
                <div className="relative">
                    <Image src="/slide_1/button.webp" alt='button' className="w-50" />
                    <span className="absolute inset-0 flex items-center justify-center text-amber-100 text-sm font-semibold text-center">
                        Download for <br /> Other Platforms
                    </span>
                </div>
            </div>
        </div>
    </div>
  )
}

export default slide1