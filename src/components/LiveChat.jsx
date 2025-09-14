import React, { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessages } from "../utils/chatSlice";
import generateRandomName, { generateRandomMessage } from "../utils/helper";

const LiveChat = () => {
  const [liveMsg, setLiveMsg] = useState("");
  const dispatch = useDispatch();
  const chatMessages = useSelector((store) => store.chat.messages);

  useEffect(() => {
    const i = setInterval(() => {
      dispatch(
        addMessages({
          name: generateRandomName(),
          message: generateRandomMessage(20),
        })
      );
    }, 3000);
    return () => clearInterval(i);
  }, [dispatch]);

  return (
    <div>
      <div>
        <div className="w-full h-[600px] ml-2 p-2 border border-black bg-slate-100 rounded-lg overflow-y-scroll flex flex-col-reverse">
          {chatMessages.map((c, index) => (
            <ChatMessage key={index} name={c.name} message={c.message} />
          ))}
        </div>
      </div>
      <form
        className="w-full p-2 ml-2 border border-black"
        onSubmit={(e) => {
          console.log("ON FORM SUBMIT");
          e.preventDefault();
          dispatch(
            addMessages({
              name: "Akshay Saini",
              message: liveMsg,
            })
          );
          setLiveMsg("");
        }}
      >
        <input
          className="px-2 w-48 border border-back"
          type="text"
          value={liveMsg}
          onChange={(e) => {
            setLiveMsg(e.target.value);
          }}
        />
        <button className="px-2 mx-2 bg-green-100">Send </button>
      </form>
    </div>
  );
};

export default LiveChat;
