import React from "react";
import Navbar from "../components/Navbar";
import AppPromo from "../components/AppProme";

const About = () => {
  return (
    <>
      <Navbar />

      <div className="px-6 sm:px-10 md:px-16 lg:px-20 py-12 md:py-25 max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl mb-4">
          About Us
        </h1>

        {/* Last Updated */}
        <p className="text-gray-500 mb-6 text-sm sm:text-base">
          Last revised on 1 September 2022
        </p>

        {/* Paragraph 1 */}
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-6">
          Expedia is one of the fastest growing online travel portals in Asia,
          offering travellers an extensive selection of hotels, activities and
          travel services to meet every budget and activities of every kind at
          competitive rates.
        </p>

        {/* Paragraph 2 */}
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base mb-10">
          With over hundreds of thousands of hotel partners worldwide and a
          comprehensive offering of flight inventory made available on the
          website, travellers can book everything they need for a holiday —
          rooms to meet every budget, activities of every kind and travel
          services to complement.
        </p>

        {/* App Promo Section */}
        <AppPromo/>
      </div>
    </>
  );
};

export default About;
