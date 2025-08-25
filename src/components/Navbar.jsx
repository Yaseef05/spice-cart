import React from 'react';
import logo from "../assets/spice_catch_logo.webp"
import Menu from './Menu';
import { MagnifyingGlassIcon, UserCircleIcon}  from "@heroicons/react/24/outline";
import { ShoppingCartIcon}  from "@heroicons/react/24/outline";
import IconButton from './IconButton';


const Navbar = () => {
  const menu_list  = [
    { name:'Home',path:"/"},
    { name:'Products',path:"/products"},
    { name:'For Business',path:"/business"},

  ]

  return (
    <nav className="w-full bg-red-600 flex justify-between items-center fixed px-4 sm:px-10 lg:pl-20 lg:pr-60 py-3 z-50">
      <div className='flex items-center gap-4 sm:gap-6 lg:gap-7 flex-1'>
    <img className='w-auto object-contain h-12 sm:h-14 bg-red-600 ' src={logo} alt="" />
    <div class=" hidden md:flex items-center bg-white rounded-full overflow-hidden flex-grow max-w-md p-[3px]">
    <input  className=' text-red-600  flex-grow px-4 py-2  text-base sm:text-lg  w-xl rounded-l-full focus:outline-none bg-transparent' />
    <IconButton variant="red"  Icon={MagnifyingGlassIcon} onClick={()=>alert("search clicked")} />
  
    </div>

      </div>
      <div className="hidden md:flex flex-grow justify-center gap-6 text-base sm:text-lg lg:text-xl text-white">
        {
          menu_list.map((item)=>(
            <Menu key={item.name} to={item.path}>{item.name}</Menu>
          ))
        }

      </div>
      
       <div className=' flex gap-7 '>
<div className='flex items-center gap-4 sm:gap-6 lg:gap-7'>
   <IconButton variant="white" Icon={UserCircleIcon} onClick={()=>alert("Profile clicked")} />
</div>

<div className=" rounded-full border border-white bg-transparent flex items-center ">
  <button className="rounded-full  cursor-pointer flex items-center justify-center bg-white relative">
    <IconButton variant='white' Icon={ShoppingCartIcon} onClick={()=>alert("shoppingCart clicked")} />

    
    <span className="absolute -top-1 -right-1 bg-[#DD2026] text-white text-[10px] sm:text-[12px] px-1 rounded-full">
      0
    </span>
  </button>

  
  <span className="text-sm  sm:text-base font-medium px-2  text-white">₹0.00</span>
</div>
</div>
    </nav>
  )
}

export default Navbar;