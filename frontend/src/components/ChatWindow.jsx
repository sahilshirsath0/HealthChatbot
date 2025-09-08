import ChatMessage from "./ChatMessage";

const ChatWindow = ({ messages, isLoading, chatEndRef }) => {
  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-4">
      {messages.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          <p>Hello! I'm your post-care health assistant 👩‍⚕️</p>
          <p>Type a message or upload a file to begin.</p>
        </div>
      )}

      {messages.map((msg, idx) => (
        <ChatMessage key={idx} sender={msg.sender} text={msg.text} />
      ))}

      {isLoading && (
        <div className="flex justify-start">
          <div className="p-4 rounded-xl shadow-md bg-white text-gray-800 rounded-bl-none">
            <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        </div>
      )}
      <div ref={chatEndRef}></div>
    </div>
  );
};

export default ChatWindow;
