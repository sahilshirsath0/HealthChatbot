const ChatMessage = ({ sender, text }) => {
  const isUser = sender === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`p-4 max-w-lg rounded-xl shadow-md ${
          isUser
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-white text-gray-800 rounded-bl-none"
        }`}
      >
        <p>{text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
