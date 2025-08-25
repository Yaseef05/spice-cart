import React from "react";

const IconButton = ({ Icon, onClick, variant = "red" }) => {
  const baseStyle =
    "flex items-center justify-center w-13 h-13 rounded-full transition";

  const variants = {
    red: "bg-red-600 text-white hover:bg-red-700",
    white: "bg-white text-red-600 hover:bg-gray-100 border border-red-600",
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]}`}>
      <Icon className="w-16 h-8" />
    </button>
  );
};

export default IconButton;
