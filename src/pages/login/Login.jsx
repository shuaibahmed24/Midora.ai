import React from "react";
import { useNavigate } from "react-router-dom";

/* ===================== ASSETS ===================== */
// Main Images
import Logo from "../../assets/logo.svg";
import ChatBoardImage from "../../assets/chat-board.jpg";
import UserImage from "../../assets/user-image.jpg";

// Icons
import IconGithub from "../../assets/gitHub.svg";
import IconMicrosoft from "../../assets/microsoft.svg";
import IconGoogle from "../../assets/google.svg";
import ChatGPTIcon from "../../assets/chatgpt.svg";
import GeminiIcon from "../../assets/gemini.svg";
import ClaudeIcon from "../../assets/icons/claude.svg";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* ================= HEADER ================= */}
      <header className="w-full px-10 py-6 flex items-center">
        <img src={Logo} alt="Midora Logo" className="h-6" />
      </header>

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-10 py-12 flex flex-col lg:flex-row items-center gap-24">
        {/* LEFT — LOGIN CARD */}
        <div className="w-full lg:w-1/2 bg-white shadow-xl rounded-xl p-4">
          <h1 className="text-2xl font-semibold text-center mb-5">
            All your AI.
            <br />
            One gateway.
          </h1>

          {/* Social Login */}
          <div className="flex justify-center gap-4 mb-4">
            <button className="flex items-center gap-2 border border-gray-300 px-3 py-1 rounded-lg text-sm">
              <img src={IconGithub} alt="Github" className="h-4" />
              Github
            </button>
            <button className="flex items-center gap-2 border border-gray-300 px-3 py-1 rounded-lg text-sm">
              <img src={IconMicrosoft} alt="Microsoft" className="h-4" />
              Microsoft
            </button>
            <button className="flex items-center gap-2 border border-gray-300 px-3 py-1 rounded-lg text-sm">
              <img src={IconGoogle} alt="Google" className="h-4" />
              Google
            </button>
          </div>

          <div className="text-center text-gray-400 mb-4">OR</div>

          <input
            type="email"
            placeholder="Enter your personal or work email"
            className="w-full border border-gray-300 rounded-lg p-2 mb-3 text-sm"
          />

          <button
            onClick={() => navigate("/Onboarding01")}
            className="w-full bg-purple-950 text-white py-2 rounded-lg text-sm"
          >
            Continue with email
          </button>

          <p className="text-xs text-gray-400 text-center mt-4">
            By continuing, you acknowledge our{" "}
            <span className="underline cursor-pointer">Privacy Policy</span>
          </p>

          <p className="text-center text-purple-600 mt-6 cursor-pointer">
            Learn more
          </p>
        </div>

        {/* RIGHT — IMAGE */}
        <div className="w-full lg:w-1/2">
          <img
            src={ChatBoardImage}
            alt="Chat Board"
            className="rounded-xl shadow-lg w-[90%] h-auto max-h-[460px] mx-auto"
          />
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="max-w-7xl mx-auto px-10 py-10">
        <h2 className="text-3xl font-semibold text-center mb-4">
          Where GPT, Claude, and Gemini speak as one.
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto text-center mb-16">
          Access 4 cutting-edge AI models with smart switching, advanced
          monetization tools, comprehensive financial suite, and next-generation
          interaction through chat, audio, image, and video.
        </p>

        <div className="grid grid-cols-12 gap-8 items-stretch">
          {/* LEFT — IMAGE CARD */}
          <div className="col-span-12 lg:col-span-3 bg-[#F2F2F2] rounded-[24px] overflow-hidden h-[352px]">
            <img
              src={UserImage}
              alt="User working"
              className="w-full h-full object-cover"
            />
          </div>

          {/* CENTER — FEATURE CARD */}
          <div className="relative col-span-12 lg:col-span-6 h-[352px] rounded-[24px] p-9 flex flex-col justify-between bg-gradient-to-br from-[#EFEAF7] to-[#F6F4FB]">
            {/* AI Icons */}
            <div className="absolute top-6 right-6 flex items-center gap-2">
              <img src={ChatGPTIcon} alt="ChatGPT" className="w-5 h-5" />
              <img src={ClaudeIcon} alt="Claude" className="w-5 h-5" />
              <img src={GeminiIcon} alt="Gemini" className="w-5 h-5" />
            </div>

            <div>
              <h3 className="text-[16px] font-semibold text-[#2E2453] mb-3 leading-snug max-w-[90%]">
                Where GPT, Claude, and Gemini speak as one.
              </h3>

              <p className="text-[14px] text-[#6B6B6B] leading-relaxed max-w-[95%]">
                Access 4 cutting-edge AI models with smart switching, advanced
                monetization tools, comprehensive financial suite, and
                next-generation interaction through chat, audio, image, and
                video.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button className="bg-[#2E2453] text-white text-[13px] px-5 py-2.5 rounded-full">
                Read more →
              </button>
              <button className="bg-[#E6E3F0] text-[#2E2453] text-[13px] px-5 py-2.5 rounded-full">
                Wishlist →
              </button>
            </div>
          </div>

          {/* RIGHT — STATS CARD */}
          <div className="col-span-12 lg:col-span-3 bg-[#2E2453] rounded-[24px] h-[352px] flex flex-col items-center justify-center text-center text-white">
            <h3 className="text-[36px] font-bold">500k+</h3>
            <p className="mt-2 text-purple-200 text-[14px]">
              Active users around the world
            </p>
          </div>
        </div>
      </section>

      {/* ================= PRICING ================= */}
      <section className="max-w-[1482px] mx-auto px-[80px] py-[120px]">
        <h2 className="text-[32px] font-semibold text-center mb-4">
          We Offer the Best Plans for You
        </h2>

        <p className="text-[16px] text-gray-600 text-center max-w-[720px] mx-auto mb-[88px]">
          Access 4 cutting-edge AI models with smart switching, advanced
          monetization tools, comprehensive financial suite, and next-generation
          interaction through chat, audio, image, and video.
        </p>

        {/* ROW 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[48px] mb-[88px]">
          {/* Lite */}
          <div className="bg-[#2E2453] text-white rounded-[20px] px-[32px] py-[40px] w-[360px] mx-auto">
            <h3 className="text-[20px] font-semibold mb-1">Lite</h3>
            <p className="text-[14px] text-purple-200 mb-6">Try medora</p>

            <ul className="space-y-4 text-[14px] text-purple-100">
              <li>Messages: 4,000 SM + 250 UPM</li>
              <li>5 images, 2 audio mins, 50 doc pages</li>
              <li>Light users who want to try AI assistance at a budget.</li>
              <li>Support: Community support only</li>
            </ul>

            <p className="mt-10 text-[24px] font-semibold">
              $15<span className="text-[14px] font-normal">/month</span>
            </p>
          </div>

          {/* Core */}
          <div className="bg-[#F3F3F3] rounded-[20px] px-[32px] py-[40px] w-[360px] mx-auto">
            <h3 className="text-[20px] font-semibold mb-1">Core</h3>
            <p className="text-[14px] text-gray-500 mb-6">
              For everyday productivity.
            </p>

            <ul className="space-y-4 text-[14px] text-gray-600">
              <li>Messages: 4,000 SM + 250 UPM</li>
              <li>5 images, 2 audio mins, 50 doc pages</li>
              <li>Light users who want to try AI assistance at a budget.</li>
              <li>Support: Community support only</li>
            </ul>

            <p className="mt-10 text-[24px] font-semibold">
              $29<span className="text-[14px] font-normal">/month</span>
            </p>
          </div>

          {/* Power */}
          <div className="bg-[#F3F3F3] rounded-[20px] px-[32px] py-[40px] w-[360px] mx-auto">
            <h3 className="text-[20px] font-semibold mb-1">Power</h3>
            <p className="text-[14px] text-gray-500 mb-6">
              5 - 20x more usage than core
            </p>

            <ul className="space-y-4 text-[14px] text-gray-600">
              <li>Messages: 4,000 SM + 250 UPM</li>
              <li>5 images, 2 audio mins, 50 doc pages</li>
              <li>Light users who want to try AI assistance at a budget.</li>
              <li>Support: Community support only</li>
            </ul>

            <p className="mt-10 text-[24px] font-semibold">
              $49<span className="text-[14px] font-normal">/month</span>
            </p>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[48px] max-w-[840px] mx-auto">
          {/* Power+ */}
          <div className="bg-[#F3F3F3] rounded-[20px] px-[32px] py-[40px] w-[360px] mx-auto">
            <h3 className="text-[20px] font-semibold mb-1">Power+</h3>
            <p className="text-[14px] text-gray-500 mb-6">
              5 - 20x more usage than core
            </p>

            <ul className="space-y-4 text-[14px] text-gray-600">
              <li>Messages: 4,000 SM + 250 UPM</li>
              <li>5 images, 2 audio mins, 50 doc pages</li>
              <li>Light users who want to try AI assistance at a budget.</li>
              <li>Support: Community support only</li>
            </ul>

            <p className="mt-10 text-[24px] font-semibold">
              $49<span className="text-[14px] font-normal">/month</span>
            </p>
          </div>

          {/* Custom */}
          <div className="bg-[#F3F3F3] rounded-[20px] px-[32px] py-[40px] w-[360px] mx-auto">
            <h3 className="text-[20px] font-semibold mb-1">Custom</h3>
            <p className="text-[14px] text-gray-500 mb-6">
              5 - 20x more usage than core
            </p>

            <ul className="space-y-4 text-[14px] text-gray-600">
              <li>Messages: 4,000 SM + 250 UPM</li>
              <li>5 images, 2 audio mins, 50 doc pages</li>
              <li>Light users who want to try AI assistance at a budget.</li>
              <li>Support: Community support only</li>
            </ul>

            <p className="mt-10 text-[24px] font-semibold">
              $69<span className="text-[14px] font-normal">/month</span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="max-w-5xl mx-auto px-10 py-20 -mt-10">
        <h2 className="text-3xl font-semibold text-center mb-3">
          Frequently Asked Questions
        </h2>

        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="border-b py-4 text-gray-500 flex justify-between"
          >
            <span>What is Midora and how does it work?</span>
            <span>+</span>
          </div>
        ))}
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="w-full bg-[#1F1740]/90 text-white mt-12">
        <div className="max-w-[1600px] mx-auto px-12 py-[48px] grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-[135px]">
          <div className="md:col-span-2 flex flex-col justify-between h-full">
            <img src={Logo} alt="Midora Logo" className="h-6 mb-4 opacity-90" />
            <p className="text-[11px] text-white/50 leading-relaxed max-w-[320px]">
              This site is protected by reCAPTCHA Enterprise. The Google{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>{" "}
              and{" "}
              <span className="underline cursor-pointer">
                Terms of Service
              </span>{" "}
              apply.
            </p>
          </div>

          <ul className="space-y-3 text-[13px] text-white/70">
            <li className="hover:text-white cursor-pointer">Products</li>
            <li className="hover:text-white cursor-pointer">Research</li>
            <li className="hover:text-white cursor-pointer">Careers</li>
            <li className="hover:text-white cursor-pointer">Company</li>
            <li className="hover:text-white cursor-pointer">News</li>
            <li className="hover:text-white cursor-pointer">Catalog</li>
          </ul>

          <ul className="space-y-3 text-[13px] text-white/70">
            <li className="hover:text-white cursor-pointer">
              Terms of services
            </li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">
              Your Privacy Choices
            </li>
            <li className="hover:text-white cursor-pointer">Compliance</li>
          </ul>
        </div>
      </footer>
    </div>
  );
};

export default Login;
