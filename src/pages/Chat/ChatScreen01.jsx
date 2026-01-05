import { useNavigate } from "react-router-dom";
import ChatSidebar from "../../components/chat/ChatSideBar";

import plusIcon from "../../assets/icons/plus.svg";
import gridIcon from "../../assets/icons/grid.svg";
import sendIcon from "../../assets/icons/send.svg";
import manualIcon from "../../assets/icons/manual.svg";
import claudeIcon from "../../assets/icons/claude.svg";
import logoIcon from "../../assets/logo-1.svg";

const ChatScreen01 = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full flex bg-[#F7F7FB]">
      {/* Sidebar */}
      <ChatSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Top Bar (NO BORDER – FIGMA MATCH) */}
        <div className="h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#2E2453] text-white text-[12px] font-medium">
              <img src={manualIcon} className="w-3 h-3" alt="Manual" />
              Manual
            </span>

            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#2E2453] text-white text-[12px] font-medium">
              <img src={claudeIcon} className="w-3 h-3" alt="Claude" />
              Claude
            </span>
          </div>

          <button className="bg-purple-900 text-white px-4 py-2 rounded-lg text-[12px] font-medium">
            Upgrade to Pro+
          </button>
        </div>

        {/* Center Content */}
        <div className="flex-1 flex flex-col items-center pt-36">
          {/* Logo + Welcome Text (INLINE – FIGMA EXACT) */}
          <div className="flex items-center gap-2 mb-6">
            <img src={logoIcon} alt="Midora" className="w-[37px] h-[36px]" />
            <h1 className="text-[30px] font-poppins text-[#2D2D2D]">
              Welcome back at it, Irfan
            </h1>
          </div>

          {/* Input Card */}
          <div className="w-[520px] max-w-full bg-[#F3F3F8] rounded-2xl p-4 flex flex-col gap-4">
            <input
              type="text"
              placeholder="How can i help you today?"
              className="w-full px-3 py-2 rounded-xl bg-white text-[12px] outline-none placeholder:text-gray-900"
            />

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button className="w-9 h-9 rounded-lg bg-white flex items-center justify-center">
                  <img src={plusIcon} className="w-5 h-5" alt="Plus" />
                </button>

                <button className="w-9 h-9 rounded-lg bg-white flex items-center justify-center">
                  <img src={gridIcon} className="w-4 h-4" alt="Grid" />
                </button>
              </div>

              {/* SEND → NAVIGATE TO CHATSCREEN02 */}
              <button
                onClick={() => navigate("/chat02")}
                className="w-11 h-11 rounded-xl flex items-center justify-center"
              >
                <img src={sendIcon} className="w-6 h-6" alt="Send" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen01;
