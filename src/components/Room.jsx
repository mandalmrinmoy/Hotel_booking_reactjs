import React from 'react'
import { roomsDummyData } from '../assets/assets'
import { CiLocationOn } from "react-icons/ci";
import { FaStar } from "react-icons/fa6";
import {useNavigate} from "react-router-dom"
import { Link } from 'react-router-dom';
const Room = () => {

  const navigate=useNavigate()
  return (
    <div className='flex flex-col items-center gap-5 py-20 overflow-x-hidden bg-[#f8fafc] overscroll-x-none'>
      <h1 className='font-playfair text-4xl'>Featured Destination</h1>
      <p className='w-110 md:w-160 text-center text-gray-500 mb-15 px-8'>Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences.</p>
      {/* Crad section */}
      <div className='grid grid-cols-1 lg:grid lg:grid-cols-4 md:grid md:grid-cols-2 relative'>
        {roomsDummyData.map((room,index) => (
         <Link to={'/hotel/'+room._id}>
          <div key={room._id} className='shadow-2xl rounded-xl flex flex-col gap-2 lg:mr-7 md:mb-5 md:mr-5 mb-5 cursor-pointer pb-4 transform hover:scale-105 transition'>
            <img src={room.images[0]} alt="Room Image" className='object-cover rounded-t-xl w-70' />
            <div className='flex flex-col px-3 mt-3 gap-2' >
              <div className='flex justify-between'>
                <h2 className='font-playfair text-xl'>{room.hotel.name}</h2>
                <p className='flex items-center gap-0.5'><span><FaStar className='text-xl text-yellow-500' /></span><span className='text-gray-500'>4.5</span></p>
              </div>
              <p className='flex items-center justify-start text-[15px] text-gray-500'><span><CiLocationOn className='text-lg' /></span>{room.hotel.address}</p>
              <div className='flex justify-between items-center'>
                <p ><span className='text-xl'>{`$${room.pricePerNight}`}</span><span className='text-gray-500'>/night</span></p>
                <button className='w-30 h-10 border border-gray-300 rounded text-gray-600 hover:bg-gray-100  cursor-pointer'>Book Now</button>
              </div>
            </div>
            {index%2==0 && <p className='w-22 h-7 bg-white/80 absolute ml-3 mt-3 rounded-2xl flex justify-center items-center text-sm'>Best Seller</p>}
          </div>
         </Link>
        ))}
      </div>
      <button onClick={()=>{navigate('/hotel'),scrollTo(0,0)}}  className='w-45 h-10  border border-gray-300 rounded md:mt-10 mt-5 cursor-pointer hover:bg-gray-100'>View All Destinations</button>

      
    </div>
  )
}

export default Room