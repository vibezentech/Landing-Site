from app.services.chunking_service import split_text


def test_split_text():
    text = "A" * 1200

    chunks = split_text(text)

    assert len(chunks) == 3
    assert len(chunks[0]) == 500
    assert len(chunks[1]) == 500
    assert len(chunks[2]) == 300