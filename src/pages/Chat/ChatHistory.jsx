import React from "react";
import { useNavigate } from "react-router-dom";
import ChatSidebar from "../../components/chat/ChatSideBar";
import { dummyChatData } from "../../data/dummychatdata";

const ChatHistory = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full flex bg-[#F7F7FB]">
      <ChatSidebar />

      <div className="flex-1 flex flex-col bg-white">
        <div className="h-16 flex items-center justify-between px-6">
          <h2 className="text-lg font-semibold">Chat History</h2>
        </div>

        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-3xl mx-auto">
            <div className="mb-6">
              <input
                type="search"
                placeholder="Search conversations"
                className="w-full pl-4 pr-3 py-2 rounded-lg border border-gray-200 text-sm placeholder-gray-400 outline-none"
              />
            </div>

            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <ul>
                {dummyChatData.map((d) => (
                  <li key={d.id} className="border-b last:border-b-0">
                    <button
                      onClick={() => navigate("/chat02")}
                      className="w-full text-left px-4 py-4 hover:bg-gray-50 flex items-start justify-between"
                    >
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          Conversation {d.id}
                        </p>
                        <p className="text-xs text-gray-500 mt-1 truncate max-w-[480px]">
                          {typeof d.text === "string"
                            ? d.text
                            : Array.isArray(d.text)
                              ? d.text.map((t) => t.content).join(" ")
                              : ""}
                        </p>
                      </div>
                      <div className="text-xs text-gray-400 ml-4">Jan 3</div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChatHistory;
