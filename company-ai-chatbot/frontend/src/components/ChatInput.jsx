
import { useState } from "react";

function ChatInput({ onSend, disabled }) {
  const [input, setInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const question = input.trim();

    if (!question || disabled) return;

    onSend(question);
    setInput("");
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Type a message..."
        value={input}
        onChange={(event) => setInput(event.target.value)}
        disabled={disabled}
      />

      <button type="submit" disabled={disabled || !input.trim()}>
        ➤
      </button>
    </form>
  );
}

export default ChatInput;
