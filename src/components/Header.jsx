import React from 'react'
import Navbar from './Navbar'

const Header = () => {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full ' style={{backgroundImage:"url('/header2.jpg')"}} id='Header'>
     <Navbar/>
     <div className='container text-center mx:auto py=10  md:px-20 lg:px-32 text-white'>
      <h2 className='text-6xl text-center sm:text-7xl md:text-[82 px] inline-block max-w-3xl font-semibold pt:22'>Explore Homes that fit your dreams</h2>
      <div className='space-x-6 mt-6'>
        <a className='border bg-white text-blue-700 py-3 px-8 px=8 py=3 rounded' href="">projects</a>
        <a className='bg-blue-700  px-8 py-3 rounded' href="">contact us</a>
      </div> 
     </div>
      
    </div>
  )  
}

export default Header
