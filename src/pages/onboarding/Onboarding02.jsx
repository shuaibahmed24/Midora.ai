import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Logo / Icon
import Logo from "../../assets/logo-1.svg";
// Next / Arrow Icon
import IconNext from "../../assets/icon-next.svg";

const Onboarding02 = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  return (
    <div className="bg-white w-screen h-screen flex flex-col items-center justify-center font-sans">
      {/* ================= CONTAINER ================= */}
      <div className="flex flex-col items-center text-center px-6 w-full max-w-[450px]">
        {/* Logo */}
        <img src={Logo} alt="Medora Logo" className="h-10 mb-5  self-start" />

        {/* Heading */}
        <h1 className="font-semibold text-[#1F1F1F] text-[20px] leading-tight mb-2">
          Before we get started what we call you?
        </h1>

        {/* Subheading */}
        <p className="text-gray-400 text-[14px] mb-8">
          Tell your name to start your journey with us.
        </p>

        {/* Input Field with Icon inside */}
        <div className="relative w-full max-w-sm flex items-center">
          <input
            type="text"
            placeholder="Enter your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full py-4 pl-5 pr-14 border border-dashed border-[#5E4D74] rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-[#5E4D74] placeholder-gray-300"
          />

          {/* Action Button - 46x46px per Figma, bigger icon */}
          <button
            onClick={() => navigate("/onboarding03")}
            className="absolute right-1.5 bg-[#5E4D74] w-[46px] h-[46px] rounded-xl flex items-center justify-center shadow-md hover:opacity-90 transition-opacity"
          >
            <img src={IconNext} alt="Next" className="h-7 w-7" />{" "}
            {/* increased icon size */}
          </button>
        </div>

        {/* Footer */}
        <footer className="text-gray-400 text-[10px] mt-24">
          All rights reserved@ 2025, medora.ai, You can view our{" "}
          <span className="underline cursor-pointer">Privacy Policy</span> here
        </footer>
      </div>
    </div>
  );
};

export default Onboarding02;
