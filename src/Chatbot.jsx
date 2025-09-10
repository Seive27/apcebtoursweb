// Chatbot.jsx
import { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([{ role: "bot", content: "Hi! How can I help you today?" }]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages([...messages, userMessage]);

    // Send to backend AI
    const response = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await response.json();
    const botMessage = { role: "bot", content: data.reply };
    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 w-80 bg-white border rounded-lg shadow-lg flex flex-col">
      <div className="bg-blue-900 text-white p-3 rounded-t-lg">AI Support Chat</div>
      <div className="flex-1 p-3 overflow-y-auto">
        {messages.map((msg, i) => (
          <p key={i} className={msg.role === "bot" ? "text-blue-900" : "text-gray-700"}>
            <b>{msg.role === "bot" ? "Bot:" : "You:"}</b> {msg.content}
          </p>
        ))}
      </div>
      <div className="p-3 flex space-x-2">
        <input
          type="text"
          className="flex-1 border rounded p-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask me anything..."
        />
        <button className="bg-blue-900 text-white px-3 rounded" onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default Chatbot;
