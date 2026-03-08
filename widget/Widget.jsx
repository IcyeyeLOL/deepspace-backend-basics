import { useState } from 'react';

const API_URL = 'https://deepspace-backend-basics.vercel.app';

export default function Widget() {
  const [tab, setTab] = useState('hello');

  // Hello state
  const [name, setName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [helloLoading, setHelloLoading] = useState(false);
  const [helloError, setHelloError] = useState('');

  // Joke state
  const [joke, setJoke] = useState(null);
  const [jokeLoading, setJokeLoading] = useState(false);
  const [jokeError, setJokeError] = useState('');
  const [showPunchline, setShowPunchline] = useState(false);

  const callHello = async () => {
    if (!name.trim()) return;
    setHelloLoading(true);
    setHelloError('');
    setGreeting('');
    try {
      const res = await fetch(`${API_URL}/api/hello`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setGreeting(data.message);
    } catch {
      setHelloError('Failed to reach the API.');
    } finally {
      setHelloLoading(false);
    }
  };

  const fetchJoke = async () => {
    setJokeLoading(true);
    setJokeError('');
    setJoke(null);
    setShowPunchline(false);
    try {
      const res = await fetch(`${API_URL}/api/joke`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setJoke(data);
    } catch {
      setJokeError('Could not fetch a joke right now.');
    } finally {
      setJokeLoading(false);
    }
  };

  const styles = {
    container: { padding: '24px', fontFamily: 'sans-serif', maxWidth: '420px' },
    tabs: { display: 'flex', gap: '8px', marginBottom: '20px' },
    tab: (active) => ({
      padding: '8px 20px',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      fontWeight: active ? 'bold' : 'normal',
      backgroundColor: active ? '#4f46e5' : '#e5e7eb',
      color: active ? '#fff' : '#111',
    }),
    input: {
      width: '100%',
      padding: '8px 12px',
      fontSize: '16px',
      borderRadius: '6px',
      border: '1px solid #ccc',
      marginBottom: '12px',
      boxSizing: 'border-box',
    },
    button: (disabled) => ({
      width: '100%',
      padding: '10px',
      fontSize: '16px',
      backgroundColor: disabled ? '#aaa' : '#4f46e5',
      color: '#fff',
      border: 'none',
      borderRadius: '6px',
      cursor: disabled ? 'not-allowed' : 'pointer',
    }),
    success: { marginTop: '16px', fontSize: '18px', color: '#16a34a' },
    error: { marginTop: '16px', fontSize: '14px', color: '#dc2626' },
    jokeBox: {
      marginTop: '16px',
      padding: '16px',
      backgroundColor: '#f9fafb',
      borderRadius: '8px',
      border: '1px solid #e5e7eb',
    },
    category: { fontSize: '11px', color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase' },
    setup: { fontSize: '16px', marginBottom: '12px' },
    punchline: { fontSize: '16px', color: '#4f46e5', fontWeight: 'bold' },
    revealBtn: {
      padding: '6px 16px',
      backgroundColor: '#f3f4f6',
      border: '1px solid #d1d5db',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={{ marginBottom: '16px' }}>DeepSpace Widget</h2>

      <div style={styles.tabs}>
        <button style={styles.tab(tab === 'hello')} onClick={() => setTab('hello')}>Say Hello</button>
        <button style={styles.tab(tab === 'joke')} onClick={() => setTab('joke')}>Get a Joke</button>
      </div>

      {tab === 'hello' && (
        <>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && callHello()}
            style={styles.input}
          />
          <button
            onClick={callHello}
            disabled={helloLoading || !name.trim()}
            style={styles.button(helloLoading || !name.trim())}
          >
            {helloLoading ? 'Calling API...' : 'Say Hello'}
          </button>
          {greeting && <p style={styles.success}>{greeting}</p>}
          {helloError && <p style={styles.error}>{helloError}</p>}
        </>
      )}

      {tab === 'joke' && (
        <>
          <button
            onClick={fetchJoke}
            disabled={jokeLoading}
            style={styles.button(jokeLoading)}
          >
            {jokeLoading ? 'Fetching joke...' : 'Get a Random Joke'}
          </button>

          {joke && (
            <div style={styles.jokeBox}>
              <p style={styles.category}>{joke.category}</p>
              <p style={styles.setup}>{joke.setup}</p>
              {showPunchline ? (
                <p style={styles.punchline}>{joke.punchline}</p>
              ) : (
                <button style={styles.revealBtn} onClick={() => setShowPunchline(true)}>
                  Reveal punchline
                </button>
              )}
            </div>
          )}

          {jokeError && <p style={styles.error}>{jokeError}</p>}
        </>
      )}
    </div>
  );
}
