import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex w-full  bg-slate-800 text-white justify-between items-center py-2'>
        <div className="text-2xl font-bold mx-6 cursor-pointer">TodoList</div>
      <ul className="flex mx-7 gap-7 text-lg">
        <li className='hover:font-bold transition-all cursor-pointer'>Home</li>
        <li className='hover:font-bold transition-all cursor-pointer'>List</li>
      </ul>
    </nav>
  )
}

export default Navbar
