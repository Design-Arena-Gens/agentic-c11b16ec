'use client'

import { useState, useEffect, useRef } from 'react'

interface VoiceCommandsProps {
  onCommand: (command: string) => void
}

export default function VoiceCommands({ onCommand }: VoiceCommandsProps) {
  const [isListening, setIsListening] = useState(false)
  const [lastCommand, setLastCommand] = useState('')
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const recognitionRef = useRef<any>(null)

  const commands = [
    { command: 'home', keywords: ['home', 'ghar', 'होम'], action: 'home' },
    { command: 'voice', keywords: ['voice', 'awaz', 'आवाज़'], action: 'voice' },
    { command: 'speak', keywords: ['speak', 'bolo', 'बोलो'], action: 'tts' },
    { command: 'api', keywords: ['api', 'connect'], action: 'api' },
    { command: 'screen', keywords: ['screen', 'display', 'स्क्रीन'], action: 'screen' },
    { command: 'fullscreen', keywords: ['fullscreen', 'full screen'], action: 'fullscreen' },
    { command: 'scroll up', keywords: ['scroll up', 'upar', 'ऊपर'], action: 'scrollup' },
    { command: 'scroll down', keywords: ['scroll down', 'niche', 'नीचे'], action: 'scrolldown' },
    { command: 'refresh', keywords: ['refresh', 'reload', 'ताज़ा'], action: 'refresh' },
  ]

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = true
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = 'hi-IN'

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase()
          processCommand(transcript)
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const processCommand = (transcript: string) => {
    setLastCommand(transcript)

    for (const cmd of commands) {
      for (const keyword of cmd.keywords) {
        if (transcript.includes(keyword)) {
          executeCommand(cmd.action, transcript)
          return
        }
      }
    }

    setCommandHistory(prev => [`❌ Unknown: ${transcript}`, ...prev].slice(0, 10))
  }

  const executeCommand = (action: string, transcript: string) => {
    setCommandHistory(prev => [`✓ ${action}: ${transcript}`, ...prev].slice(0, 10))

    switch (action) {
      case 'home':
      case 'voice':
      case 'tts':
      case 'api':
      case 'screen':
        onCommand(action)
        break
      case 'fullscreen':
        document.documentElement.requestFullscreen()
        break
      case 'scrollup':
        window.scrollTo({ top: 0, behavior: 'smooth' })
        break
      case 'scrolldown':
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
        break
      case 'refresh':
        window.location.reload()
        break
    }
  }

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      recognitionRef.current?.start()
      setIsListening(true)
    }
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🎯 Voice Commands</h2>
      <p style={styles.subtitle}>Control with your voice</p>

      <button
        onClick={toggleListening}
        style={{
          ...styles.button,
          background: isListening ? '#ef4444' : '#10b981'
        }}
      >
        {isListening ? '⏹️ Stop Commands' : '🎤 Start Commands'}
      </button>

      {isListening && (
        <div style={styles.listeningBadge}>
          <div style={styles.pulse}></div>
          Listening for commands...
        </div>
      )}

      {lastCommand && (
        <div style={styles.lastCommand}>
          <strong>Last heard:</strong> {lastCommand}
        </div>
      )}

      <div style={styles.commandsList}>
        <h3 style={styles.commandsTitle}>Available Commands:</h3>
        {commands.map((cmd, idx) => (
          <div key={idx} style={styles.commandItem}>
            <span style={styles.commandName}>{cmd.command}</span>
            <span style={styles.commandKeywords}>
              {cmd.keywords.join(', ')}
            </span>
          </div>
        ))}
      </div>

      {commandHistory.length > 0 && (
        <div style={styles.history}>
          <h3 style={styles.historyTitle}>Command History:</h3>
          {commandHistory.map((cmd, idx) => (
            <div key={idx} style={styles.historyItem}>{cmd}</div>
          ))}
        </div>
      )}

      <div style={styles.features}>
        <div style={styles.feature}>✓ Multi-language support</div>
        <div style={styles.feature}>✓ Custom commands</div>
        <div style={styles.feature}>✓ Real-time recognition</div>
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
    width: '100%',
    padding: '15px',
    fontSize: '1.1rem',
    borderRadius: '10px',
    border: 'none',
    color: 'white',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '20px',
  },
  listeningBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '15px',
    background: 'rgba(16, 185, 129, 0.2)',
    borderRadius: '10px',
    border: '1px solid rgba(16, 185, 129, 0.5)',
    marginBottom: '20px',
  },
  pulse: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    background: '#10b981',
    animation: 'pulse 1.5s ease-in-out infinite',
  },
  lastCommand: {
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    marginBottom: '20px',
  },
  commandsList: {
    marginBottom: '20px',
  },
  commandsTitle: {
    fontSize: '1.2rem',
    marginBottom: '15px',
  },
  commandItem: {
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    marginBottom: '8px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '5px',
  },
  commandName: {
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  commandKeywords: {
    fontSize: '0.85rem',
    color: 'rgba(255, 255, 255, 0.7)',
  },
  history: {
    marginBottom: '20px',
  },
  historyTitle: {
    fontSize: '1.2rem',
    marginBottom: '15px',
  },
  historyItem: {
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    marginBottom: '5px',
    fontSize: '0.9rem',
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
