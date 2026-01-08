import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-[#FFF9F2]">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-indigo-600">
          Ember
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700">
          <a href="#" className="hover:text-black">Solutions</a>
          <a href="#" className="hover:text-black">Blog</a>
          <a href="#" className="hover:text-black">About Us</a>
          <button className="bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-4">
          <a href="#">Solutions</a>
          <a href="#">Blog</a>
          <a href="#">About Us</a>
          <button className="bg-orange-500 text-white py-2 rounded-full">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
