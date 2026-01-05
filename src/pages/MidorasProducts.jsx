import ChatSidebar from "../components/chat/ChatSideBar";

// Midoras product images (already exported from Figma)
import aiDetectorImg from "../assets/midoras/ai-detector.png";
import plagiarismImg from "../assets/midoras/plagiarism.png";
import humanizerImg from "../assets/midoras/humanizer.png";
import stockAlertImg from "../assets/midoras/stock-alert.png";
import etfExplorerImg from "../assets/midoras/etf-explorer.png";
import dailyMarketImg from "../assets/midoras/daily-market.png";

import searchIcon from "../assets/icons/search.svg";

const products = [
  {
    id: 1,
    title: "AI Detector",
    desc: "Detect AI-Generated content with our tool and best value.",
    image: aiDetectorImg,
  },
  {
    id: 2,
    title: "Plagiarism",
    desc: "Detect AI-Generated content with our tool and best value.",
    image: plagiarismImg,
  },
  {
    id: 3,
    title: "Humanizer AI",
    desc: "Detect AI-Generated content with our tool and best value.",
    image: humanizerImg,
  },
  {
    id: 4,
    title: "Stock Price Alert",
    desc: "Detect AI-Generated content with our tool and best value.",
    image: stockAlertImg,
  },
  {
    id: 5,
    title: "ETF Explorer",
    desc: "Detect AI-Generated content with our tool and best value.",
    image: etfExplorerImg,
  },
  {
    id: 6,
    title: "Daily Market Cap",
    desc: "Detect AI-Generated content with our tool and best value.",
    image: dailyMarketImg,
  },
];

const MidorasProducts = () => {
  return (
    <div className="h-screen w-full flex bg-[#F7F7FB]">
      {/* Sidebar */}
      <ChatSidebar />

      {/* Main Content */}
      <div className="flex-1 flex justify-center overflow-y-auto">
        <div className="w-[736px] py-10">
          {/* Title */}
          <h1 className="text-[24px] font-semibold text-center text-[#2D2D2D]">
            Midora’s Products
          </h1>

          {/* Search */}
          <div className="relative mt-4">
            <input
              type="text"
              placeholder="Explore your desired product"
              className="w-full h-11 rounded-xl border border-[#E6E6F0] pl-4 pr-10 text-[13px] outline-none"
            />
            <img
              src={searchIcon}
              alt="search"
              className="w- h-4 absolute right-4 top-1/2 -translate-y-1/2 opacity-60"
            />
          </div>

          {/* Featured */}
          <div className="mt-6">
            <h2 className="text-[18px] font-semibold text-[#2D2D2D]">
              Featured
            </h2>
            <p className="text-[12px] text-[#1f1e1e] mt-1">
              Curated products pick for you will be here to add you as a
              product.
            </p>
          </div>

          {/* Products Grid */}
          <div className="mt-5 grid grid-cols-2 gap-4">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-[#ebe8eb] rounded-xl p-4 flex gap-3"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />

                <div>
                  <h3 className="text-[13px] font-semibold text-darkblue-900">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-black mt-1 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MidorasProducts;
