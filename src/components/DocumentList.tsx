import { Document } from '../services/database';
import styles from './DocumentList.module.css';

interface DocumentListProps {
  documents: Document[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function DocumentList({ documents, onDelete, onClearAll }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No documents indexed yet.</p>
        <p className={styles.hint}>
          Add some documents above to start searching.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.count}>
          {documents.length} document{documents.length !== 1 ? 's' : ''} indexed
        </span>
        <button className={styles.clearButton} onClick={onClearAll}>
          Clear All
        </button>
      </div>
      <div className={styles.list}>
        {documents.map((doc) => (
          <div key={doc.id} className={styles.documentCard}>
            <div className={styles.cardHeader}>
              <h4 className={styles.title}>{doc.title}</h4>
              <button
                className={styles.deleteButton}
                onClick={() => onDelete(doc.id)}
                aria-label="Delete document"
              >
                &times;
              </button>
            </div>
            <p className={styles.preview}>
              {doc.content.length > 150
                ? `${doc.content.substring(0, 150)}...`
                : doc.content}
            </p>
            <span className={styles.date}>
              {new Date(doc.createdAt).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
