import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineSearch } from "react-icons/hi";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { CgProfile } from "react-icons/cg";

const Navbar = () => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openSignIn } = useClerk();
  const { user } = useUser();

  // SCROLL LOGIC (ONLY for Home page)
  useEffect(() => {
    if (location.pathname !== "/") {
      // Disable scroll effect on other pages
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // ROUTE CHANGE LOGIC
  useEffect(() => {
    // Home page → transparent initially
    if (location.pathname === "/") {
      setScrolled(window.scrollY > 50);
    }
    // Other pages → always white navbar
    else {
      setScrolled(true);
    }
  }, [location.pathname]);

  return (
    <div
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300 ease-in-out
        ${
          scrolled
            ? "bg-white text-black shadow-lg shadow-black/10 backdrop-blur-md"
            : "bg-transparent text-white shadow-none"
        }
      `}
    >
      <div className="w-screen h-10 lg:h-20 md:h-15 lg:px-25 md:px-8 px-5 flex justify-between items-center">
        {/* Logo */}
        <div className="flex gap-2 cursor-pointer items-center">
          <Link to="/">
            <img src="/favicon.svg" alt="Logo" className="lg:w-8 md:w-6 w-5" />
          </Link>
          <Link to="/">
            <h1 className="lg:text-[30px] md:text-[25px] font-bold">
              QuickStay
            </h1>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="lg:flex lg:gap-8 md:flex md:gap-5 text-lg hidden transition-colors duration-300">
          <NavLink
            to="/"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            Home
          </NavLink>
          <NavLink
            to="/hotel"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            Hotels
          </NavLink>
          <NavLink
            to="/about"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            Contact Us
          </NavLink>
          {user && (
            <NavLink
              to="/owner"
              className="w-24 h-9 rounded-3xl px-4 text-base font-light border border-white cursor-pointer flex items-center justify-center"
              align="center"
            >
              Dashboard
            </NavLink>
          )}
        </div>

        {/* Search + Login */}
        <div className="lg:flex lg:gap-6 lg:items-center md:flex md:gap-6 md:items-center hidden text-lg">
          <HiOutlineSearch className="text-xl font-extrabold cursor-pointer" />
          {user ? (
            <UserButton>
              <UserButton.MenuItems>
                <UserButton.Action
                  label="My Bookings"
                  labelIcon={<CgProfile />}
                  onClick={() => navigate("/my-bookings")}
                />
              </UserButton.MenuItems>
            </UserButton>
          ) : (
            <button
              onClick={openSignIn}
              className="lg:w-25 lg:h-10 md:w-20 md:h-10 bg-black text-white flex justify-center items-center rounded-3xl cursor-pointer transition-all duration-300"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden md:hidden text-xl px-4">
          {!isOpenMenu ? (
            <RxHamburgerMenu onClick={() => setIsOpenMenu(!isOpenMenu)} />
          ) : (
            <RxCross2 onClick={() => setIsOpenMenu(!isOpenMenu)} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpenMenu && (
        <div className="w-screen h-screen flex flex-col justify-center items-center text-lg font-medium gap-6 bg-black text-white transition-all duration-300">
          <NavLink
            to="/"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            Home
          </NavLink>
          <NavLink
            to="/hotel"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            Hotels
          </NavLink>
          <NavLink
            to="/contact"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            Contact Us
          </NavLink>
          <NavLink
            to="/about"
            className="relative cursor-pointer before:content-[''] before:absolute before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current before:transition-all before:duration-300 hover:before:w-full"
          >
            About
          </NavLink>
          <button
            onClick={openSignIn}
            className="relative cursor-pointer before:content-[''] before:absolute 
  before:left-0 before:bottom-0 before:w-0 before:h-0.5 before:bg-current 
  before:transition-all before:duration-300 hover:before:w-full"
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
