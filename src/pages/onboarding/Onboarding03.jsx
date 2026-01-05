import React from "react";
import { useNavigate } from "react-router-dom";

// Logo
import Logo from "../../assets/logo-1.svg";

const Onboarding03 = () => {
  const navigate = useNavigate();

  const topics = [
    "Research & Analysis",
    "Content & Creativity",
    "Strategy & Problem Solving",
    "Productivity & Automation",
    "Design & Creativity",
    "Coding & Developing",
  ];

  return (
    <div className="bg-white w-screen h-screen flex flex-col items-center justify-center font-sans">
      {/* ================= CONTAINER ================= */}
      <div
        className="flex flex-col items-start px-6"
        style={{ width: "393px", height: "594px" }}
      >
        {/* Logo */}
        <img src={Logo} alt="Medora Logo" className="h-10 mb-5 mt-20" />

        {/* Heading */}
        <h1
          className="font-semibold text-[#1F1F1F] text-[20px] leading-[28px] mb-2"
          style={{ whiteSpace: "nowrap" }}
        >
          What are you into? Pick any three topics to explore
        </h1>

        {/* Subheading */}
        <p className="text-gray-400 text-[14px] leading-[20px] mb-6">
          Tell your name to start your journey with us.
        </p>

        {/* Topics */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-3 mb-8">
          {topics.map((topic, index) => (
            <button
              key={index}
              className="flex items-center justify-center px-3 py-2 rounded-lg text-[12px] leading-[16px] border border-[#D3CFE1] bg-[#F0EDF6] text-[#5E4D74]"
              style={{ minWidth: "160px", height: "36px" }}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Next Button → Chat Screen */}
        <button
          onClick={() => navigate("/chat01")}
          className="bg-[#2E2453] text-white text-[14px] font-semibold px-10 py-3 rounded-lg mb-4"
        >
          Lets Go Next
        </button>

        {/* Footer */}
        <footer className="text-gray-400 text-[10px] mt-auto">
          All rights reserved@ 2025, medora.ai, You can view our{" "}
          <span className="underline cursor-pointer">Privacy Policy</span> here
        </footer>
      </div>
    </div>
  );
};

export default Onboarding03;
