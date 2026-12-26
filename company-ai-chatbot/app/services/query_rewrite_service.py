
import os

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

CHAT_MODEL = os.getenv("GEMINI_MODEL")


def rewrite_question(
    question: str,
    conversation_history: list = None
) -> str:

    if not conversation_history:
        return question

    history_text = "\n".join(
        f"{message.role}: {message.content}"
        for message in conversation_history
    )

    prompt = f"""
You are a question rewriting assistant.

Your task is to rewrite the customer's latest question
as a standalone question using the conversation history.

Rules:
- Preserve the original meaning.
- Resolve references such as "it", "they", "their", and "that".
- Do not answer the question.
- Do not add information that is not present in the conversation.
- If the question is already standalone, keep it unchanged.
- Return ONLY the rewritten question.
- Do not include explanations or quotation marks.

Conversation History:
{history_text}

Latest Customer Question:
{question}

Standalone Question:
"""

    response = client.models.generate_content(
        model=CHAT_MODEL,
        contents=prompt
    )

    rewritten_question = (response.text or "").strip()

    return rewritten_question or question
