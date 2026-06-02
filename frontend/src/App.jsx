import { useState } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [results, setResults] = useState([]);

  // TODO for Candidate:
  // 1. Connect to the backend stream (REST, WebSocket, or SSE)
  // 2. Handle the data bottleneck: 300ms frames vs 800ms analysis
  // 3. Render matching timestamps efficiently without performance degradation
  // 4. Track and display how many frames were dropped
  // 5. Ensure Start/Stop cleanly manages connections and memory

  const handleStart = () => {
    if (!query.trim()) return;
    setIsStreaming(true);
    setResults([]);
    // TODO: Start the stream connection here
  };

  const handleStop = () => {
    setIsStreaming(false);
    // TODO: Cleanly close the stream connection here
  };

  return (
    <div style={{ width: '600px' }}>
      <h1 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>
        Live Video Search
      </h1>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search query..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          disabled={isStreaming}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '6px',
            border: '1px solid #333',
            background: '#1a1a1a',
            color: '#e0e0e0',
          }}
        />
        <button
          onClick={handleStart}
          disabled={isStreaming || !query.trim()}
          style={{
            padding: '10px 18px',
            borderRadius: '6px',
            border: 'none',
            background: isStreaming ? '#333' : '#3b82f6',
            color: '#fff',
            cursor: isStreaming ? 'not-allowed' : 'pointer',
          }}
        >
          Start Stream
        </button>
        <button
          onClick={handleStop}
          disabled={!isStreaming}
          style={{
            padding: '10px 18px',
            borderRadius: '6px',
            border: 'none',
            background: !isStreaming ? '#333' : '#ef4444',
            color: '#fff',
            cursor: !isStreaming ? 'not-allowed' : 'pointer',
          }}
        >
          Stop Stream
        </button>
      </div>

      <div
        style={{
          background: '#1a1a1a',
          border: '1px solid #333',
          borderRadius: '8px',
          padding: '16px',
          minHeight: '300px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.875rem', color: '#888' }}>
          <span>Results</span>
          <span>TODO: Show dropped frames count here</span>
        </div>

        {results.length === 0 && (
          <p style={{ color: '#666', fontSize: '0.875rem' }}>
            No matches yet. Start the stream to begin.
          </p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {results.map((r, i) => (
            <div
              key={i}
              style={{
                padding: '10px 12px',
                background: '#0f0f0f',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontFamily: 'monospace',
              }}
            >
              {r.timestamp} — {r.frameId} — Match: {r.match ? 'YES' : 'NO'}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
