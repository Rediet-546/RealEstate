import React from 'react'
import { assets } from '../assets/assets'


const About = () => {
  return (
    <div className='flex flex-col items-center justify-center container mx-auto p-14 md:px-20  lg:px-32 w-full overflow-hidden' id='About'>
      <h1 className='text-2xl sm:text-4xl font-bold'>About<span className='underline underline-offset-4 decoration-1 under font-light'>our brand</span></h1>
      <p className='text-gray-500 max-w-80 text-center mb-8'>passionate about properties,dedicated to your vision</p>
      <div className='flex flex-row  items-center md:items-start md:gap-20'>
        <img src={assets.wPng} alt="" className='w-full sm:w-1/2 max-w-lg' />
        <div className='flex flex-col  items-center md:items-start mt-10 text-gray-600'>
           <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
              <div>
                <p className='text-4xl font-medium text-gray-600'>
                10+</p>
                <p>Years of Excellence</p>
              </div>
               <div>
                <p className='text-4xl font-medium text-gray-600'>
                12+</p>
                <p>Projects Completed</p>
              </div>
               <div>
                <p className='text-4xl font-medium text-gray-600'>
                20+</p>
                <p>Mn. Sq. Ft projects</p>
              </div>
               <div>
                <p className='text-4xl font-medium text-gray-600'>
                25+</p>
                <p>Ongoing Project</p>
              </div>
            </div>
           <p className='my-10 max-w-lg'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Placeat iusto corporis aut adipisci, voluptatum nemo voluptatem ab culpa nam enim temporibus ipsum! Beatae maxime facilis deleniti quod asperiores commodi mollitia!</p>
           <button className='bg-blue-600  text-white px-10 py-2 rounded'>learn more </button>
         </div>
      </div>
    </div>
  )
}

export default About
