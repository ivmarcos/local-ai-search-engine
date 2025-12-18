export interface Chunk {
  text: string;
  startIndex: number;
  endIndex: number;
}

export function chunkText(
  text: string,
  maxLength: number = 500,
  overlap: number = 50
): Chunk[] {
  const chunks: Chunk[] = [];
  let start = 0;

  while (start < text.length) {
    let end = start + maxLength;

    // Try to break at sentence boundary
    if (end < text.length) {
      const lastPeriod = text.lastIndexOf('.', end);
      if (lastPeriod > start + maxLength / 2) {
        end = lastPeriod + 1;
      }
    }

    chunks.push({
      text: text.slice(start, end).trim(),
      startIndex: start,
      endIndex: Math.min(end, text.length),
    });

    start = end - overlap;
    if (start >= text.length) break;
  }

  return chunks;
}

export function chunkByParagraphs(
  text: string,
  maxLength: number = 1000
): Chunk[] {
  const paragraphs = text.split(/\n\n+/);
  const chunks: Chunk[] = [];
  let currentChunk = '';
  let startIndex = 0;
  let currentStart = 0;

  for (const paragraph of paragraphs) {
    if (currentChunk.length + paragraph.length > maxLength && currentChunk.length > 0) {
      chunks.push({
        text: currentChunk.trim(),
        startIndex: currentStart,
        endIndex: startIndex,
      });
      currentChunk = paragraph;
      currentStart = startIndex;
    } else {
      currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
    }
    startIndex += paragraph.length + 2;
  }

  if (currentChunk.trim()) {
    chunks.push({
      text: currentChunk.trim(),
      startIndex: currentStart,
      endIndex: text.length,
    });
  }

  return chunks;
}
