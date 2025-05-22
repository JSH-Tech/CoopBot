import React from "react";
import LaCiteLogo from "@/components/LaCiteLogo";
import AddQuestion from "./AddQuestion";

const page = () => {
  return (
    <div>
      <div className="pt-4 pl-4 md:pt-10 md:pl-10">
        <LaCiteLogo />
      </div>
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-2xl font-semibold mb-6 mt-4">FAQ</h1>
        <AddQuestion />
      </div>
    </div>
  );
};

export default page;
