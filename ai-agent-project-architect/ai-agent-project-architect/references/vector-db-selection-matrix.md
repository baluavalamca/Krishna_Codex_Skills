# Vector Database and Retrieval Store Selection Matrix

## Selection Questions
- Is this local, MVP, or production?
- How many documents/chunks are expected?
- Do you need metadata filtering?
- Do you need ACL-aware retrieval?
- Do you need hybrid keyword + vector search?
- Do you need managed cloud operations?
- Do you need graph relationships?

## Common Options

### Chroma / Local Store
Use for local development, prototypes, and small demos.
Avoid for regulated enterprise production unless operational requirements are satisfied.

### FAISS
Use for local high-performance vector search when persistence and metadata features are limited or handled separately.

### PostgreSQL + pgvector
Use when the app already depends on PostgreSQL and needs simpler operations.
Good for MVP to mid-scale production with metadata filtering.

### Qdrant / Weaviate / Milvus
Use when vector search is central to the product and scale/performance matters.
Good for production vector workloads.

### Elasticsearch / OpenSearch Hybrid Search
Use when keyword search, filters, enterprise search, and hybrid retrieval are important.

### Neo4j / Graph Store
Use for Graph RAG when entity relationships, path traversal, and relationship reasoning are important.

## Default Recommendation
For most enterprise MVPs:
- PostgreSQL + pgvector for simpler operations, or
- OpenSearch/Elasticsearch for hybrid enterprise search, or
- Qdrant for dedicated vector search.

Do not select a vector DB only because it is popular. Select based on document volume, metadata filtering, ACL, hybrid search, operations, and cost.
