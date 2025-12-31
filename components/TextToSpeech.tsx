'use client'

import { useState, useEffect } from 'react'

interface TextToSpeechProps {
  text: string
}

export default function TextToSpeech({ text }: TextToSpeechProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [selectedVoice, setSelectedVoice] = useState<number>(0)
  const [rate, setRate] = useState(1)
  const [pitch, setPitch] = useState(1)
  const [customText, setCustomText] = useState(text)

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices()
      setVoices(availableVoices)
    }

    loadVoices()
    window.speechSynthesis.onvoiceschanged = loadVoices
  }, [])

  useEffect(() => {
    setCustomText(text)
  }, [text])

  const speak = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(customText)
      if (voices[selectedVoice]) {
        utterance.voice = voices[selectedVoice]
      }
      utterance.rate = rate
      utterance.pitch = pitch

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      window.speechSynthesis.speak(utterance)
    }
  }

  const stop = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🔊 Text-to-Speech</h2>
      <p style={styles.subtitle}>Natural voice synthesis</p>

      <textarea
        value={customText}
        onChange={(e) => setCustomText(e.target.value)}
        style={styles.textarea}
        placeholder="Enter text to speak..."
        rows={6}
      />

      <div style={styles.controls}>
        <div style={styles.control}>
          <label style={styles.label}>Voice:</label>
          <select
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(Number(e.target.value))}
            style={styles.select}
          >
            {voices.map((voice, idx) => (
              <option key={idx} value={idx}>
                {voice.name} ({voice.lang})
              </option>
            ))}
          </select>
        </div>

        <div style={styles.control}>
          <label style={styles.label}>Speed: {rate.toFixed(1)}x</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            style={styles.slider}
          />
        </div>

        <div style={styles.control}>
          <label style={styles.label}>Pitch: {pitch.toFixed(1)}</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={pitch}
            onChange={(e) => setPitch(Number(e.target.value))}
            style={styles.slider}
          />
        </div>
      </div>

      <div style={styles.buttons}>
        <button
          onClick={speak}
          disabled={isSpeaking}
          style={{
            ...styles.button,
            background: isSpeaking ? '#6b7280' : '#10b981',
            cursor: isSpeaking ? 'not-allowed' : 'pointer',
          }}
        >
          {isSpeaking ? '🔊 Speaking...' : '▶️ Speak'}
        </button>

        <button
          onClick={stop}
          disabled={!isSpeaking}
          style={{
            ...styles.button,
            background: !isSpeaking ? '#6b7280' : '#ef4444',
            cursor: !isSpeaking ? 'not-allowed' : 'pointer',
          }}
        >
          ⏹️ Stop
        </button>
      </div>

      <div style={styles.features}>
        <div style={styles.feature}>✓ Multiple voices</div>
        <div style={styles.feature}>✓ Speed control</div>
        <div style={styles.feature}>✓ Pitch adjustment</div>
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
  textarea: {
    width: '100%',
    padding: '15px',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    fontSize: '1rem',
    resize: 'vertical' as const,
    marginBottom: '20px',
  },
  controls: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '15px',
    marginBottom: '20px',
  },
  control: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
  },
  label: {
    fontSize: '0.95rem',
    fontWeight: 'bold',
  },
  select: {
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    fontSize: '1rem',
  },
  slider: {
    width: '100%',
  },
  buttons: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
  },
  button: {
    flex: 1,
    padding: '15px',
    fontSize: '1.1rem',
    borderRadius: '10px',
    border: 'none',
    color: 'white',
    fontWeight: 'bold',
    transition: 'transform 0.2s',
  },
  features: {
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
