import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { IoLocationSharp } from "react-icons/io5";
import { GoPeople } from "react-icons/go";
import { userBookingsDummyData } from '../assets/assets'
const MyBooking = () => {
const [bookings,setBookings]=useState(userBookingsDummyData)

  return (
    <div className='px-25 py-25'>
      <Navbar/>
      <h1 className='font-playfair text-4xl'>My Bookings</h1>
      <p className='w-110 md:w-160  text-gray-500 mb-15 '>Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks</p>
      <div className='grid md:grid-cols-[3fr_2fr_1fr] border-b border-gray-400 '>
        <div className='w-1/3'>Hotels</div>
        <div className='w-1/3'>Date & Timings</div>
        <div className='w-1/3 mb-3'>Payment</div>
      </div>

      {bookings.map((booking)=>(
        <div key={booking._id} className='grid md:grid-cols-[3fr_2fr_1fr] border-b border-gray-400 py-6'>
          {/* Hotel Details */}
          <div className='flex gap-5'>
            {/* Room image */}
              <img src={booking.room.images[0]} alt="Hotel img" className='min-md:w-44 rounded shadow object-cover'/>
            {/* room details */}
            <div>
              <p className='font-playfair text-2xl'>{booking.hotel.name} <span className='text-gray-500 text-sm'>({booking.room.roomType})</span> </p>
              <div className='flex justify-start items-center gap-2' >
                <IoLocationSharp className='text-gray-500 text-sm'/>
                <span className='text-gray-500 text-sm'>{booking.hotel.address}</span>
              </div>
              <div className='flex justify-start items-center gap-2'>
                <GoPeople className='text-gray-500 text-sm'/>
                <span className='text-gray-500 text-sm'>Guests: {booking.guests}</span>
              </div>
              <p className='text-gray-500 text-sm'>Total: ${booking.room.pricePerNight}</p>
            </div>
          </div>
          {/* Date & Timings */}
          <div className='flex flex-row md:items-center md:gap-12 mt-3 gap-8'>
            <div>
              <p className='text-gray-500 text-sm'>Check-In:</p>
              <p>{new Date(booking.checkInDate).toDateString()}</p>
            </div>
            <div>
              <p className='text-gray-500 text-sm'>Check-Out:</p>
              <p>{new Date(booking.checkOutDate).toDateString()}</p>
            </div>
          </div>
          {/* Payment Mode */}
          <div className='flex flex-col justify-center items-start pt-3'>
            <div className='flex flex-col items-center gap-2'>
                <div className='flex justify-start items-center gap-2'>
                  <div className={`h-3 w-3 rounded-full ${booking.isPaid ? "bg-green-600" : "bg-red-600"} `}>
                </div>
                 <p>
                   {(booking.isPaid) ? <p className='text-green-600'>Paid</p>:<p className='text-red-600'>Unpaid</p>}
                 </p>
                </div>
                 <div>
                  {!booking.isPaid && (
                    <button className='border border-gray-400 rounded-2xl w-20 h-8 cursor-pointer hover:bg-gray-200'>Pay Now</button>
                  )}
                 </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MyBooking