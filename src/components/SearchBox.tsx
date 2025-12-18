import { useState, FormEvent } from 'react';
import styles from './SearchBox.module.css';

interface SearchBoxProps {
  onSearch: (query: string) => Promise<void>;
  isSearching: boolean;
  disabled?: boolean;
}

export function SearchBox({ onSearch, isSearching, disabled }: SearchBoxProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isSearching || disabled) return;
    await onSearch(query);
  };

  return (
    <form className={styles.searchBox} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="Search by meaning, not keywords..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={disabled}
      />
      <button
        type="submit"
        className={styles.button}
        disabled={isSearching || !query.trim() || disabled}
      >
        {isSearching ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}
