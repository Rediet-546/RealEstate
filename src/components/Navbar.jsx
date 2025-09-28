import React from 'react'
import {useState} from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  const[showMobileMenu,setShowMobileMenu]=useState(false)
  return (
    <div className='fixed top-0 left-0 w-full z-50 bg-white shadow-md'> 
      <div className='container mx-auto flex justify-between items-center py-4 px-6'>
        {/* Logo */}
        <div className='flex items-center'>
          <img 
            src={assets.p1} 
            alt="Logo" 
            className='h-8 w-8 object-contain mr-3'
          />
          <span className='text-xl font-semibold text-gray-800'>RealEstate</span>
        </div>

        {/* Navigation Items */}
        <ul className='hidden md:flex gap-8 text-gray-700'>
          <li>
            <a href="#home" className='hover:text-blue-600 font-medium transition-colors'>Home</a>
          </li>
          <li>
            <a href="#About" className='hover:text-blue-600 font-medium transition-colors'>About</a>
          </li>
          <li>
            <a href="#Projects" className='hover:text-blue-600 font-medium transition-colors'>Projects</a>
          </li>
          <li>
            <a href="#Testimonials" className='hover:text-blue-600 font-medium transition-colors'>Testimonials</a>
          </li>
        </ul>

        {/* CTA Button */}
        <button className='bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors font-medium shadow hover:shadow-md'>
          Sign Up
        </button>
        <img onClick={()=>setShowMobileMenu(true)} src="{assets.menuicon.png}"  className=' md:hidden w-7 cursor-pointer'  alt="menu"  />
      </div>
      {/*mobile*/}
      <div className={`md:hidden ${showMobileMenu ? 'fixed w-full':'h-0 w-0'} right-0 bottom-0 top-0 overflow-hidden bg-white transition-all`}>
        <div className='flex justify-end p-6 cursor-pointer'>
          <img onClick={()=>setShowMobileMenu(false)} src="{assets.p1.png}" className= 'w-6' alt="cross"/>
           </div>
        <ul className=' flex flex-col items-center gap-2 mt-5 px-5 text-large'>
          <li>
            <a onClick={()=>setShowMobileMenu(false)} href="#Header"className='py-4 p2 rounded-full inline-block ' >Home </a>
            <a onClick={()=>setShowMobileMenu(false)} href="#About"className='py-4 p2 rounded-full inline-block ' >About </a>
            <a onClick={()=>setShowMobileMenu(false)} href="#projects"className='py-4 p2 rounded-full inline-block ' >projects </a>
            <a onClick={()=>setShowMobileMenu(false)} href="#testimonilas"className='py-4 p2 rounded-full inline-block ' >testimonials </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar