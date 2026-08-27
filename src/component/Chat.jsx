import React, { useState, useEffect } from "react";

import { useParams } from "react-router-dom";

import { useSelector } from "react-redux";

import createSocketConnectio from "../utils/socket";

const Chat = () => {
  const [messages, setMessages] = useState([]);

  const [inputMessage, setInputMessage] = useState("");

  const { touserid } = useParams();

  const user = useSelector((state) => state.user);

  const userId = user?._id;

  // Join chat room and receive messages
  useEffect(() => {
    if (!userId || !touserid) return;

    const socket = createSocketConnectio();

    // Join room
    socket.emit("startchat", {
      userId,
      touserid,
    });

    // Receive message from other user
    socket.on("receivemessage", (messageData) => {
      setMessages((prevMessages) => [...prevMessages, messageData]);
    });

    return () => {
      socket.disconnect();
    };
  }, [userId, touserid]);

  // Send message
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const socket = createSocketConnectio();

    const messageData = {
      firstName: user.firstName,
      message: inputMessage.trim(),

      touserid,
      senderId: userId,
      createdAt: new Date().toISOString(),
    };

    // Show own message immediately
    setMessages((prevMessages) => [...prevMessages, messageData]);

    // Send message to server
    socket.emit("sendmessage", messageData);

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

          <button type="button" className="btn btn-ghost btn-circle">
            ⋮
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {messages.map((msg, index) => {
            const isOwnMessage = msg.senderId === userId;

            return (
              <div
                key={`${msg.createdAt}-${index}`}
                className={`chat ${isOwnMessage ? "chat-end" : "chat-start"}`}
              >
                {/* Receiver Avatar */}
                {!isOwnMessage && (
                  <div className="chat-image avatar">
                    <div className="w-8 rounded-full">
                      <img
                        src="https://i.pravatar.cc/150?img=12"
                        alt={msg.firstName}
                      />
                    </div>
                  </div>
                )}

                <div>
                  {/* First Name */}
                  <div className="chat-header mb-1 text-xs opacity-60">
                    {msg.firstName}
                  </div>

                  {/* Message */}
                  <div
                    className={`chat-bubble ${
                      isOwnMessage ? "chat-bubble-primary" : ""
                    }`}
                  >
                    {msg.message}
                  </div>

                  {/* Time */}
                  <div className="chat-footer opacity-50 text-xs">
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div className="p-4 bg-base-100 border-t border-base-300">
          <div className="flex items-center gap-3">
            {/* Attachment */}
            <button type="button" className="btn btn-ghost btn-circle">
              +
            </button>

            {/* Input */}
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

            {/* Send */}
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
