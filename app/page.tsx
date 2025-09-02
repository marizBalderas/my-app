"use client";
import { useState } from "react";
import Calculator from "./calculator/page";

export default function Home() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        setInput(eval(input).toString()); // ⚠️ eval for demo
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "C", "+",
    "=",
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6">
      <Calculator/>
      <h1 className="text-3xl font-bold text-blue-400 mb-6 tracking-wide drop-shadow-lg">
         CALCULATOR KU! 
      </h1>

      {/* Calculator container */}
      <div className="bg-gray-900/80 backdrop-blur-xl p-6 rounded-3xl shadow-2xl w-80 border border-gray-700">
        {/* Display */}
        <div className="bg-black/70 text-right text-3xl p-4 rounded-2xl mb-6 h-20 flex items-center justify-end shadow-inner text-green-400 font-mono">
          {input || "0"}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() => handleClick(btn)}
              className={`p-4 rounded-2xl text-xl font-semibold shadow-md transition transform active:scale-95
                ${
                  btn === "="
                    ? "col-span-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90"
                    : btn === "C"
                    ? "bg-gradient-to-r from-red-600 to-pink-600 text-white hover:opacity-90"
                    : ["/", "*", "-", "+"].includes(btn)
                    ? "bg-gradient-to-r from-gray-700 to-gray-600 text-blue-300 hover:opacity-90"
                    : "bg-gray-800 text-gray-200 hover:bg-gray-700"
                }`}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
