'use client'

import { useState } from 'react'

export default function APIIntegration() {
  const [apiKey, setApiKey] = useState('')
  const [endpoint, setEndpoint] = useState('')
  const [method, setMethod] = useState('GET')
  const [requestBody, setRequestBody] = useState('')
  const [response, setResponse] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleAPICall = async () => {
    setIsLoading(true)
    setResponse('')

    try {
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey && { 'Authorization': `Bearer ${apiKey}` }),
        },
      }

      if (method !== 'GET' && requestBody) {
        options.body = requestBody
      }

      const res = await fetch(endpoint, options)
      const data = await res.json()
      setResponse(JSON.stringify(data, null, 2))
    } catch (error: any) {
      setResponse(`Error: ${error.message}`)
    }

    setIsLoading(false)
  }

  const presetAPIs = [
    { name: 'Weather API', endpoint: 'https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=demo' },
    { name: 'News API', endpoint: 'https://newsapi.org/v2/top-headlines?country=in&apiKey=demo' },
    { name: 'Currency API', endpoint: 'https://api.exchangerate-api.com/v4/latest/USD' },
  ]

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🔌 API Integration</h2>
      <p style={styles.subtitle}>Connect to external services</p>

      <div style={styles.presets}>
        <label style={styles.label}>Quick Presets:</label>
        <div style={styles.presetButtons}>
          {presetAPIs.map((api, idx) => (
            <button
              key={idx}
              onClick={() => setEndpoint(api.endpoint)}
              style={styles.presetButton}
            >
              {api.name}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label}>API Key (Optional):</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Enter API key..."
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Endpoint URL:</label>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            placeholder="https://api.example.com/endpoint"
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Method:</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            style={styles.select}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>

        {method !== 'GET' && (
          <div style={styles.field}>
            <label style={styles.label}>Request Body (JSON):</label>
            <textarea
              value={requestBody}
              onChange={(e) => setRequestBody(e.target.value)}
              placeholder='{"key": "value"}'
              style={styles.textarea}
              rows={4}
            />
          </div>
        )}

        <button
          onClick={handleAPICall}
          disabled={isLoading || !endpoint}
          style={{
            ...styles.button,
            background: isLoading || !endpoint ? '#6b7280' : '#3b82f6',
            cursor: isLoading || !endpoint ? 'not-allowed' : 'pointer',
          }}
        >
          {isLoading ? '⏳ Loading...' : '🚀 Send Request'}
        </button>
      </div>

      {response && (
        <div style={styles.responseBox}>
          <h3 style={styles.responseTitle}>Response:</h3>
          <pre style={styles.response}>{response}</pre>
        </div>
      )}

      <div style={styles.features}>
        <div style={styles.feature}>✓ RESTful API support</div>
        <div style={styles.feature}>✓ Custom headers</div>
        <div style={styles.feature}>✓ Multiple methods</div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    color: 'white',
  },
  title: {
    fontSize: '2rem',
    marginBottom: '10px',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: '20px',
  },
  presets: {
    marginBottom: '20px',
  },
  presetButtons: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap' as const,
    marginTop: '10px',
  },
  presetButton: {
    padding: '8px 15px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
  },
  field: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
  },
  label: {
    fontSize: '0.95rem',
    fontWeight: 'bold',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    fontSize: '1rem',
  },
  select: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    fontSize: '1rem',
  },
  textarea: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    fontSize: '1rem',
    resize: 'vertical' as const,
    fontFamily: 'monospace',
  },
  button: {
    padding: '15px',
    fontSize: '1.1rem',
    borderRadius: '10px',
    border: 'none',
    color: 'white',
    fontWeight: 'bold',
    marginTop: '10px',
  },
  responseBox: {
    marginTop: '20px',
    padding: '15px',
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  responseTitle: {
    fontSize: '1.2rem',
    marginBottom: '10px',
  },
  response: {
    color: '#10b981',
    fontSize: '0.9rem',
    overflowX: 'auto' as const,
    fontFamily: 'monospace',
  },
  features: {
    marginTop: '20px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  feature: {
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    fontSize: '0.95rem',
  },
}
