'use client'

import { useState } from 'react'

export default function ScreenControl() {
  const [brightness, setBrightness] = useState(100)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [zoom, setZoom] = useState(100)

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const adjustZoom = (level: number) => {
    setZoom(level)
    document.body.style.transform = `scale(${level / 100})`
    document.body.style.transformOrigin = 'top left'
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🖥️ Screen Control</h2>
      <p style={styles.subtitle}>Control display and navigation</p>

      <div style={styles.controls}>
        <div style={styles.control}>
          <label style={styles.label}>Brightness: {brightness}%</label>
          <input
            type="range"
            min="0"
            max="100"
            value={brightness}
            onChange={(e) => {
              const val = Number(e.target.value)
              setBrightness(val)
              document.body.style.filter = `brightness(${val}%)`
            }}
            style={styles.slider}
          />
        </div>

        <div style={styles.control}>
          <label style={styles.label}>Zoom: {zoom}%</label>
          <input
            type="range"
            min="50"
            max="150"
            value={zoom}
            onChange={(e) => adjustZoom(Number(e.target.value))}
            style={styles.slider}
          />
        </div>
      </div>

      <div style={styles.buttons}>
        <button onClick={toggleFullscreen} style={styles.button}>
          {isFullscreen ? '🔲 Exit Fullscreen' : '⛶ Fullscreen'}
        </button>
        <button onClick={scrollToTop} style={styles.button}>
          ⬆️ Scroll to Top
        </button>
        <button onClick={scrollToBottom} style={styles.button}>
          ⬇️ Scroll to Bottom
        </button>
        <button
          onClick={() => window.location.reload()}
          style={{...styles.button, background: '#f59e0b'}}
        >
          🔄 Refresh Page
        </button>
      </div>

      <div style={styles.infoBox}>
        <h3 style={styles.infoTitle}>Screen Information</h3>
        <div style={styles.info}>
          <div>Resolution: {window.screen.width} x {window.screen.height}</div>
          <div>Viewport: {window.innerWidth} x {window.innerHeight}</div>
          <div>Color Depth: {window.screen.colorDepth}-bit</div>
          <div>Pixel Ratio: {window.devicePixelRatio}x</div>
        </div>
      </div>

      <div style={styles.features}>
        <div style={styles.feature}>✓ Brightness control</div>
        <div style={styles.feature}>✓ Zoom adjustment</div>
        <div style={styles.feature}>✓ Fullscreen mode</div>
        <div style={styles.feature}>✓ Quick navigation</div>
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
  controls: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
    marginBottom: '20px',
  },
  control: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  label: {
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  slider: {
    width: '100%',
    height: '8px',
  },
  buttons: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px',
    marginBottom: '20px',
  },
  button: {
    padding: '15px',
    borderRadius: '10px',
    border: 'none',
    background: '#3b82f6',
    color: 'white',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  infoBox: {
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    marginBottom: '20px',
  },
  infoTitle: {
    fontSize: '1.2rem',
    marginBottom: '10px',
  },
  info: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
    fontSize: '0.95rem',
    color: 'rgba(255, 255, 255, 0.9)',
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
