import React from 'react'

export default function Footer() {
  return (<>
  
   <div className="container mx-auto flex justify-between items-center py-6 bg-blue-950 text-white">
            <span className='text-2xl font-bold italic'>
                Next App
            </span>
            <ul className='flex gap-3'>
                <li><a href="">Home</a></li>
                <li><a href="">About</a></li>
                <li><a href="">Profile</a></li>
            </ul>
        </div></>
  )
}
