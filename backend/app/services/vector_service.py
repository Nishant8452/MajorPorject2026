import chromadb
from chromadb.config import Settings
from sentence_transformers import SentenceTransformer
import os

# Initialize ChromaDB client (persistent)
client = chromadb.PersistentClient(path="./chroma_db")

# Get or create the collection
collection = client.get_or_create_collection(name="document_chunks")

# Initialize the embedding model
model = SentenceTransformer("all-MiniLM-L6-v2")

def create_embedding(text: str):
    """Generate an embedding for the given text."""
    return model.encode(text).tolist()

def store_embedding(chunk_id: int, document_id: int, chunk_index: int, text: str):
    """Generate and store embedding in ChromaDB."""
    print("Storing chunks in vector DB...")
    print("Document ID:", document_id)
    embedding = create_embedding(text)
    
    collection.add(
        ids=[str(chunk_id)],
        embeddings=[embedding],
        metadatas=[{
            "document_id": document_id,
            "chunk_index": chunk_index
        }],
        documents=[text]
    )

def search_similar_chunks(query: str, n_results: int = 5):
    """Search for the most similar chunks for a given query."""
    results = collection.query(
        query_texts=[query],
        n_results=n_results
    )
    
    # Extract the matching text from the results
    return results["documents"][0] if results["documents"] else []

def get_document_chunks(document_id: int) -> list[str]:
    """Retrieve all stored text chunks belonging to a specific document."""
    results = collection.get(
        where={"document_id": document_id}
    )
    return results["documents"] if results and "documents" in results else []
