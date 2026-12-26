
import math

from app.models import DocumentChunk
from app.services.embedding_service import generate_embedding


def cosine_similarity(vector_a: list[float], vector_b: list[float]) -> float:

    if len(vector_a) != len(vector_b):
        return 0.0

    dot_product = sum(
        a * b for a, b in zip(vector_a, vector_b)
    )

    magnitude_a = math.sqrt(sum(a * a for a in vector_a))
    magnitude_b = math.sqrt(sum(b * b for b in vector_b))

    if magnitude_a == 0 or magnitude_b == 0:
        return 0.0

    return dot_product / (magnitude_a * magnitude_b)


def search_similar_chunks(
    db,
    query: str,
    top_k: int = 3,
    similarity_threshold: float = 0.50
):

    query_embedding = generate_embedding(query)

    chunks = db.query(DocumentChunk).all()

    results = []

    for chunk in chunks:

        if not chunk.embedding:
            continue

        similarity = cosine_similarity(
            query_embedding,
            chunk.embedding
        )

        if similarity < similarity_threshold:
            continue

        results.append({
            "chunk_id": chunk.id,
            "document_id": chunk.document_id,
            "content": chunk.content,
            "similarity": similarity
        })

    results.sort(
        key=lambda item: item["similarity"],
        reverse=True
    )

    return results[:top_k]
