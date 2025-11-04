import { useState, useRef, useEffect } from "react";

export default function Conversation() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "User 1", text: "Hey! How are you?" },
    { id: 2, sender: "User 2", text: "I'm good! What about you?" },
    { id: 3, sender: "User 1", text: "Doing great! Just working on some React projects." },
    { id: 4, sender: "User 2", text: "That sounds interesting! What kind of projects?" },
  ]);
  const [input, setInput] = useState("");
  const [isUser1, setIsUser1] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (input.trim() === "") return;
    const newMessage = {
      id: Date.now(),
      sender: isUser1 ? "User 1" : "User 2",
      text: input,
    };
    setMessages([...messages, newMessage]);
    setInput("");
    setIsUser1(!isUser1);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-purple-500 p-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-white border-b p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">💬</div>
              <div>
                <h2 className="font-bold text-gray-800">Instagram Chat</h2>
                <p className="text-xs text-gray-500">Active now</p>
              </div>
            </div>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === "User 1" ? "justify-start" : "justify-end"}`}>
              <div className={`max-w-[80%] px-4 py-2 rounded-2xl ${msg.sender === "User 1" ? "bg-gray-100 text-gray-800 rounded-tl-none" : "bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-tr-none"}`}>
                <p className="text-sm">{msg.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t p-4 bg-white">
          <div className="flex space-x-4">
            <input
              type="text"
              placeholder="Message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 border rounded-full px-6 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center disabled:opacity-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}