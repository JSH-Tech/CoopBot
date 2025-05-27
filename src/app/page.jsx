import LoginModerator from "@/components/moderator/LoginModerator";
import LaCiteLogo from "@/components/LaCiteLogo";

export default function Home() {
  return (
    <div>
      <div className="pt-4 pl-4 md:pt-10 md:pl-10">
        <LaCiteLogo />
      </div>
      <div className="flex flex-col justify-center items-center ">
        <LoginModerator />
      </div>
    </div>
  );
}
