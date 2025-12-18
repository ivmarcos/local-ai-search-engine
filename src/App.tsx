import { useState, useEffect, useCallback } from 'react';
import { SearchBox } from './components/SearchBox';
import { DocumentForm } from './components/DocumentForm';
import { SearchResults } from './components/SearchResults';
import { DocumentList } from './components/DocumentList';
import { StatusBanner } from './components/StatusBanner';
import { SampleData } from './components/SampleData';
import { indexContent } from './services/indexer';
import { search, SearchResult } from './services/search';
import {
  getAllDocuments,
  deleteDocument,
  clearAllDocuments,
  Document,
} from './services/database';
import {
  checkOllamaConnection,
  checkModelAvailable,
} from './services/embeddings';
import './App.css';

function App() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [lastQuery, setLastQuery] = useState('');
  const [isIndexing, setIsIndexing] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [hasModel, setHasModel] = useState(true);

  const loadDocuments = useCallback(async () => {
    const docs = await getAllDocuments();
    docs.sort((a, b) => b.createdAt - a.createdAt);
    setDocuments(docs);
  }, []);

  const checkConnection = useCallback(async () => {
    const connected = await checkOllamaConnection();
    setIsConnected(connected);

    if (connected) {
      const modelAvailable = await checkModelAvailable();
      setHasModel(modelAvailable);
    }
  }, []);

  useEffect(() => {
    loadDocuments();
    checkConnection();

    const interval = setInterval(checkConnection, 10000);
    return () => clearInterval(interval);
  }, [loadDocuments, checkConnection]);

  const handleIndex = async (title: string, content: string) => {
    setIsIndexing(true);
    try {
      await indexContent({ title, content });
      await loadDocuments();
    } catch (error) {
      console.error('Indexing failed:', error);
      alert('Failed to index document. Make sure Ollama is running.');
    } finally {
      setIsIndexing(false);
    }
  };

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    setLastQuery(query);
    try {
      const searchResults = await search(query);
      setResults(searchResults);
    } catch (error) {
      console.error('Search failed:', error);
      alert('Search failed. Make sure Ollama is running.');
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteDocument(id);
    await loadDocuments();
    setResults(results.filter((r) => r.document.id !== id));
  };

  const handleClearAll = async () => {
    if (
      window.confirm(
        'Are you sure you want to delete all indexed documents? This cannot be undone.'
      )
    ) {
      await clearAllDocuments();
      setDocuments([]);
      setResults([]);
    }
  };

  const isDisabled = !isConnected || !hasModel;

  return (
    <div className="app">
      <header className="header">
        <h1>Local AI Search</h1>
        <p className="subtitle">
          Semantic search powered by local embeddings. No cloud, no API keys.
        </p>
      </header>

      <main className="main">
        <StatusBanner isConnected={isConnected} hasModel={hasModel} />

        <section className="section">
          <h2>Search</h2>
          <SearchBox
            onSearch={handleSearch}
            isSearching={isSearching}
            disabled={isDisabled || documents.length === 0}
          />
          {documents.length === 0 && !isDisabled && (
            <p className="hint">Add some documents first to enable search.</p>
          )}
        </section>

        {results.length > 0 || lastQuery ? (
          <section className="section results-section">
            <h2>Results</h2>
            <SearchResults results={results} query={lastQuery} />
          </section>
        ) : null}

        <section className="section">
          <h2>Add Document</h2>
          <DocumentForm
            onSubmit={handleIndex}
            isIndexing={isIndexing}
            disabled={isDisabled}
          />
          <SampleData onDataLoaded={loadDocuments} disabled={isDisabled} />
        </section>

        <section className="section">
          <h2>Indexed Documents</h2>
          <DocumentList
            documents={documents}
            onDelete={handleDelete}
            onClearAll={handleClearAll}
          />
        </section>
      </main>

      <footer className="footer">
        <p>
          Built with{' '}
          <a
            href="https://ollama.ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ollama
          </a>{' '}
          +{' '}
          <a
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
          >
            React
          </a>{' '}
          +{' '}
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API"
            target="_blank"
            rel="noopener noreferrer"
          >
            IndexedDB
          </a>
        </p>
        <p className="repo-link">
          <a
            href="https://github.com/ivmarcos/local-ai-search-engine"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
