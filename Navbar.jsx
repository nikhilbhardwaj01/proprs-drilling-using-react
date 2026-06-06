import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full text-white bg-gray-900 p-4 flex flex-row items-center justify-between'>
      <logo className='flex flex-row items-center'>
        <img src='https://images.unsplash.com/photo-1613564834361-9436948817d1?q=80&w=743&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' 
        placeholder='logo' alt='logo' 
        className='w-15 h-15 rounded-full bg-white mr-2'/>
        <p className='text-xl font-bold'>Food Point</p>
        </logo>
        <nav>
            <ul className='flex flex-row gap-4'>
                <li><a href="/" 
                className="hover:text-yellow-500 hover:underline">
                    Home
                </a></li>
                <li><a href="/menu" 
                className="hover:text-yellow-500 hover:underline">
                    Menu
                </a></li>
                <li><a href="/contact" 
                className="hover:text-yellow-500 hover:underline">
                    Contact Us
                </a></li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar
