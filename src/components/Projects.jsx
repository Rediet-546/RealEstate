import React, { useEffect, useState } from 'react'
import { assets, projectsdata } from '../assets/assets'

const Projects = () => {
const[currentIndex, setCurrentIndex]=useState(0);
const [cardsToShow,setCardsToShow]=useState(1);

useEffect(()=>{
  const updateCardsTosShow=()=>{
    if(window.innerWidth >=1024){
      setCardsToShow(projectsdata.length);
    }else{
      setCardsToShow(1)
    }
  };
     updateCardsTosShow();

    window.addEventListener('resize',updateCardsTosShow);
    return()=>window.removeEventListener('resize',updateCardsTosShow);

},[])

const nextProject=()=>{setCurrentIndex((prevIndex)=>(prevIndex +1)% projectsdata.length)
  }
const prevProject=()=>{setCurrentIndex((prevIndex)=>prevIndex===0 ?projectsdata.length-1:prevIndex-1)
  }
    return (
    <div className='container mx-qauto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
      <h1 className='text 2xl:  sm:text-4xl font-bold m-2 text-center'>Projects<span className='font-light'>Completed</span></h1>
       <p className='text-center text-gray-500 mb-8 max-w-80 mx-auto'> crafting Spaces, Building Legacies-Explore Our Portfolio</p>
        {/*slider button*/}
        <div className='flex justify-end items-center mb-8 '>
          <button onClick={prevProject}
           className='p-3 bg-gray-200 rounded mr-2' aria-label='Pervious Project'> 
            <img src={assets.ww} alt="Previous" />
             </button>
           <button onClick={nextProject}
            className='p-3 bg-gray-200 rounded mr-2' aria-label='Next Project Project'> 
            <img src={assets.w} alt="Next" /> 
            </button>
        </div>
        {/*project slider container */}
         <div className='overflow-hidden'>
           <div className='flex gap-8 transition-transform duration-500 ease-in-out'
           style={{transform:`translateX(-${(currentIndex*100)/cardsToShow}%)`}}>
           {projectsdata.map((project,index)=>(
            <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
              <img src={project.Image} alt={project.title} className='w-full h-auto mb-14' />
            <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
              <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
              <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>
             <p className='text-gray-500 text-sm'>{project.price} <span className='px-1'></span>{project.location}</p>
            </div>
            </div>
              
              </div>
           ))}
           </div>

         </div>
    </div>
    
  )
}

export default Projects
