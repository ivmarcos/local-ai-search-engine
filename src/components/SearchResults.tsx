import { SearchResult } from '../services/search';
import styles from './SearchResults.module.css';

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
}

export function SearchResults({ results, query }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className={styles.noResults}>
        <p>No results found for "{query}"</p>
        <p className={styles.hint}>
          Try different words or phrases that describe what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.results}>
      <p className={styles.count}>
        Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
      </p>
      {results.map((result) => (
        <div key={result.document.id} className={styles.resultCard}>
          <div className={styles.header}>
            <h3 className={styles.title}>{result.document.title}</h3>
            <span className={styles.score}>
              {(result.score * 100).toFixed(1)}% match
            </span>
          </div>
          <p className={styles.content}>{result.document.content}</p>
          <div className={styles.meta}>
            <span>
              Indexed {new Date(result.document.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
