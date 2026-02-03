
export interface SearchResult {
  table: string;
  column: string;
  description: string;
  score?: number; // Optional relevance score
}

export interface HistoryItem {
  id: string;
  query: string;
  timestamp: number;
}

export interface ExplanationResponse {
  explanation: string;
  sqlPreview: string;
}
