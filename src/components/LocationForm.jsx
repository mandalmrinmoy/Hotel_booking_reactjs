import React, { useState } from 'react'
import { CiCalendar } from "react-icons/ci";
import { HiOutlineSearch } from "react-icons/hi";

const LocationForm = () => {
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
     <form action="" onSubmit={handleSubmit} className='lg:flex lg:flex-row lg:justify-center lg:items-center lg:w-210 lg:h-25 lg:px-5 lg:py-2 lg:gap-5 md:flex md:flex-row md:justify-center md:items-center md:w-170 md:h-25 md:py-2 md:gap-2 flex flex-col w-70 h-85 bg-white justify-center items-start px-7 gap-2 rounded-xl overscroll-x-none'>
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
            <div className='flex w-30 h-12 bg-black text-white justify-center items-center gap-2 rounded px-2 cursor-pointer'>
                <HiOutlineSearch className='text-xl'/>
                <button type='submit'>Search</button>
            </div>
        </form>
  )
}

export default LocationForm