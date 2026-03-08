import { useState } from 'react';

// Replace this with your deployed Railway/Render URL after deployment
const API_URL = 'https://deepspace-backend-basics.vercel.app';

export default function Widget() {
  const [name, setName] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const callAPI = async () => {
    if (!name.trim()) return;

    setLoading(true);
    setError('');
    setResult('');

    try {
      const res = await fetch(`${API_URL}/api/hello`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });

      if (!res.ok) throw new Error('API request failed');

      const data = await res.json();
      setResult(data.message);
    } catch (err) {
      setError('Failed to reach the API. Check your URL and CORS settings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h2 style={{ marginBottom: '16px' }}>DeepSpace Hello Widget</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && callAPI()}
        style={{
          width: '100%',
          padding: '8px 12px',
          fontSize: '16px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          marginBottom: '12px',
          boxSizing: 'border-box',
        }}
      />

      <button
        onClick={callAPI}
        disabled={loading || !name.trim()}
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          backgroundColor: loading ? '#aaa' : '#4f46e5',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? 'Calling API...' : 'Say Hello'}
      </button>

      {result && (
        <p style={{ marginTop: '16px', fontSize: '18px', color: '#16a34a' }}>
          {result}
        </p>
      )}

      {error && (
        <p style={{ marginTop: '16px', fontSize: '14px', color: '#dc2626' }}>
          {error}
        </p>
      )}
    </div>
  );
}
