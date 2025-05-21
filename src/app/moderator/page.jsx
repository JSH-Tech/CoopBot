import LoginMod from "./LoginMod";
import LaCiteLogo from "@/components/LaCiteLogo";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white relative">
      <LaCiteLogo />

      <h1 className="text-2xl font-semibold mb-6 mt-4">FAQ</h1>
      <LoginMod />
    </div>
  );
}
