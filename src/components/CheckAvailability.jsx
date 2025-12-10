import React, { useState } from 'react'
import { CiCalendar } from "react-icons/ci";
import { HiOutlineSearch } from "react-icons/hi";

const CheckAvailability = () => {
    const [formData,setFormData]=useState({
        locationName:"",
        checkin:"",
        checkout:"",
        guests:""
    })

    const handleChange=(e)=>{
        const {name,value}=e.target;

        setFormData(prevData=>({...prevData,[name]:value}))
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(formData)
        setFormData({
            locationName:"",
            checkin:"",
            checkout:"",
            guests:""
        })
    }
  return (
     <form action="" onSubmit={handleSubmit} className='shadow-[0px_0px_6px_0px_rgba(0,_0,_0,_0.1)] lg:flex lg:flex-row lg:justify-center lg:items-center lg:w-250 lg:h-35 lg:px-5 lg:py-2 lg:gap-5 
                 md:flex md:justify-center md:items-center  md:w-160 md:h-45 md:py-2 md:gap-4 md:px-2
                flex flex-col w-70 h-95 bg-white justify-center items-center px-7 gap-2 rounded-xl overscroll-x-none'>
            <div className='flex flex-col gap-3 lg:flex-row md:flex-row md:gap-4 md:justify-center md:items-center'>
                <div>
                <label htmlFor="" className='flex items-center gap-2 text-gray-500 mb-2'><span><CiCalendar className='text-lg'/></span>Destination</label>
                <input type="text" name="locationName" id="" placeholder='Type here' value={formData.locationName} onChange={handleChange}
                className='border h-8 rounded-sm w-55 md:w-45 lg:w-55 border-gray-300 pl-3 outline-none' />
            </div>
            <div>
                <label htmlFor="" className='flex items-center gap-2 text-gray-500 mb-2'><span><CiCalendar className='text-lg'/></span>Check in</label>
                <input type="date" name="checkin" id="" value={formData.checkin} onChange={handleChange}
                className='border h-8 rounded-sm border-gray-300 pl-3 text-gray-500 outline-none md:w-35 lg:w-40'/>
            </div>
            <div>
                <label htmlFor="" className='flex items-center gap-2 text-gray-500 mb-2'><span><CiCalendar className='text-lg'/></span>Check out</label>
                <input type="date" name="checkout" id="" value={formData.checkout} onChange={handleChange}
                className='border h-8 rounded-sm border-gray-300 pl-3 text-gray-500 outline-none md:w-35 lg:w-40'/>
            </div>
            <div>
                <label htmlFor="" className='text-gray-500 mr-2'>Guests</label>
                <input type="number" name="guests" id="" placeholder='0' value={formData.guests} onChange={handleChange} 
                className='border h-8 rounded-sm border-gray-300 text-gray-500 w-12 pl-3 mt-2 outline-none' min={0}/>
            </div>
            </div>
            <div className='flex lg:w-full md:w-60 h-12 bg-blue-600 text-white justify-center items-center gap-2 rounded px-2 cursor-pointer mt-5 md:mt-0 lg:mt-0'>
                <HiOutlineSearch className='text-xl'/>
                <button type='submit'>Check Availability</button>
            </div>
        </form>
  )
}

export default CheckAvailability