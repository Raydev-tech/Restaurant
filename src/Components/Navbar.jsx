import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Navbar = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md"
      data-aos="fade-down"
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-black"></div>
          <span className="text-xl font-bold">Savoria</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium hover:text-black/70">
            Home
          </a>
          <a href="#" className="text-sm font-medium hover:text-black/70">
            Menu
          </a>
          <a href="#" className="text-sm font-medium hover:text-black/70">
            About
          </a>
          <a href="#" className="text-sm font-medium hover:text-black/70">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex border px-4 py-2 text-sm rounded-md hover:bg-gray-100">
            Sign In
          </button>
          <button className="px-4 py-2 text-sm bg-black text-white rounded-md hover:bg-black/90">
            Order Now
          </button>
          {/* Mobile Menu Button */}
          <button className="md:hidden p-2">
            <span className="sr-only">Toggle menu</span>
            &#9776;
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
