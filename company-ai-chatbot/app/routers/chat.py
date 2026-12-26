
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Conversation
from app.services.chat_service import chat_with_company
from app.services.conversation_service import (
    create_conversation,
    save_message,
    get_conversation_history
)

router = APIRouter(
    prefix="/chat",
    tags=["Chat"]
)


class ChatRequest(BaseModel):
    question: str
    conversation_id: str | None = None


@router.post("/")
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db)
):

    if request.conversation_id:

        conversation = (
            db.query(Conversation)
            .filter(
                Conversation.conversation_id == request.conversation_id
            )
            .first()
        )

        if not conversation:
            raise HTTPException(
                status_code=404,
                detail="Conversation not found"
            )

    else:
        conversation = create_conversation(db)

    history = get_conversation_history(
        db,
        conversation.id
    )

    save_message(
        db,
        conversation.id,
        "user",
        request.question
    )

    response = chat_with_company(
        db,
        request.question,
        history
    )

    save_message(
        db,
        conversation.id,
        "assistant",
        response
    )

    return {
        "conversation_id": conversation.conversation_id,
        "response": response
    }
