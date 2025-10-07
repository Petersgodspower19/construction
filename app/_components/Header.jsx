"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import { FiMenu, FiX } from "react-icons/fi";

function Header() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <header className='w-full px-4 lg:px-6 py-3 flex 
    items-center justify-between bg-white'>
      <Link href="/" className="flex outline-0 items-center gap-2">
        {/* <Image src={logo} alt="Garden logo" className="w-[50px] h-auto" /> */}
        <h1 className="text-yellow-500 text-2xl  font-semibold">BuildSmart Co.</h1>
      </Link>
    
       <nav className="hidden uppercase md:flex items-center gap-6 text-sm text-gray-700">
        <Link href="/" className="hover:text-yellow-500 transition">Home</Link>
        <Link href="/about" className="hover:text-yellow-500 transition">About</Link>
        <Link href="/gallery" className="hover:text-yellow-500 transition">Gallery</Link>
        <p className="hover:text-yellow-500 transition">Contact</p>
      </nav>

      <button
        className="md:hidden text-2xl text-gray-800"
        onClick={() => setIsOpen(true)}
      >
        <FiMenu />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-[80%] bg-white
             shadow-lg z-50 p-6 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          className="text-2xl text-gray-700 mb-6"
          onClick={() => setIsOpen(false)}
        >
          <FiX />
        </button>

        {/* Sidebar Nav */}
        <nav className="flex flex-col gap-5 text-gray-800 text-lg">
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link>
          <p onClick={() => setIsOpen(false)}>Contact</p>
        </nav>
        
      </aside>

    </header>
  )
}

export default Header
