"use client"

import { useState } from "react";
import Link from "next/link";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";

import Image from "next/image"
import logo from "../../../public/images/logo.png"

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          
          {/* logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image src={logo} alt="Mattelegance" className="h-12 w-auto" />
            </Link>
          </div>

          {/* desktop nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-700 uppercase tracking-widest duration-300 hover:text-yellow-700 transition-colors cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
              <ShoppingBag size={20} className="text-gray-800" />
            </button>
          </div>

          {/* mobile menu btn */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 p-2 cursor-pointer hover:bg-gray-50"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu*/}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black overflow-hidden"
          >
            <div className="px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-xl font-semibold text-stone-100 duration-300 hover:text-yellow-600 transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-white text-stone-900 py-3 rounded-full font-medium cursor-pointer hover:text-yellow-600 transition-colors">
                Shop Collection
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
