import React from 'react'
import { HiMiniArrowLongRight } from "react-icons/hi2";
import { exclusiveOffers } from '../assets/assets';
const Offers = () => {
    return (
        <div className='md:px-25 px-10 mt-10 py-20 overscroll-x-none'>
            <div className='flex flex-col justify-center items-center md:flex-row md:justify-between md:items-center lg:flex-row lg:justify-between lg:items-center '>
                <div className='flex flex-col justify-center items-center md:flex-col md:justify-start md:items-start'>
                    <h1 className='font-playfair text-4xl'>Exclusive Offers</h1>
                    <p className='w-screen md:w-115 lg:w-170 text-gray-500 mb-8 mt-3 px-10 text-center md:px-0 md:text-start'>Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.</p>
                </div>
                <button className='flex justify-center items-center gap-1 cursor-pointer'>
                    View All Offers <HiMiniArrowLongRight className='group-hover:translate-x-1 transition-all text-lg ' />
                </button>
            </div>
            <div className='grid grid-cols-1 md:grid md:grid-cols-2 lg:grid lg:grid-cols-3 gap-5 mb-15 mt-10'>
                {exclusiveOffers.map((item) => (
                    <div key={item._id} style={{ backgroundImage: `url(${item.image})` }} className=' bg-cover bg-no-repeat bg-center p-4 flex flex-col justify-between items-start gap-4 rounded-xl transform hover:scale-105 transition'>
                        <p className='w-17 h-6 text-[13px] font-medium bg-white/80 rounded-2xl flex justify-center items-center'>{item.priceOff}% OFF</p>
                        <div className='text-white'>
                            <h1 className='font-playfair md:text-[25px] text-[20px]'>{item.title}</h1>
                            <p className='lg:text-[17px] md:text-[17px] text-[14px]'>{item.description}</p>
                            <p className='lg:text-sm md:text-sm text-[12px] text-white/80'>Expires {item.expiryDate}</p>
                        </div>
                        <button className='flex justify-center items-center gap-1 cursor-pointer text-white font-medium'>
                            View Offers <HiMiniArrowLongRight className='group-hover:translate-x-1 transition-all md:text-lg lg:text-lg text-sm ' />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Offers