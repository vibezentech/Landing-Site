
const API_URL = "http://127.0.0.1:8000";

export async function sendMessage(question, conversationId = null) {
  const response = await fetch(`${API_URL}/chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question: question,
      conversation_id: conversationId,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));

    throw new Error(
      errorData.detail || "Failed to get a response from the chatbot."
    );
  }

  return await response.json();
}
