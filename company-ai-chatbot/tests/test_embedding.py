
from app.services.embedding_service import generate_embedding


def test_generate_embedding():
    text = "Our company provides software development services."

    embedding = generate_embedding(text)

    assert isinstance(embedding, list)
    assert len(embedding) > 0
    assert all(isinstance(value, float) for value in embedding)
