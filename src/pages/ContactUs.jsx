import React from 'react'
import Navbar from '../components/Navbar'
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Exprience = () => {
  return (
    <>
    <Navbar/>
    <div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-25">

      {/* Page Title */}
      <div className="mb-14">
        <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl mb-4">
          Contact Us
        </h1>
        <p className="text-gray-500 mb-6 text-sm sm:text-base">
          Have questions or need help? Our team is here to assist you any time.
          Reach out via the form below or using our contact information.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Contact Info */}
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <FiMapPin className="text-3xl text-blue-600" />
            <div>
              <h3 className="font-semibold text-lg text-[#102544]">Our Address</h3>
              <p className="text-gray-600">
                123 Palm Street, Ocean View, California, USA
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FiPhone className="text-3xl text-blue-600" />
            <div>
              <h3 className="font-semibold text-lg text-[#102544]">Phone Number</h3>
              <p className="text-gray-600">+1 456 789 1023</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <FiMail className="text-3xl text-blue-600" />
            <div>
              <h3 className="font-semibold text-lg text-[#102544]">Email Address</h3>
              <p className="text-gray-600">support@travelportal.com</p>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="w-full h-64 bg-gray-200 rounded-xl shadow-inner flex items-center justify-center text-gray-500">
            Google Map Here
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white shadow-xl rounded-2xl p-8 space-y-6">
          <div>
            <label className="block text-gray-600 font-medium mb-1">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border rounded-lg px-4 py-3 focus:outline-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg px-4 py-3 focus:outline-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium mb-1">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full border rounded-lg px-4 py-3 focus:outline-blue-500 resize-none"
            ></textarea>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
            Send Message
          </button>
        </form>

      </div>
    </div>
    </div>
    </>
  )
}

export default Exprience