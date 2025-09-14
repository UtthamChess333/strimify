import React from "react";

const ChatMessage = ({ name, message }) => {
  return (
    <div className="flex items-center shadow-sm p-2">
      <img
        alt="user"
        className="h-8"
        src="https://tse4.mm.bing.net/th/id/OIP.jixXH_Els1MXBRmKFdMQPAHaHa?pid=Api&P=0&h=180"
      />
      <span className="px-2 text-bold">{name}</span>
      <span>{message}</span>
    </div>
  );
};

export default ChatMessage;
