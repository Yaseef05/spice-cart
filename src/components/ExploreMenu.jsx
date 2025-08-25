import React from 'react';
import { menu_List } from '../assets/assets';

const ExploreMenu = ({category,setCategory}) => {
    console.log(category)
  return (
    <div className="w-full text-center py-8">
      <h2 className="text-2xl font-bold mb-6">Our Offerings</h2>
      
      <div className="flex justify-center gap-10 flex-wrap">
        {menu_List.map((item, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center cursor-pointer hover:scale-105 transition-all duration-300"
          >
            <div onClick={()=>setCategory(prev=>prev ===item.menu_name?"All":item.menu_name)
              
            }
             className={`w-40 h-40 rounded-full shadow-md flex items-center justify-center overflow-hidden bg-white
              ${category === item.menu_name ? "ring-4 ring-red-600" : "bg-white"}`
             }>
              <img 
                src={item.menu_image} 
                alt={item.menu_name} 
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-lg font-medium text-gray-700">
              {item.menu_name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreMenu;