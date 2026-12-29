import { useState } from "react";
import AIChat from "./AIChat";
import "./FloatingAIChat.css";

const FloatingAIChat = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="floating-chat">

      {!open && (
        <button className="chat-btn" onClick={() => setOpen(true)}>
          💬 AI
        </button>
      )}

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            AI Assistant
            <span onClick={() => setOpen(false)}>✖</span>
          </div>

          <AIChat setRooms={() => {}} />
        </div>
      )}

    </div>
  );
};

export default FloatingAIChat;