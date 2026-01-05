import { useNavigate } from "react-router-dom";
import Logo from "../../assets/logo-1.svg";
import collapseIcon from "../../assets/icons/collapse.svg";
import plusIcon from "../../assets/icons/plus.svg";
import searchIcon from "../../assets/icons/search.svg";

import midorasIcon from "../../assets/icons/midoras.svg";
import aiDetectIcon from "../../assets/icons/ai-detect.svg";
import aiHumanIcon from "../../assets/icons/ai-human.svg";
import folderIcon from "../../assets/icons/folder.svg";
import chatIcon from "../../assets/icons/chat.svg";

import avatar from "../../assets/icons/avator.png";
import downArrow from "../../assets/icons/down-arrow.svg";

const ChatSidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-[282px] h-full bg-[#F6F5FF] flex flex-col px-3 py-3">
      {/* HEADER: Logo + Collapse */}
      <div className="flex items-center justify-between mb-4">
        <img src={Logo} className="w-7 h-7" alt="Logo" />
        <button className="w-5 h-5 flex items-center justify-center">
          <img src={collapseIcon} alt="Collapse" />
        </button>
      </div>

      {/* NEW CHAT + SEARCH */}
      <div className="flex flex-col gap-3 mb-4">
        <button
          onClick={() => navigate("/chat01")}
          className="flex items-center gap-2 text-[#2D2D2D] text-[12px] px-1 py-1.5 w-full justify-start hover:bg-[#eae8ff] rounded-lg"
        >
          <img src={plusIcon} className="w-6 h-6" alt="New Chat" />
          New Chat
        </button>

        <div className="relative">
          <img
            src={searchIcon}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 opacity-70"
            alt="Search"
          />
          <input
            type="text"
            placeholder="Search Chat"
            className="w-full pl-9 pr-2 py-1.5 rounded-lg bg-white text-[12px] outline-none placeholder:text-[#8A8A8A]"
          />
        </div>
      </div>

      {/* MENU ITEMS */}
      <div className="flex flex-col gap-2.5 mb-4">
        <MenuItem
          icon={midorasIcon}
          label="Midoras"
          onClick={() => navigate("/midoras")}
        />
        <MenuItem icon={aiDetectIcon} label="AI Detection" />
        <MenuItem icon={aiHumanIcon} label="AI Humanizer" />
        <MenuItem icon={folderIcon} label="New Folder" />
        {/* Figma menu items below New Folder */}
        <MenuItem icon={chatIcon} label="Project Discussion" />
        <MenuItem icon={chatIcon} label="Project Discussion" />
        <MenuItem icon={chatIcon} label="Main Stream Media" />
      </div>

      {/* RECENTS */}
      <p className="text-[11px] text-[#8A8A8A] mb-2">Recents</p>
      <div className="flex-1 overflow-y-auto flex flex-col gap-1.5 pr-1">
        <RecentItem label="Watercolor landscape" />
        <RecentItem label="Abstract geometric shapes" />
        <RecentItem label="Portrait sketch" />
        <RecentItem label="Nature-inspired collage" />
        <RecentItem label="Visual storytelling techniques" />
        <RecentItem label="Data visualization best practices" />
        <RecentItem label="The art of infographics" />
        <RecentItem label="Creating engaging presentations" />
      </div>

      {/* USER CARD */}
      <div className="mt-3 bg-white rounded-xl p-2.5 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <img src={avatar} className="w-8 h-8 rounded-full" alt="User" />
          <div className="flex flex-col">
            <p className="text-[12px] font-semibold">Irfan Khan</p>
            <p className="text-[10px] text-gray-500">Plus Member</p>
          </div>
        </div>
        <img src={downArrow} className="w-3.5 h-3.5" alt="Dropdown" />
      </div>
    </div>
  );
};

const MenuItem = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    className="flex items-center gap-2.5 px-2 py-1.5 hover:bg-white rounded-lg cursor-pointer"
  >
    <img src={icon} className="w-4 h-4" alt={label} />
    <span className="text-[12px] font-medium text-[#2D2D2D]">{label}</span>
  </div>
);

const RecentItem = ({ label }) => (
  <div className="flex items-center px-2 py-1 rounded-lg cursor-pointer hover:bg-white">
    <span className="text-[11px] text-[#2D2D2D]">{label}</span>
  </div>
);

export default ChatSidebar;
