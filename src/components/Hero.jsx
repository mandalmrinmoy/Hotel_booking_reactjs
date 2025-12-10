import React from 'react'
import LocationForm from './LocationForm'
const Hero = () => {
    
  return (
    <>
    <div className='bg-[url("/src/assets/heroImage.png")] h-screen w-full bg-cover bg-no-repeat bg-center lg:px-25 md:px-10 px-10 flex flex-col lg:justify-center justify-start py-20 overscroll-x-none'>
    <p className='w-60 h-8 flex justify-center items-center rounded-2xl bg-[#4c86b0] text-white'>The Ultimate Hotel Experience</p>
    <h1 className='font-playfair lg:text-6xl font-extrabold text-white md:w-150 md:text-5xl mt-8 text-2xl '>Discover Your Perfect Gateway Destination</h1>
    <p className=' text-white md:w-140 md:text-lg text:[12px]'>Unparalleled luxury and comfort await at the world's most exclusive hotels and resorts. Start your journey today.</p>
    <div className='mt-5 flex justify-center items-center lg:justify-start md:justify-start'>
       <LocationForm/>
    </div>
    </div>
    </>
  )
}

export default Hero