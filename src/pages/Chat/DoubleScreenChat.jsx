import React from "react";
import ChatSidebar from "../../components/chat/ChatSideBar";
import { dummyChatData } from "../../data/dummychatdata";
import plusIcon from "../../assets/icons/plus.svg";
import gridIcon from "../../assets/icons/grid.svg";
import sendIcon from "../../assets/icons/send.svg";
import manualIcon from "../../assets/icons/manual.svg";
import claudeIcon from "../../assets/icons/claude.svg";

const LeftPanel = () => {
  return (
    <div className="w-[45%] flex flex-col border border-gray-100 rounded-lg bg-white overflow-hidden">
      <div className="h-16 flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#2E2453] text-white text-[12px]">
            <img src={manualIcon} className="w-3 h-3" alt="Manual" />
            Manual
          </span>
          <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#2E2453] text-white text-[12px]">
            <img src={claudeIcon} className="w-3 h-3" alt="Claude" />
            Claude
          </span>
        </div>

        <button className="bg-purple-900 text-white px-4 py-2 rounded-lg text-[12px]">
          Upgrade to Pro+
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-4 space-y-6">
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
                {Array.isArray(msg.text)
                  ? msg.text.map((item, i) => (
                      <p
                        key={i}
                        className={item.type === "title" ? "font-semibold" : ""}
                      >
                        {item.content}
                      </p>
                    ))
                  : null}
              </div>
            </div>
          ),
        )}
      </div>

      <div className="px-6 pb-6">
        <div className="bg-[#F3F3F8] rounded-2xl p-4 flex flex-col gap-4">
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
              <button className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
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
  );
};

const RightPanel = () => {
  return (
    <div className="w-[55%] flex flex-col border border-gray-100 rounded-lg bg-white overflow-hidden">
      <div className="h-16 flex items-center justify-between px-6 border-b">
        <h3 className="text-sm font-semibold">V2 • Latest</h3>
        <div className="flex items-center gap-2">
          <button className="text-sm px-3 py-1 border rounded-md">Copy</button>
          <button className="text-sm px-3 py-1 bg-purple-900 text-white rounded-md">
            Publish
          </button>
        </div>
      </div>

      <div className="p-6 overflow-auto">
        <div className="max-w-[680px] text-[13px] text-[#2D2D2D] bg-gray-50 p-6 rounded-lg">
          <p className="mb-3 font-semibold">Assistant (V2)</p>
          <p>
            This is a static V2 assistant response shown in the right panel. It
            is read-only and presents the latest refined output for comparison.
            Use this area to review, copy, or publish the assistant's answer.
          </p>
        </div>
      </div>
    </div>
  );
};

const DoubleScreenChat = () => {
  return (
    <div className="h-screen w-full flex bg-[#F7F7FB]">
      <ChatSidebar />

      <main className="flex-1 flex flex-col bg-white p-6">
        <div className="flex gap-4 h-full">
          <LeftPanel />
          <RightPanel />
        </div>
      </main>
    </div>
  );
};

export default DoubleScreenChat;
