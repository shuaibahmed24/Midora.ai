import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/login/Login";
import Onboarding01 from "./pages/onboarding/Onboarding01";
import Onboarding02 from "./pages/onboarding/Onboarding02";
import Onboarding03 from "./pages/onboarding/Onboarding03";

// Chat Screens
import ChatScreen01 from "./pages/Chat/ChatScreen01";
import ChatScreen02 from "./pages/Chat/ChatScreen02";
import ChatHistory from "./pages/Chat/ChatHistory";
import ChatNavListener from "./components/chat/ChatNavListener";
import DoubleScreenChat from "./pages/Chat/DoubleScreenChat";
import MidorasProducts from "./pages/MidorasProducts";

function App() {
  return (
    <Router>
      <ChatNavListener />
      <Routes>
        {/* Login / Onboarding */}
        <Route path="/" element={<Login />} />
        <Route path="/onboarding01" element={<Onboarding01 />} />
        <Route path="/onboarding02" element={<Onboarding02 />} />
        <Route path="/onboarding03" element={<Onboarding03 />} />

        {/* Chat Module */}
        <Route path="/chat01" element={<ChatScreen01 />} />
        <Route path="/chat02" element={<ChatScreen02 />} />
        <Route path="/chat-history" element={<ChatHistory />} />
        <Route path="/double-chat" element={<DoubleScreenChat />} />
        <Route path="/midoras" element={<MidorasProducts />} />
      </Routes>
    </Router>
  );
}

export default App;
