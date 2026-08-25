import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import createSocketConnectio from "../utils/socket";

const Chat = () => {
  const [messages, setMessages] = useState([
    {
      text: "hello world",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const { touserid } = useParams();

  const user = useSelector((state) => state.user);
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    const socket = createSocketConnectio();
    socket.emit("startchat", { userId, touserid });
    return () => {
      socket.disconnect();
    };
  }, [userId, touserid]);

  const handleSendMessage = () => {
    // Don't send empty messages
    if (!inputMessage.trim()) return;

    // Add new message
    setMessages((prevMessages) => [
      ...prevMessages,
      {
        text: inputMessage,
      },
    ]);

    // Clear input
    setInputMessage("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="w-full max-w-3xl h-[80vh] bg-base-200 rounded-2xl shadow-2xl border border-base-300 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 px-6 py-4 bg-base-100 border-b border-base-300">
          {/* Avatar */}
          <div className="avatar">
            <div className="w-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src="https://i.pravatar.cc/150?img=12" alt="User" />
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1">
            <h2 className="font-bold text-lg">Aamir Khan</h2>
            <p className="text-sm text-success">Online</p>
          </div>

          <button className="btn btn-ghost btn-circle">⋮</button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {/* Received */}
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="w-8 rounded-full">
                <img src="https://i.pravatar.cc/150?img=12" alt="User" />
              </div>
            </div>

            <div className="chat-header mb-1 text-xs opacity-60">Aamir</div>

            <div className="chat-bubble">Hey! How are you?</div>

            <div className="chat-footer opacity-50 text-xs">12:30 PM</div>
          </div>

          {/* Dynamic Sent Messages */}
          {messages.map((msg, index) => (
            <div className="chat chat-end" key={index}>
              <div className="chat-bubble chat-bubble-primary">{msg.text}</div>

              <div className="chat-footer opacity-50 text-xs">12:31 PM</div>
            </div>
          ))}

          {/* Received */}
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="w-8 rounded-full">
                <img src="https://i.pravatar.cc/150?img=12" alt="User" />
              </div>
            </div>

            <div className="chat-bubble">I'm doing great!</div>

            <div className="chat-footer opacity-50 text-xs">12:32 PM</div>
          </div>

          {/* Sent */}
          <div className="chat chat-end">
            <div className="chat-bubble chat-bubble-primary">
              Nice! What are you working on?
            </div>

            <div className="chat-footer opacity-50 text-xs">12:33 PM</div>
          </div>

          {/* Received */}
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="w-8 rounded-full">
                <img src="https://i.pravatar.cc/150?img=12" alt="User" />
              </div>
            </div>

            <div className="chat-bubble">I'm working on a React project.</div>

            <div className="chat-footer opacity-50 text-xs">12:34 PM</div>
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 bg-base-100 border-t border-base-300">
          <div className="flex items-center gap-3">
            <button type="button" className="btn btn-ghost btn-circle">
              +
            </button>

            <input
              type="text"
              placeholder="Type a message..."
              className="input input-bordered flex-1"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage();
                }
              }}
            />

            <button
              type="button"
              className="btn btn-primary px-6"
              onClick={handleSendMessage}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
