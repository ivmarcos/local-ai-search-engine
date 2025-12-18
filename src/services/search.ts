import { Document, getAllDocuments } from './database';
import { generateEmbedding } from './embeddings';

function cosineSimilarity(a: number[], b: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  const magnitude = Math.sqrt(normA) * Math.sqrt(normB);
  return magnitude === 0 ? 0 : dotProduct / magnitude;
}

export interface SearchResult {
  document: Document;
  score: number;
}

export async function search(
  query: string,
  limit: number = 10,
  minScore: number = 0
): Promise<SearchResult[]> {
  const queryEmbedding = await generateEmbedding(query);
  const documents = await getAllDocuments();

  const results: SearchResult[] = documents
    .map((doc) => ({
      document: doc,
      score: cosineSimilarity(queryEmbedding, doc.embedding),
    }))
    .filter((result) => result.score >= minScore);

  results.sort((a, b) => b.score - a.score);

  return results.slice(0, limit);
}

export async function searchWithEmbedding(
  queryEmbedding: number[],
  documents: Document[],
  limit: number = 10,
  minScore: number = 0
): Promise<SearchResult[]> {
  const results: SearchResult[] = documents
    .map((doc) => ({
      document: doc,
      score: cosineSimilarity(queryEmbedding, doc.embedding),
    }))
    .filter((result) => result.score >= minScore);

  results.sort((a, b) => b.score - a.score);

  return results.slice(0, limit);
}
