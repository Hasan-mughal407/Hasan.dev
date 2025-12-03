import { Link } from "react-router-dom";
import Logo from "/src/image/logo2.png";
import { TiThMenu } from "react-icons/ti";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="w-full px-3 md:px-12 lg:px-24 h-16 bg-[#2d3436] flex justify-between items-center shadow-md fixed top-0 z-50">
        
        {/* Logo */}
        <div>
          <img className="w-36 md:w-40 object-contain" src={Logo} alt="Logo" />
        </div>

        {/* Desktop menu */}
        <div className="hidden lg:flex items-center gap-x-10">
          <Link to="/" className="text-white font-medium text-lg hover:text-sky-500">Home</Link>
          <Link to="/about" className="text-white font-medium text-lg hover:text-sky-500">About</Link>
          <Link to="/services" className="text-white font-medium text-lg hover:text-sky-500">Services</Link>
          <Link to="/project" className="text-white font-medium text-lg hover:text-sky-500">Project</Link>
          <Link to="/contect" className="text-white font-medium text-lg hover:text-sky-500">Contact</Link>
        </div>

        {/* Mobile button */}
        <div className="lg:hidden text-3xl cursor-pointer">
          <button onClick={() => setIsOpen(!isOpen)}>
            <TiThMenu className="text-white" />
          </button>
        </div>
      </header>

      {/* FIXED MOBILE MENU — OVERLAY */}
      <div
        className={`
          lg:hidden fixed top-16 left-0 w-full bg-white shadow-md 
          transition-all duration-500 ease-in-out z-40
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="flex flex-col p-5 gap-3">
          <Link onClick={() => setIsOpen(false)} to="/" className="py-2 px-3 rounded hover:bg-sky-500 hover:text-white">Home</Link>
          <Link onClick={() => setIsOpen(false)} to="/about" className="py-2 px-3 rounded hover:bg-sky-500 hover:text-white">About</Link>
          <Link onClick={() => setIsOpen(false)} to="/services" className="py-2 px-3 rounded hover:bg-sky-500 hover:text-white">Services</Link>
          <Link onClick={() => setIsOpen(false)} to="/project" className="py-2 px-3 rounded hover:bg-sky-500 hover:text-white">Project</Link>
          <Link onClick={() => setIsOpen(false)} to="/contect" className="py-2 px-3 rounded hover:bg-sky-500 hover:text-white">Contact</Link>
        </div>
      </div>
    </>
  );
}
