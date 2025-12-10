import React from 'react'
import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { roomsDummyData } from '../assets/assets'
import StarRating from '../components/StarRatings'
import { CiLocationOn } from 'react-icons/ci'
import { MdOutlineRoomService } from 'react-icons/md'
import { GiMountainRoad } from 'react-icons/gi'
import { LiaSwimmingPoolSolid } from 'react-icons/lia'
import CheckAvailability from '../components/CheckAvailability'
import { AiFillHome } from "react-icons/ai";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { FaLocationDot } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa6";
import { IoPersonCircleSharp } from "react-icons/io5";

const RoomDetails = () => {
    const { id } = useParams();
    const [room, setRoom] = useState(null)
    const [mainImage, setMainImage] = useState(null)

    const roomCommonData = [
        { icon: <AiFillHome />, title: "Clean & Safe Stay", description: "A well-maintained and hygienic space just for you." },
        { icon: <RiVerifiedBadgeFill />, title: "Enhanced Cleaning", description: "This host follows Staybnb's strict cleaning standards." },
        { icon: <FaLocationDot />, title: "Excellent Location", description: "90% of guests rated the location 5 stars." },
        { icon: <FaHeart />, title: "Smooth Check-In", description: "100% of guests gave check-in a 5-star rating." },
    ];

    useEffect(() => {
        const room = roomsDummyData.find(room => room._id === id)
        room && setRoom(room)
        room && setMainImage(room.images[0])
    }, [])

    return room && (
        <>
            <div className='lg:px-25 md:px-15 px-5 py-30'>
                {/* room details */}
                <div className='flex flex-col gap-5'>
                    <div className='flex flex-col md:flex-row md:justify-start md:items-baseline-last gap-2'>
                        <h1 className='font-playfair text-4xl'>{room.hotel.name} <span className='text-[15px]'>({room.roomType})</span></h1>
                        
                        <p className='w-20 h-8 bg-[#ff6900] flex justify-center items-center text-white text-[14px] rounded-2xl'>20% OFF</p>
                    </div>
                    {/* room rating */}
                    <StarRating />
                    {/* room address */}
                    <p className='flex items-center justify-start text-[15px] text-gray-500'><span><CiLocationOn className='text-lg' /></span>{room.hotel.address}</p>
                    {/* room images */}
                    <div className='grid md:grid-cols-1 lg:grid-cols-2 gap-5'>
                        <img src={mainImage} alt="main-image" className='rounded-xl' />
                        {/* <div className='grid grid-cols-2 gap-3'>
                            <img src={room.images[0]} alt="image-1" className='rounded-lg cursor-pointer' />
                            <img src={room.images[1]} alt="image-2" className='rounded-lg cursor-pointer' />
                            <img src={room.images[2]} alt="image-3" className='rounded-lg cursor-pointer' />
                            <img src={room.images[3]} alt="image-4" className='rounded-lg cursor-pointer' />
                        </div> */}
                        <div className='grid grid-cols-2 gap-3'>
                            {room?.images.length > 1 && room.images.map((img, index) => (
                                <img onClick={() => setMainImage(img)}
                                    src={img} alt="Room Image" className={`rounded-lg cursor-pointer ${mainImage === img && 'outline-3 outline-orange-500'}`} key={index} />
                            ))}
                        </div>
                    </div>
                    {/* room price */}
                    <div className='flex flex-col justify-between md:flex-row'>
                        <p className='font-playfair text-3xl md:text-4xl mb-3'>Experience Luxury Like Never Before</p>
                        <p className='text-xl'><span className='text-2xl font-bold'>{`$${room.pricePerNight}`}</span><span className='text-gray-900'>/night</span></p>
                    </div>
                    {/* room amenities */}
                    <div className='grid grid-cols-2 gap-3 md:flex md:gap-5'>
                        <p className='flex gap-2 text-[13px] items-center w-32 h-8 bg-blue-300/15 px-2 rounded'><MdOutlineRoomService className='text-2xl' />{room.amenities[0]}</p>
                        <p className='flex gap-2 text-[13px] items-center w-35 h-8 bg-blue-300/15 px-2 rounded'><GiMountainRoad className='text-2xl' />{room.amenities[1]}</p>
                        <p className='flex gap-2 text-[13px] items-center w-32 h-8 bg-blue-300/15 px-2 rounded'><LiaSwimmingPoolSolid className='text-2xl' />{room.amenities[2]}</p>
                    </div>
                </div>
                {/* table */}
                <div className='flex justify-center items-center mt-15'>
                    <CheckAvailability />
                </div>
                {/* room highlights */}
                <div className='mt-15'>
                    {roomCommonData.map((data, index) => (
                        <div key={index} className='flex justify-start items-start gap-2 mb-4'>
                            <div className='text-2xl text-gray-800'>{data.icon}</div>
                            <div>
                                <p className='text-md'>{data.title}</p>
                                <p className='text-md text-gray-500'>{data.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='max-w-3xl border-y border-gray-300 mt-10 py-10 text-gray-500'>
                    <p>Guests will be allocated on the ground floor according to availability. You get a comfortable Two bedroom apartment has a true city feeling. The price quoted is for two guest, at the guest slot please mark the number of guests to get the exact price for groups. The Guests will be allocated ground floor according to availability. You get the comfortable two bedroom apartment that has a true city feeling.</p>
                </div>
                {/* owner details */}
                <div >
                    <div className='flex justify-start items-start gap-2 mb-4 mt-10'>
                        <IoPersonCircleSharp className='text-6xl'/>
                    <div className='flex flex-col justify-start items-start gap-2 mb-4'>
                        <h2 className='text-xl'>Hosted by {room.hotel.name}</h2>
                        <StarRating/>
                    </div>
                    </div>
                    <button type='submit' className='w-32 h-10 bg-blue-500 text-white rounded cursor-pointer hover:bg-blue-600'>Contact Now</button>
                </div>
            </div>
        </>
    )
}

export default RoomDetails