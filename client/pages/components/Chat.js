import React, { useEffect, useState } from "react";

const Chat = ({ socket, username, room }) => {
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);

  useEffect(() => {
    socket.on("messageResponse", (data) => {
      setMessageList((list) => [...list, data]);
    });
  }, [socket]); // 🔄 Socket bağlantısı değiştiğinde tetiklenir

  const sendMessage = async () => {
    if (!message.trim()) return; // 🔒 Boş mesaj engeli

    const messageContent = {
      username: username,
      message: message,
      room: room,
      date:
        new Date(Date.now()).getHours() +
        ":" +
        new Date(Date.now()).getMinutes().toString().padStart(2, "0"),
    };

    await socket.emit("message", messageContent);
    setMessageList((list) => [...list, messageContent]);
    setMessage("");
  };

  return (
    <div className="flex flex-col w-full h-full text-white ">
      {/* 🟣 Üst bar */}
      <div className="flex items-center justify-between h-16 px-4 border-b-2 border-white/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white shadow-lg"></div>
          <h2 className="text-xl font-semibold">💬 Chat Room</h2>
        </div>
        <button className="text-sm bg-blue-950/20 px-3 py-1 rounded-lg hover:bg-blue-950/30 transition">
          Leave
        </button>
      </div>

      {/* 💌 Mesaj alanı */}
      <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
        {messageList.map((msg, i) => {
          const isMe = msg.username === username;
          return (
            <div
              key={i}
              className={`flex flex-col ${
                isMe ? "items-end" : "items-start"
              } w-full`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl shadow-md ${
                  isMe
                    ? "bg-blue-900 text-white rounded-br-none"
                    : "bg-purple-950 text-white rounded-bl-none"
                }`}
              >
                {msg.message}
              </div>
              <span className="text-xs text-blue-900/70 mt-1">
                {isMe ? "You" : msg.username} • {msg.date}
              </span>
            </div>
          );
        })}
      </div>

      {/* 📝 Mesaj yazma alanı */}
      <div className="p-3 border-t-2 border-white/20 flex items-center gap-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2 rounded-lg bg-blue-950/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-white text-purple-800 font-semibold rounded-lg hover:bg-gray-100 transition"
        >
          Send 🚀
        </button>
      </div>
    </div>
  );
};

export default Chat;
