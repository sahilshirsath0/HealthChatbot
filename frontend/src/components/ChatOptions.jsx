import React from "react";

const ChatOptions = ({ onResponse }) => {
  const sendOption = async (tag) => {
    try {
      const res = await fetch(`http://127.0.0.1:5000/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag }),
      });
      const data = await res.json();
      if (onResponse) onResponse(data); // send response back to parent if needed
    } catch (err) {
      console.error("Error sending option:", err);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={() => sendOption("progress")}
        className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
      >
        📈 Check Progress
      </button>
      <button
        onClick={() => sendOption("concerns")}
        className="px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
      >
        💬 Share Concerns
      </button>
      <button
        onClick={() => sendOption("appointments")}
        className="px-4 py-2 rounded-lg bg-purple-500 text-white hover:bg-purple-600"
      >
        📅 Appointments
      </button>
    </div>
  );
};

export default ChatOptions;
