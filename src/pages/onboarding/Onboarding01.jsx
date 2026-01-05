import React from "react";
import { useNavigate } from "react-router-dom";

// Logo / Icon
import Logo from "../../assets/logo-1.svg";

// Feature Icons (SVG)
import IconDoc from "../../assets/icon-doc.svg";
import IconIdea from "../../assets/icon-idea.svg";
import IconAutomation from "../../assets/icon-automation.svg";
import IconCollab from "../../assets/icon-collab.svg";

const Onboarding01 = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white w-screen h-screen flex flex-col items-center justify-center">
      {/* ================= CONTAINER (Figma Frame Size) ================= */}
      <div
        className="flex flex-col items-center text-center px-6 py-8"
        style={{
          width: "393px", // Figma width
          height: "594px", // Figma height
        }}
      >
        {/* Logo */}
        <img src={Logo} alt="Medora Logo" className="h-10 mb-5 self-start" />

        {/* Title */}
        <h1 className="font-semibold text-[#2E2453] text-[28px] leading-[34px] mb-2">
          Hey there, I’m medora
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-[14px] leading-[20px] mb-8">
          Your all-in-one AI partner, powered by GPT, Gemini, and Claude.
          Smarter answers. Faster workflows. Deeper insights.
        </p>

        {/* Features List */}
        <div className="flex flex-col gap-4 text-left mb-8 max-w-[320px]">
          <div className="flex items-start gap-3 text-gray-400 text-[14px] leading-[20px]">
            <img src={IconDoc} className="h-5 mt-1" />
            <span>Summarize complex documents in seconds</span>
          </div>

          <div className="flex items-start gap-3 text-gray-400 text-[14px] leading-[20px]">
            <img src={IconIdea} className="h-5 mt-1" />
            <span>Generate fresh ideas and creative content</span>
          </div>

          <div className="flex items-start gap-3 text-gray-400 text-[14px] leading-[20px]">
            <img src={IconAutomation} className="h-5 mt-1" />
            <span>Automate repetitive tasks to save time</span>
          </div>

          <div className="flex items-start gap-3 text-gray-400 text-[14px] leading-[20px]">
            <img src={IconCollab} className="h-5 mt-1" />
            <span>Collaborate with AI that adapts to your goals</span>
          </div>
        </div>

        {/* Privacy Text */}
        <p className="text-gray-400 text-[12px] leading-[16px] mb-6 max-w-[320px]">
          We use chat and code sessions to train medora.ai. You can change
          settings anytime in our{" "}
          <span className="underline cursor-pointer">Privacy section</span>.
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/Onboarding02")}
          className="bg-[#2E2453] text-white px-10 py-3 rounded-lg w-full"
        >
          Continue with email
        </button>

        {/* Footer inside the same container */}
        <footer className="text-gray-400 text-[10px] mt-8">
          All rights reserved@ 2025, medora.ai, You can view our{" "}
          <span className="underline cursor-pointer">Privacy Policy</span> here
        </footer>
      </div>
    </div>
  );
};

export default Onboarding01;
