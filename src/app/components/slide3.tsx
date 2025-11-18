import React from 'react'
import Navbar from './navbar'
import Image from "next/image";

const slide3 = () => {
    return (
        <div className='relative w-full min-h-screen overflow-hidden'>
            <div className='absolute w-full h-full overflow-hidden'>
                <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
                    <source src="/slide_3/bg.mp4" type="video/mp4" />
                </video>
            </div>

            <Navbar />

            <div className='absolute pt-13 pl-65'>
                <Image src="/slide_3/text.webp" alt='text' className='w-130'/>
            </div>

            <div className='flex flex-col z-10 relative'>
                <div className='text-center pt-48 pr-125'>
                    <p className='text-sm text-red-800'>Carolie</p>
                </div>

                <div className='text-center pr-125'>
                    <h2 className='font-bold text-3xl text-red-800'>Behold! Fate-Defying Dragon</h2>
                </div>

                <div className='pl-78 pt-3'>
                    <Image src="/slide_3/hiasan.webp" alt='decor' className='w-100'/>
                </div>

                <div className='text-center pt-3 pr-125'>
                    <p className='text-sm text-black'>The dark lord rends the shadow of the divine, and the evil <br />dragon burns eternity into cinders. <br />The wound left by fate grow wings that transcend time, <br />and the long night stained by death fuels the fire of <br />civilization to burn ever brighter</p>
                </div>

                <div className='relative flex justify-center pr-125 pt-55'>
                    <a href="https://honkaiimpact3.hoyoverse.com/global/en-us/valkyries" target="blank">
                    <Image src="/slide_3/button.webp" alt='button' className='w-45 h-auto' />
                    <span className='absolute inset-0 flex justify-center text-amber-100 font-semibold pr-125 pt-57'>
                        View More
                    </span>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default slide3