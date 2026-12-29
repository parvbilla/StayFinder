import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./AIChat.css";

const API = "http://localhost:5000";

const AIChat = () => {

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi 👋 I'm Veda. How can I help you?" }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatRef = useRef();

  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [messages]);

  const sendMessage = async (msg) => {

    const message = msg || input;
    if (!message.trim()) return;

    setMessages(prev => [...prev, { role: "user", text: message }]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(`${API}/api/chat`, {
        message
      });

      setMessages(prev => [
        ...prev,
        { role: "bot", text: res.data.reply }
      ]);

    } catch {
      setMessages(prev => [
        ...prev,
        { role: "bot", text: "⚠️ Server error" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* FLOAT BUTTON */}
      <div className="chat-toggle" onClick={() => setOpen(!open)}>
        💬
      </div>

      {open && (
        <div className="chat-container">

          {/* HEADER */}
          <div className="chat-header">
            <div className="header-left">
              <div className="avatar">🤖</div>
              <div>
                <h4>Veda</h4>
                <span className="status">● Online</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          {/* CHAT BODY */}
          <div className="chat-body" ref={chatRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`bubble ${msg.role}`}>
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="bubble bot typing">
                <span></span><span></span><span></span>
              </div>
            )}
          </div>

          {/* INPUT */}
          <div className="chat-input">
            <input
              placeholder="Ask anything..."
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              onKeyDown={(e)=>e.key==="Enter" && sendMessage()}
            />
            <button onClick={()=>sendMessage()}>➤</button>
          </div>

        </div>
      )}
    </>
  );
};

export default AIChat;