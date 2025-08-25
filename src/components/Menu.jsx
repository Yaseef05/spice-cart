import React from 'react';
import { Link } from 'react-router-dom';

const Menu = ({children,isActive,to}) => {
  return (
    <Link
     className={`${isActive ? 'text-red-700 bg-white' : "text-white hover:text-red-700 hover:bg-white p-2 px-4 text-2xl rounded-md"}`}
     to={to}>
        {children}
    </Link>
  )
}

export default Menu