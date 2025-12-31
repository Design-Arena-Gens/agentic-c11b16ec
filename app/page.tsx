'use client'

import { useState, useEffect, useRef } from 'react'
import VoiceRecognition from '@/components/VoiceRecognition'
import TextToSpeech from '@/components/TextToSpeech'
import APIIntegration from '@/components/APIIntegration'
import ModuleSelector from '@/components/ModuleSelector'
import ScreenControl from '@/components/ScreenControl'
import VoiceCommands from '@/components/VoiceCommands'
import UpdateChecker from '@/components/UpdateChecker'
import PerformanceMonitor from '@/components/PerformanceMonitor'

export default function Home() {
  const [activeModule, setActiveModule] = useState('home')
  const [transcript, setTranscript] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [messages, setMessages] = useState<Array<{role: string, content: string}>>([])

  const handleVoiceInput = async (text: string) => {
    setTranscript(text)
    setIsProcessing(true)

    const newMessages = [...messages, { role: 'user', content: text }]
    setMessages(newMessages)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      })

      const data = await response.json()
      setAiResponse(data.response)
      setMessages([...newMessages, { role: 'assistant', content: data.response }])
    } catch (error) {
      setAiResponse('Error connecting to AI service')
    }

    setIsProcessing(false)
  }

  const handleCommand = (command: string) => {
    setActiveModule(command)
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🤖 AI Assistant Suite</h1>
        <p style={styles.subtitle}>Voice-Enabled • Screen Control • API Integration</p>
        <UpdateChecker />
      </header>

      <div style={styles.main}>
        <div style={styles.leftPanel}>
          <ModuleSelector
            activeModule={activeModule}
            setActiveModule={setActiveModule}
          />
          <PerformanceMonitor />
        </div>

        <div style={styles.centerPanel}>
          {activeModule === 'home' && (
            <div style={styles.welcomeCard}>
              <h2 style={styles.cardTitle}>Welcome to AI Assistant</h2>
              <p style={styles.cardText}>
                Click the microphone to start voice recognition or use voice commands
                to control the interface.
              </p>
              <div style={styles.featureGrid}>
                <FeatureCard icon="🎤" title="Voice Recognition" desc="Speech-to-text" />
                <FeatureCard icon="🔊" title="Text-to-Speech" desc="Natural voice output" />
                <FeatureCard icon="🔌" title="API Integration" desc="Connect services" />
                <FeatureCard icon="🖥️" title="Screen Control" desc="Voice commands" />
              </div>
            </div>
          )}

          {activeModule === 'voice' && (
            <div style={styles.moduleCard}>
              <VoiceRecognition onTranscript={handleVoiceInput} />
              {transcript && (
                <div style={styles.transcriptBox}>
                  <strong>You said:</strong> {transcript}
                </div>
              )}
            </div>
          )}

          {activeModule === 'tts' && (
            <div style={styles.moduleCard}>
              <TextToSpeech text={aiResponse || 'Hello, I am your AI assistant.'} />
            </div>
          )}

          {activeModule === 'api' && (
            <div style={styles.moduleCard}>
              <APIIntegration />
            </div>
          )}

          {activeModule === 'screen' && (
            <div style={styles.moduleCard}>
              <ScreenControl />
            </div>
          )}

          {activeModule === 'commands' && (
            <div style={styles.moduleCard}>
              <VoiceCommands onCommand={handleCommand} />
            </div>
          )}

          {isProcessing && (
            <div style={styles.processingBadge}>
              <div style={styles.spinner}></div>
              Processing...
            </div>
          )}
        </div>

        <div style={styles.rightPanel}>
          <div style={styles.chatBox}>
            <h3 style={styles.chatTitle}>Chat History</h3>
            <div style={styles.messages}>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    ...styles.message,
                    backgroundColor: msg.role === 'user' ? '#3b82f6' : '#8b5cf6'
                  }}
                >
                  <strong>{msg.role === 'user' ? '👤 You' : '🤖 AI'}:</strong>
                  <p>{msg.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer style={styles.footer}>
        <p>© 2024 AI Assistant Suite • Commercial License • v1.0.0</p>
        <p style={styles.androidBadge}>📱 Android Support Available</p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <div style={styles.featureCard}>
      <div style={styles.featureIcon}>{icon}</div>
      <h3 style={styles.featureTitle}>{title}</h3>
      <p style={styles.featureDesc}>{desc}</p>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  header: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    padding: '20px',
    textAlign: 'center' as const,
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
  },
  title: {
    color: 'white',
    fontSize: '2.5rem',
    marginBottom: '10px',
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: '1.1rem',
  },
  main: {
    flex: 1,
    display: 'flex',
    gap: '20px',
    padding: '20px',
    maxWidth: '1600px',
    margin: '0 auto',
    width: '100%',
  },
  leftPanel: {
    flex: '0 0 250px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  centerPanel: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  rightPanel: {
    flex: '0 0 300px',
  },
  welcomeCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '15px',
    padding: '30px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  moduleCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '15px',
    padding: '30px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  cardTitle: {
    color: 'white',
    fontSize: '2rem',
    marginBottom: '15px',
  },
  cardText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: '1.1rem',
    marginBottom: '30px',
    lineHeight: '1.6',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
  },
  featureCard: {
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    padding: '20px',
    textAlign: 'center' as const,
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  featureIcon: {
    fontSize: '3rem',
    marginBottom: '10px',
  },
  featureTitle: {
    color: 'white',
    fontSize: '1.2rem',
    marginBottom: '8px',
  },
  featureDesc: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: '0.9rem',
  },
  transcriptBox: {
    marginTop: '20px',
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '10px',
    color: 'white',
  },
  chatBox: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '15px',
    padding: '20px',
    height: '600px',
    display: 'flex',
    flexDirection: 'column' as const,
    border: '1px solid rgba(255, 255, 255, 0.2)',
  },
  chatTitle: {
    color: 'white',
    marginBottom: '15px',
    fontSize: '1.3rem',
  },
  messages: {
    flex: 1,
    overflowY: 'auto' as const,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  message: {
    padding: '12px',
    borderRadius: '10px',
    color: 'white',
  },
  processingBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '15px',
    background: 'rgba(59, 130, 246, 0.3)',
    borderRadius: '10px',
    color: 'white',
    border: '1px solid rgba(59, 130, 246, 0.5)',
  },
  spinner: {
    width: '20px',
    height: '20px',
    border: '3px solid rgba(255, 255, 255, 0.3)',
    borderTop: '3px solid white',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  footer: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    padding: '20px',
    textAlign: 'center' as const,
    color: 'white',
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  },
  androidBadge: {
    marginTop: '5px',
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.8)',
  },
}
