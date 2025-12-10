import React,{useState,useEffect} from 'react'
import {city} from '../assets/city'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
const City = () => {
    const [index, setIndex] = useState(0);

  // Auto Slide every 500ms
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % city.length);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

  // Next Slide
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % city.length);
  };

  // Prev Slide
  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + city.length) % city.length);
  };

  // show 5 cards at a time
  const visibleCities = [
    city[index],
    city[(index + 1) % city.length],
    city[(index + 2) % city.length],
    city[(index + 3) % city.length],
    city[(index + 4) % city.length],
  ];

  return (
    <>
    <h1 className='font-playfair text-4xl text-center mb-5  py-10 px-25'>Explore India’s Most Beautiful Cities</h1>
    <div className="w-full relative px-25">
      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-25 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg cursor-pointer"
      >
        <FaChevronLeft />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-25 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow-lg cursor-pointer"
      >
        <FaChevronRight />
      </button>

      {/* Carousel Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 transition-all duration-300">
        {visibleCities.map((item, idx) => (
          <div
            key={idx}
            className="relative group h-48 overflow-hidden rounded-xl shadow-lg cursor-pointer"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex justify-center items-center">
              <h2 className="text-white text-xl font-bold">{item.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default City