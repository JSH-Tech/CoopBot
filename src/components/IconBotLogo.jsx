export default function IconBotLogo() {
  return (
    <div
      className="flex items-center px-5 py-2 shadow space-x-6 w-fit rounded-[2rem]"
      style={{ backgroundColor: "#2563eb" }}
    >
      <span className="text-white text-xl font-medium">ChatBot LaCite</span>
      <img
        src="/image/bot.jpg"
        alt="Bot Logo"
        className="w-17 h-17 rounded-full object-cove"
      />
    </div>
  );
}
