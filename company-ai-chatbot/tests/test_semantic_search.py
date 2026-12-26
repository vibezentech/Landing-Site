
from app.database import SessionLocal
from app.services.search_service import search_similar_chunks


def test_semantic_search():

    db = SessionLocal()

    try:
        results = search_similar_chunks(
            db,
            "What software solutions does the company offer?"
        )

        assert len(results) > 0
        assert "software development" in results[0]["content"].lower()

        print("\nSearch results:")

        for result in results:
            print(result)

    finally:
        db.close()
