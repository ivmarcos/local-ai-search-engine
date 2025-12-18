# Local AI Search Engine

A semantic search engine that runs entirely on your machine. No cloud APIs, no vector databases, just local embeddings with Ollama and IndexedDB storage.

## Features

- Semantic search using cosine similarity on embeddings
- Local embedding generation via Ollama
- Browser-based storage with IndexedDB
- Real-time connection status monitoring
- Sample documents for quick testing
- Clean, modern React UI

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- [Ollama](https://ollama.ai/) installed and running

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ivmarcos/local-ai-search-engine.git
   cd local-ai-search-engine/app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Pull the embedding model:
   ```bash
   ollama pull nomic-embed-text
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

### Adding Documents

1. Enter a title and content in the "Add Document" form
2. Click "Add Document" to generate embeddings and store
3. Or click "Load Sample Documents" to add example content

### Searching

1. Type a natural language query in the search box
2. Press Enter or click "Search"
3. Results are ranked by semantic similarity (shown as percentage match)

### Example Searches

Try these searches with the sample documents:
- "I can't log in" → Finds password reset article
- "stop my subscription" → Finds billing FAQ
- "protect my account" → Finds security article
- "download my information" → Finds data export article

## Project Structure

```
src/
├── components/          # React UI components
│   ├── DocumentForm     # Add new documents
│   ├── DocumentList     # View indexed documents
│   ├── SampleData       # Load example documents
│   ├── SearchBox        # Search input
│   ├── SearchResults    # Display results
│   └── StatusBanner     # Ollama connection status
├── services/            # Core functionality
│   ├── chunker.ts       # Text chunking utilities
│   ├── database.ts      # IndexedDB operations
│   ├── embeddings.ts    # Ollama API client
│   ├── indexer.ts       # Document indexing
│   └── search.ts        # Semantic search
├── App.tsx              # Main application
└── main.tsx             # Entry point
```

## How It Works

1. **Indexing**: When you add a document, the app sends the text to Ollama's local API to generate a 768-dimensional embedding vector. The document and its embedding are stored in IndexedDB.

2. **Searching**: When you search, the query is converted to an embedding using the same model. The app computes cosine similarity between the query embedding and all stored document embeddings, returning the most similar results.

3. **Storage**: All data stays in your browser's IndexedDB. Nothing is sent to external servers (except Ollama running on localhost).

## Technologies

- [React](https://react.dev/) 18
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Ollama](https://ollama.ai/) with nomic-embed-text model
- [idb](https://github.com/jakearchibald/idb) for IndexedDB

## Configuration

The embedding model and Ollama URL can be changed in `src/services/embeddings.ts`:

```typescript
const OLLAMA_URL = 'http://localhost:11434';
const MODEL = 'nomic-embed-text';
```

## Troubleshooting

**"Ollama not detected"**
- Make sure Ollama is running: `ollama serve`
- Check it's accessible at http://localhost:11434

**"Model not found"**
- Pull the model: `ollama pull nomic-embed-text`

**CORS errors**
- Ollama should allow localhost requests by default
- If issues persist, check Ollama's CORS settings

## License

MIT
