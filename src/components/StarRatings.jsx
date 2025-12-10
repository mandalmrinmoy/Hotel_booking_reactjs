import React from 'react'
import { RiStarFill } from "react-icons/ri";
import { RiStarLine } from "react-icons/ri";

const StarRatings = () => {
  return (
    <div className='flex justify-start items-center gap-1'>
        <RiStarFill className='text-[#f8701b] text-xl'/>
        <RiStarFill className='text-[#f8701b] text-xl'/>
        <RiStarFill className='text-[#f8701b] text-xl'/>
        <RiStarFill className='text-[#f8701b] text-xl'/>
        <RiStarLine className='text-[#f8701b] text-xl'/>
        <p className='ml-2'>200+ reviews</p>
    </div>
  )
}

export default StarRatings