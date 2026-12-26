from app.database import SessionLocal
from app.services.chat_service import chat_with_company


def test_chat_with_company():

    db = SessionLocal()

    try:
        response = chat_with_company(
            db,
            "What software solutions does the company offer?"
        )

        assert isinstance(response, str)
        assert len(response) > 0

        print("\nChatbot Response:")
        print(response)

    finally:
        db.close()