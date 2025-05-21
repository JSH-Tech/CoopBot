export default function Button({ children, type = "default", ...props }) {
    const colors = {
      default: "bg-gray-400",
      success: "bg-green-700",
      danger: "bg-red-500",
      blue: "bg-blue-600",
    };
  
    return (
      <button
        className={`text-white py-1 px-4 rounded-full ${colors[type]} hover:opacity-90`}
        {...props}
      >
        {children}
      </button>
    );
  }
  