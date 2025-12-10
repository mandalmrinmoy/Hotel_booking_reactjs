import React from 'react'
import { testimonials } from '../assets/assets'
import { RiStarFill } from "react-icons/ri";
import { RiStarLine } from "react-icons/ri";
const Testimonial = () => {
    return (
        <div className='px-25 flex flex-col items-center gap-5 overflow-x-hidden bg-[#f8fafc] py-20 overscroll-x-none'>
            <h1 className='font-playfair text-4xl'>What Our Guests Say</h1>
            <p className='w-110 md:w-160 text-center text-gray-500 mb-15'>Discover why discerning travelers consistently choose QuickStay for their exclusive and luxurious accommodations around the world.</p>
            <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-15 md:px-25 lg:px-0'>
                {testimonials.map((item) => (
                    <div key={item.id} className='flex flex-col gap-4 shadow-lg border-gray-500/20 border p-5 rounded-2xl'>
                        <div className=' flex justify-start items-center gap-3'>
                            <img src={item.image} alt="Image" className='h-12 rounded-4xl' />
                            <h1 className='font-playfair text-xl'>{item.name}</h1>
                        </div>
                        <p className='flex gap-1'>
                            {[...Array(item.rating)].map((_, i) => (
                                <RiStarFill key={`fill-${i}`} className="text-yellow-600 text-xl" />
                            ))}
                            {[...Array(5 - item.rating)].map((_, i) => (
                                <RiStarLine key={`line-${i}`} className="text-yellow-400 text-xl" />
                            ))}
                        </p>
                        <p className='text-gray-500'>{`"${item.review}"`}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Testimonial