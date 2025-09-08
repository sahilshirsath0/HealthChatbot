import React, { useState, useRef, useEffect } from "react";
import ChatHeader from "./ChatHeader";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";
import axios from "axios";
import ChatOptions from "./ChatOptions";

const ChatApp = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const chatEndRef = useRef(null);
  const handleResponse = (data) => {
    console.log("Bot response:", data.response);
  };

  const patientData = {
    patient_id: "P-45678",
    name: "Alex Johnson",
    vitals: { blood_pressure: "high", heart_rate: "normal", temperature: "normal" },
    symptoms: ["headache", "nausea"],
    medication_schedule: "daily, 8 AM",
    last_checkin: "2023-10-27",
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async ({ text, file }) => {
    if ((!text && !file) || isLoading) return;

    // Display user message immediately
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: text || `📎 ${file?.name}` },
    ]);

    const formData = new FormData();
    formData.append("patient_data", JSON.stringify(patientData));
    if (text) formData.append("message", text);
    if (file) formData.append("file", file);

    setIsLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:5000/chat", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(res);

      const data = res.data;
      setMessages((prev) => [...prev, { sender: "bot", text: data.response }]);
    } catch (err) {
        console.log(err)
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Something went wrong. Try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 font-inter">
      <ChatHeader />
      <ChatWindow messages={messages} isLoading={isLoading} chatEndRef={chatEndRef} />
      <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Chatbot Options</h1>
      <ChatOptions userId="123" onResponse={handleResponse} />
    </div>
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatApp;
