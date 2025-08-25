import React from "react";

const ItemCard = ({ image, name, description,price }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-[300px] hover:scale-105 duration-300">
    
      <img
        src={image}
        alt={name}
        className="w-full h-40 object-contain mb-3"
      />

      <h3 className="font-bold text-lg">{name}</h3>

      <p className="text-gray-600 text-sm">{description}</p>

      <p className="mt-3 text-gray-800 font-semibold">
        Starting from{" "} <br />
        <span className="text-black font-bold">
           {price}
        </span>
      </p>
    </div>
  );
};

export default ItemCard;