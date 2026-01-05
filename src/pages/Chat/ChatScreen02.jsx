import { useNavigate } from "react-router-dom";
import ChatSidebar from "../../components/chat/ChatSideBar";
import { dummyChatData } from "../../data/dummychatdata";

import plusIcon from "../../assets/icons/plus.svg";
import gridIcon from "../../assets/icons/grid.svg";
import sendIcon from "../../assets/icons/send.svg";
import manualIcon from "../../assets/icons/manual.svg";
import claudeIcon from "../../assets/icons/claude.svg";

// Figma icons
import copyIcon from "../../assets/icons/copy.svg";
import likeIcon from "../../assets/icons/like.svg";
import dislikeIcon from "../../assets/icons/dislike.svg";
import moreIcon from "../../assets/icons/more.svg";

const ChatScreen02 = () => {
  const navigate = useNavigate();
  return (
    <div className="h-screen w-full flex bg-[#F7F7FB]">
      {/* Sidebar */}
      <ChatSidebar />

      {/* Main */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#2E2453] text-white text-[12px]">
              <img src={manualIcon} className="w-3 h-3" alt="" />
              Manual
            </span>
            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#2E2453] text-white text-[12px]">
              <img src={claudeIcon} className="w-3 h-3" alt="" />
              Claude
            </span>
          </div>

          <button className="bg-purple-900 text-white px-4 py-2 rounded-lg text-[12px]">
            Upgrade to Pro+
          </button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto px-24 pt-6 pb-4 space-y-6">
          {dummyChatData.map((msg) =>
            msg.role === "user" ? (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[520px] bg-[#EEE9FF] text-[#2D2D2D] text-[13px] px-4 py-3 rounded-xl">
                  {msg.text}
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex justify-start">
                <div className="max-w-[680px] text-[13px] text-[#2D2D2D] space-y-2">
                  {msg.text.map((item, i) => {
                    if (item.type === "title") {
                      return (
                        <p key={i} className="font-semibold">
                          {item.content}
                        </p>
                      );
                    }
                    if (item.type === "paragraph") {
                      return <p key={i}>{item.content}</p>;
                    }
                    if (item.type === "bullet") {
                      return (
                        <li key={i} className="ml-5 list-disc">
                          {item.content}
                        </li>
                      );
                    }
                    return null;
                  })}

                  {/* Action Icons on next line */}
                  <div className="flex gap-2 mt-1">
                    <img
                      src={copyIcon}
                      alt="Copy"
                      className="w-4 h-4 cursor-pointer"
                    />
                    <img
                      src={likeIcon}
                      alt="Like"
                      className="w-4 h-4 cursor-pointer"
                    />
                    <img
                      src={dislikeIcon}
                      alt="Dislike"
                      className="w-4 h-4 cursor-pointer"
                    />
                    <img
                      src={moreIcon}
                      alt="More"
                      className="w-4 h-4 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            ),
          )}
        </div>

        {/* Input Bar  */}
        <div className="px-24 pb-30">
          <div className="bg-[#F3F3F8] rounded-2xl p-4 flex flex-col gap-4 ">
            <input
              type="text"
              placeholder="How can I help you today?"
              className="bg-white px-3 py-2 rounded-xl text-[12px] outline-none"
            />

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
                  <img src={plusIcon} className="w-5 h-5" alt="" />
                </button>
                <button
                  onClick={() => navigate("/double-chat")}
                  className="w-9 h-9 bg-white rounded-lg flex items-center justify-center"
                >
                  <img src={gridIcon} className="w-4 h-4" alt="" />
                </button>
              </div>

              <button className="w-11 h-11 rounded-xl flex items-center justify-center">
                <img src={sendIcon} className="w-6 h-6" alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen02;
