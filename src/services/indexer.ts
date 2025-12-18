import { v4 as uuidv4 } from 'uuid';
import { Document, saveDocument } from './database';
import { generateEmbedding } from './embeddings';

export interface ContentToIndex {
  title: string;
  content: string;
  id?: string;
}

export async function indexContent(
  content: ContentToIndex
): Promise<Document> {
  const textToEmbed = `${content.title}\n\n${content.content}`;
  const embedding = await generateEmbedding(textToEmbed);

  const document: Document = {
    id: content.id || uuidv4(),
    title: content.title,
    content: content.content,
    embedding,
    createdAt: Date.now(),
  };

  await saveDocument(document);
  return document;
}

export async function indexBatch(
  contents: ContentToIndex[],
  onProgress?: (indexed: number, total: number) => void
): Promise<Document[]> {
  const documents: Document[] = [];

  for (let i = 0; i < contents.length; i++) {
    const doc = await indexContent(contents[i]);
    documents.push(doc);
    onProgress?.(i + 1, contents.length);
  }

  return documents;
}
