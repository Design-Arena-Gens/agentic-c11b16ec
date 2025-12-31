'use client'

import { useState, useEffect, useRef } from 'react'

interface VoiceRecognitionProps {
  onTranscript: (text: string) => void
}

export default function VoiceRecognition({ onTranscript }: VoiceRecognitionProps) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = true
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = 'hi-IN'

        recognitionRef.current.onresult = (event: any) => {
          let interim = ''
          let final = ''

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              final += transcript + ' '
            } else {
              interim += transcript
            }
          }

          setInterimTranscript(interim)
          if (final) {
            setTranscript(prev => prev + final)
            onTranscript(final.trim())
          }
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [onTranscript])

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      setTranscript('')
      setInterimTranscript('')
      recognitionRef.current?.start()
      setIsListening(true)
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎤 Voice Recognition</h2>
      <p style={styles.subtitle}>Supports Hindi & English</p>

      <button
        onClick={toggleListening}
        style={{
          ...styles.button,
          background: isListening ? '#ef4444' : '#3b82f6'
        }}
      >
        {isListening ? '⏹️ Stop Listening' : '🎤 Start Listening'}
      </button>

      {isListening && (
        <div style={styles.listeningIndicator}>
          <div style={styles.pulse}></div>
          Listening...
        </div>
      )}

      {(transcript || interimTranscript) && (
        <div style={styles.transcriptBox}>
          <h3 style={styles.transcriptTitle}>Transcript:</h3>
          <p style={styles.transcript}>
            {transcript}
            <span style={styles.interim}>{interimTranscript}</span>
          </p>
        </div>
      )}

      <div style={styles.features}>
        <div style={styles.feature}>✓ Real-time transcription</div>
        <div style={styles.feature}>✓ Multi-language support</div>
        <div style={styles.feature}>✓ Continuous recognition</div>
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
  button: {
    padding: '15px 30px',
    fontSize: '1.1rem',
    borderRadius: '10px',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'transform 0.2s',
    width: '100%',
  },
  listeningIndicator: {
    marginTop: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '15px',
    background: 'rgba(239, 68, 68, 0.2)',
    borderRadius: '10px',
    border: '1px solid rgba(239, 68, 68, 0.5)',
  },
  pulse: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#ef4444',
    animation: 'pulse 1.5s ease-in-out infinite',
  },
  transcriptBox: {
    marginTop: '20px',
    padding: '20px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  transcriptTitle: {
    fontSize: '1.2rem',
    marginBottom: '10px',
  },
  transcript: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
  },
  interim: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontStyle: 'italic',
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
