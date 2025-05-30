import React from "react";

export default function Button({
  children,
  color = "default",
  disabled = false,
  className = "",
  ...props
}) {
  const colors = {
    default: "bg-gray-400 hover:bg-gray-500",
    success: "bg-green-600 hover:bg-green-400",
    danger: "bg-red-500 hover:bg-red-600",
    blue: "bg-blue-600 hover:bg-blue-700",
  };

  const baseClasses =
    "text-white py-1 px-2 rounded-full transition-colors duration-200";
  const disabledClasses = disabled
    ? "opacity-50 cursor-not-allowed"
    : "hover:cursor-pointer";

  const buttonClasses =
    `${baseClasses} ${colors[color]} ${disabledClasses} ${className}`.trim();

  return (
    <button disabled={disabled} className={buttonClasses} {...props}>
      {children}
    </button>
  );
}
