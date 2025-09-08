import { useState } from "react";

const ChatInput = ({ onSend, isLoading }) => {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSend({ text: text.trim(), file });
    setText("");
    setFile(null);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow-inner flex items-center space-x-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message..."
        className="flex-1 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <label className="cursor-pointer text-blue-600 hover:text-blue-800">
        <input
          type="file"
          accept="image/*,.pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="hidden"
        />
        📎
      </label>

      <button
        type="submit"
        disabled={isLoading}
        className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition disabled:opacity-50"
      >
        ➤
      </button>

      {file && (
        <span className="ml-2 text-sm text-gray-600">File: {file.name}</span>
      )}
    </form>
  );
};

export default ChatInput;
