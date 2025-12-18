import { useState, FormEvent } from 'react';
import styles from './DocumentForm.module.css';

interface DocumentFormProps {
  onSubmit: (title: string, content: string) => Promise<void>;
  isIndexing: boolean;
  disabled?: boolean;
}

export function DocumentForm({ onSubmit, isIndexing, disabled }: DocumentFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || isIndexing || disabled) return;

    await onSubmit(title, content);
    setTitle('');
    setContent('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.titleInput}
        placeholder="Document title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={disabled}
      />
      <textarea
        className={styles.contentInput}
        placeholder="Document content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        disabled={disabled}
      />
      <button
        type="submit"
        className={styles.button}
        disabled={isIndexing || !title.trim() || !content.trim() || disabled}
      >
        {isIndexing ? 'Indexing...' : 'Add Document'}
      </button>
    </form>
  );
}
