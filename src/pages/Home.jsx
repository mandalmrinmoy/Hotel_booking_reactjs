import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Room from '../components/Room'
import Offers from '../components/Offers'
import Testimonial from '../components/Testimonial'
import Contact from '../components/Contact'
import City from '../components/City'
import HotelReg from '../components/HotelReg'
const Home = () => {
  return (
    <>
    <div className='z-50 fixed overscroll-x-none'><Navbar/></div>
    {false && <HotelReg/>}
    <Hero/>
    {/* <City/> */}
    <Room/>
    <Offers/>
    <Testimonial/>
    <Contact/>
    </>
  )
  
}
export default Home