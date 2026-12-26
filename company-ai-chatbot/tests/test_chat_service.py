
from app.services.chat_service import generate_response


def test_generate_response():

    question = "What software solutions does the company offer?"

    context = """
    Our company provides software development services.
    We offer web development, mobile app development, and AI solutions.
    """

    response = generate_response(question, context)

    assert isinstance(response, str)
    assert len(response) > 0

    print("\nGemini Response:")
    print(response)
