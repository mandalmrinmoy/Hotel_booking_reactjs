import React from 'react'
import { HiMiniArrowLongRight } from 'react-icons/hi2'

const Contact = () => {
    return (
        <div className='py-20 lg:px-40 md:px-15 px-8'>
            <div className='bg-[#101828] flex flex-col justify-center items-center rounded-2xl py-15 gap-4'>
                <h1 className='font-playfair text-4xl text-white'>Stay Inspired</h1>
                <p className=' md:w-[550px] w-80 lg:w-[700px] text-center text-gray-500'>Join our newsletter and be the first to discover new destinations, exclusive offers, and travel inspiration.</p>
                <div className='flex justify-center items-center gap-3'>
                    <form action="">
                        <input type="email" name="email" id="" placeholder='Enter your email' className='lg:w-65 md:w-55 w-50 h-12 bg-[#28303e] rounded border-2 px-3 text-white border-gray-200/20 outline-none' />
                    </form>
                    <button className='flex justify-center items-center gap-1 cursor-pointer font-medium lg:w-35 lg:h-12 md:w-28 md:h-10 w-25 h-10 bg-black text-white rounded text-[16px]'>
                        Subscribe <HiMiniArrowLongRight className='group-hover:translate-x-1 transition-all md:text-lg lg:text-lg text-sm ' />
                    </button>
                </div>
                <p className='text-sm text-gray-500 lg:w-[700px] md:w-160 w-80 text-center'>By subscribing, you agree to our Privacy Policy and consent to receive updates.</p>
            </div>
        </div>
    )
}

export default Contact