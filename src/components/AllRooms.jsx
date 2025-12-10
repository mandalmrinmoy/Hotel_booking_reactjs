import React, { useState, useMemo } from "react";
import { roomsDummyData } from "../assets/assets";
import StarRatings from "./StarRatings";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineRoomService } from "react-icons/md";
import { GiMountainRoad } from "react-icons/gi";
import { LiaSwimmingPoolSolid } from "react-icons/lia";
import { useNavigate } from "react-router-dom";

const AllRooms = () => {
  const navigate = useNavigate();

  const [selectedTypes, setSelectedTypes] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [sortBy, setSortBy] = useState("");

  // Room Types
  const roomTypes = ["Single Bed", "Double Bed", "Luxury Room", "Family Suite"];

  // Price Ranges
  const priceRanges = [
    { label: "$0 to 500", min: 0, max: 500 },
    { label: "$500 to 1000", min: 500, max: 1000 },
    { label: "$1000 to 2000", min: 1000, max: 2000 },
    { label: "$2000 to 3000", min: 2000, max: 3000 },
  ];

  // Toggle Room Type Filters
  const updateRoomTypes = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type)
        ? prev.filter((item) => item !== type)
        : [...prev, type]
    );
  };

  const filteredRooms = useMemo(() => {
    let filtered = [...roomsDummyData];

    // Filter by room type
if (selectedTypes.length > 0) {
  filtered = filtered.filter((room) =>
    selectedTypes.includes(room.roomType)
  );
}


    // Filter by price range
    if (selectedPrice) {
      filtered = filtered.filter(
        (room) =>
          room.pricePerNight >= selectedPrice.min &&
          room.pricePerNight <= selectedPrice.max
      );
    }

    // Sorting
    if (sortBy === "low-high") {
      filtered.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === "high-low") {
      filtered.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === "newest") {
      filtered.sort((a, b) => b._id - a._id);
    }

    return filtered;
  }, [selectedTypes, selectedPrice, sortBy]);

  // CLEAR FILTERS
  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedPrice(null);
    setSortBy("");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 px-20 mt-20 py-10">

      {/*LEFT SECTION*/}
      <div className="lg:col-span-2">
        <h1 className="font-playfair text-5xl mb-3">Hotel Rooms</h1>
        <p className="text-gray-500 mb-10 w-[600px]">
          Take advantage of our limited-time offers and special packages to
          enhance your stay and create unforgettable memories.
        </p>

        <div>
          {filteredRooms.map((room) => (
            <div className="mb-12" key={room._id}>
              <div className="flex gap-10">
                
                {/* Room Image */}
                <img
                  onClick={() => {
                    navigate(`/hotel/${room._id}`);
                    scrollTo(0, 0);
                  }}
                  src={room.images[0]}
                  alt="hotel-img"
                  className="w-96 h-64 object-cover rounded-2xl cursor-pointer shadow-lg"
                />

                {/* Room Details */}
                <div className="flex flex-col gap-3">
                  <p className="text-gray-500">{room.hotel.city}</p>

                  <p
                    onClick={() => {
                      navigate(`/hotel/${room._id}`);
                      scrollTo(0, 0);
                    }}
                    className="font-playfair text-3xl cursor-pointer"
                  >
                    {room.hotel.name}
                  </p>

                  <StarRatings />

                  <p className="flex items-center text-gray-500 text-sm">
                    <CiLocationOn className="text-lg mr-1" />
                    {room.hotel.address}
                  </p>

                  {/* Amenities */}
                  <div className="grid grid-cols-2 gap-3">
                    <p className="flex gap-2 text-sm items-center bg-blue-300/15 px-2 py-1 rounded">
                      <MdOutlineRoomService /> {room.amenities[0]}
                    </p>
                    <p className="flex gap-2 text-sm items-center bg-blue-300/15 px-2 py-1 rounded">
                      <GiMountainRoad /> {room.amenities[1]}
                    </p>
                    <p className="flex gap-2 text-sm items-center bg-blue-300/15 px-2 py-1 rounded">
                      <LiaSwimmingPoolSolid /> {room.amenities[2]}
                    </p>
                  </div>

                  <p className="text-lg mt-2">
                    <span className="text-xl font-bold">
                      ${room.pricePerNight}
                    </span>
                    <span className="text-gray-500"> /night</span>
                  </p>
                </div>
              </div>

              <hr className="mt-10 border-gray-300" />
            </div>
          ))}
        </div>
      </div>

      {/*RIGHT FILTER SIDEBAR */}
      <div className="border rounded-xl p-6 h-fit lg:col-span-1">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-xl">FILTERS</h2>
          <button onClick={clearFilters} className="text-sm text-blue-500">
            CLEAR
          </button>
        </div>

        {/* Popular Filters */}
        <h3 className="font-medium mb-2">Popular filters</h3>

        {roomTypes.map((type) => (
          <label key={type} className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={selectedTypes.includes(type)}
              onChange={() => updateRoomTypes(type)}
            />
            {type}
          </label>
        ))}

        {/* Price Range */}
        <h3 className="font-medium mt-6 mb-2">Price Range</h3>

        {priceRanges.map((range) => (
          <label key={range.label} className="flex items-center gap-2 mb-2">
            <input
              type="radio"
              name="price"
              checked={selectedPrice?.label === range.label}
              onChange={() => setSelectedPrice(range)}
            />
            {range.label}
          </label>
        ))}

        {/* Sort By */}
        <h3 className="font-medium mt-6 mb-2">Sort By</h3>

        <label className="flex items-center gap-2 mb-2">
          <input
            type="radio"
            name="sort"
            value="low-high"
            checked={sortBy === "low-high"}
            onChange={() => setSortBy("low-high")}
          />
          Price Low to High
        </label>

        <label className="flex items-center gap-2 mb-2">
          <input
            type="radio"
            name="sort"
            value="high-low"
            checked={sortBy === "high-low"}
            onChange={() => setSortBy("high-low")}
          />
          Price High to Low
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="sort"
            value="newest"
            checked={sortBy === "newest"}
            onChange={() => setSortBy("newest")}
          />
          Newest First
        </label>
      </div>

    </div>
  );
};

export default AllRooms;
