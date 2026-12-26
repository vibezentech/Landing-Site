
import { useState } from "react";
import "./App.css";

import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { sendMessage } from "./services/chatApi";

function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      message: "Hello! 👋 Welcome to our company. How can I help you today?",
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSendMessage(question) {
    const timestamp = () =>
      new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        message: question,
        sender: "user",
        timestamp: timestamp(),
      },
    ]);

    setLoading(true);

    try {
      const data = await sendMessage(question, conversationId);

      setConversationId(data.conversation_id);

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          message: data.response,
          sender: "bot",
          timestamp: timestamp(),
        },
      ]);
    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          message: error.message,
          sender: "bot",
          timestamp: timestamp(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-container">
      <div className="app-container">
        <header className="chat-header">
          <div className="brand-mark">✣</div>

          <div className="header-info">
            <h2>Customer Support</h2>
            <div className="online-status">
              <span className="status-dot"></span>
              Online
            </div>
          </div>

          <div className="header-actions">
            <span>×</span>
            <span>•••</span>
          </div>
        </header>

        <ChatWindow messages={messages} loading={loading} />

        <ChatInput
          onSend={handleSendMessage}
          disabled={loading}
        />
      </div>
    </main>
  );
}

export default App;
