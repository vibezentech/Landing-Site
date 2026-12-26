
import { UserRound, Bot } from "lucide-react";

function MessageBubble({ message, sender, timestamp }) {
  const isUser = sender === "user";

  return (
    <div className={`message-row ${isUser ? "user-row" : "bot-row"}`}>
      {!isUser && (
        <div className="message-avatar bot-avatar">
          <Bot size={18} />
        </div>
      )}

      <div className="message-content">
        <div className={`message ${isUser ? "user-message" : "bot-message"}`}>
          {message}
        </div>

        <span className="message-time">{timestamp}</span>
      </div>

      {isUser && (
        <div className="message-avatar user-avatar">
          <UserRound size={18} />
        </div>
      )}
    </div>
  );
}

export default MessageBubble;
