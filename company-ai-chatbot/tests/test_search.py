
import math
from unittest.mock import patch, MagicMock

from app.services.search_service import (
    cosine_similarity,
    search_similar_chunks
)


def test_identical_vectors():
    assert cosine_similarity([1, 2, 3], [1, 2, 3]) == 1.0


def test_opposite_vectors():
    assert math.isclose(
        cosine_similarity([1, 2], [-1, -2]),
        -1.0
    )


def test_perpendicular_vectors():
    assert cosine_similarity([1, 0], [0, 1]) == 0.0


def test_zero_vector():
    assert cosine_similarity([0, 0], [1, 2]) == 0.0


def test_similarity_threshold_filters_chunks():

    db = MagicMock()

    chunk = MagicMock()
    chunk.id = 1
    chunk.document_id = 1
    chunk.content = "Unrelated company information."
    chunk.embedding = [1.0, 0.0]

    db.query.return_value.all.return_value = [chunk]

    with patch(
        "app.services.search_service.generate_embedding",
        return_value=[0.0, 1.0]
    ):
        results = search_similar_chunks(
            db,
            "Some unrelated question",
            similarity_threshold=0.50
        )

    assert results == []


def test_similarity_threshold_accepts_relevant_chunks():

    db = MagicMock()

    chunk = MagicMock()
    chunk.id = 1
    chunk.document_id = 1
    chunk.content = "Company provides software development."
    chunk.embedding = [1.0, 0.0]

    db.query.return_value.all.return_value = [chunk]

    with patch(
        "app.services.search_service.generate_embedding",
        return_value=[1.0, 0.0]
    ):
        results = search_similar_chunks(
            db,
            "What services do you provide?",
            similarity_threshold=0.50
        )

    assert len(results) == 1
    assert results[0]["similarity"] == 1.0
