import React, { useState, useMemo } from "react";
import { findNthPrime } from "../utils/constants";

const Demo = () => {
  const [text, setText] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  // heavy operation
  // const prime = findNthPrime(text);
  const prime = useMemo(() => {
    console.log("Calculating Prime")
    return findNthPrime(text);
  }, [text]);

  return (
    <div>
      <div
        className={`m-4 p-2 w-96 h-96 border border-black ${
          isDarkTheme ? "bg-gray-400 text-white" : ""
        }`}
      >
        <div>
          <button
            className="bg-green-800"
            onClick={() => setIsDarkTheme(!isDarkTheme)}
          >
            Toggle
          </button>
        </div>

        <div>
          <input
            className="border border-black w-72 px-2"
            type="number"
            value={text}
            onChange={(e) => setText(Number(e.target.value))}
          />
        </div>

        <div>
          <h1 className="mt-4 font-bold text-xl">nth Prime : {prime}</h1>
        </div>
      </div>
    </div>
  );
};

export default Demo;
