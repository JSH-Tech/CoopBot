import React from "react";

export default function Button({ children, color = "default"}) {
  const colors = {
    default: "bg-gray-400",
    success: "bg-green-700",
    danger: "bg-red-500",
    blue: "bg-blue-600",
  };

  return (
    <button
      className={`text-white py-1 px-4 rounded-full ${colors[color]} hover:opacity-90 hover:cursor-pointer`}
    >
      {children}
    </button>
  );
}
