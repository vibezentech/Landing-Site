
import { Bot } from "lucide-react";
import MessageBubble from "./MessageBubble";

function ChatWindow({ messages, loading }) {
  return (
    <div className="chat-window">
      {messages.map((item) => (
        <MessageBubble
          key={item.id}
          message={item.message}
          sender={item.sender}
          timestamp={item.timestamp}
        />
      ))}

      {loading && (
        <div className="message-row bot-row">
          <div className="message-avatar bot-avatar">
            <Bot size={18} />
          </div>

          <div className="message-content">
            <div className="message bot-message typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatWindow;
