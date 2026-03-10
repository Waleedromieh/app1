import Link from 'next/link'
import React from 'react'
import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
<>
    <nav className='bg-blue-950 text-white py-6'>
        <div className="container mx-auto w-[80%] flex justify-between items-center">
            <span className='text-2xl font-bold italic'>
                Next App
            </span>
            <ul className='flex gap-3'>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/products">Products</Link></li>
                <li><Link href="/profile">Profile</Link></li>
            </ul>
             <Button>Click me</Button>
        </div>
    </nav>

</>
  )
}
