import { openDB, DBSchema, IDBPDatabase } from 'idb';

export interface Document {
  id: string;
  title: string;
  content: string;
  embedding: number[];
  createdAt: number;
}

interface SearchDB extends DBSchema {
  documents: {
    key: string;
    value: Document;
    indexes: { 'by-created': number };
  };
}

let dbInstance: IDBPDatabase<SearchDB> | null = null;

export async function getDB(): Promise<IDBPDatabase<SearchDB>> {
  if (dbInstance) return dbInstance;

  dbInstance = await openDB<SearchDB>('local-search', 1, {
    upgrade(db) {
      const store = db.createObjectStore('documents', { keyPath: 'id' });
      store.createIndex('by-created', 'createdAt');
    },
  });

  return dbInstance;
}

export async function saveDocument(doc: Document): Promise<void> {
  const db = await getDB();
  await db.put('documents', doc);
}

export async function getAllDocuments(): Promise<Document[]> {
  const db = await getDB();
  return db.getAll('documents');
}

export async function getDocument(id: string): Promise<Document | undefined> {
  const db = await getDB();
  return db.get('documents', id);
}

export async function deleteDocument(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('documents', id);
}

export async function clearAllDocuments(): Promise<void> {
  const db = await getDB();
  await db.clear('documents');
}

export async function getDocumentCount(): Promise<number> {
  const db = await getDB();
  return db.count('documents');
}
