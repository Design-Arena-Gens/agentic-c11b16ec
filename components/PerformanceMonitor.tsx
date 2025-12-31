'use client'

import { useState, useEffect } from 'react'

export default function PerformanceMonitor() {
  const [fps, setFps] = useState(60)
  const [memory, setMemory] = useState(0)
  const [loadTime, setLoadTime] = useState(0)

  useEffect(() => {
    // Measure load time
    if (typeof window !== 'undefined' && window.performance) {
      const perfData = window.performance.timing
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart
      setLoadTime(pageLoadTime)
    }

    // Monitor FPS
    let lastTime = performance.now()
    let frames = 0

    const measureFps = () => {
      frames++
      const currentTime = performance.now()
      if (currentTime >= lastTime + 1000) {
        setFps(Math.round((frames * 1000) / (currentTime - lastTime)))
        frames = 0
        lastTime = currentTime
      }
      requestAnimationFrame(measureFps)
    }

    requestAnimationFrame(measureFps)

    // Monitor memory (if available)
    const memoryInterval = setInterval(() => {
      if ((performance as any).memory) {
        const mem = (performance as any).memory
        const usedMB = mem.usedJSHeapSize / 1048576
        setMemory(Math.round(usedMB))
      }
    }, 2000)

    return () => clearInterval(memoryInterval)
  }, [])

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>⚡ Performance</h3>

      <div style={styles.metrics}>
        <div style={styles.metric}>
          <span style={styles.label}>FPS:</span>
          <span style={{
            ...styles.value,
            color: fps >= 50 ? '#10b981' : fps >= 30 ? '#f59e0b' : '#ef4444'
          }}>
            {fps}
          </span>
        </div>

        {memory > 0 && (
          <div style={styles.metric}>
            <span style={styles.label}>Memory:</span>
            <span style={styles.value}>{memory} MB</span>
          </div>
        )}

        {loadTime > 0 && (
          <div style={styles.metric}>
            <span style={styles.label}>Load:</span>
            <span style={styles.value}>{(loadTime / 1000).toFixed(2)}s</span>
          </div>
        )}
      </div>

      <div style={styles.status}>
        <div style={{
          ...styles.statusDot,
          background: fps >= 50 ? '#10b981' : fps >= 30 ? '#f59e0b' : '#ef4444'
        }}></div>
        {fps >= 50 ? 'Excellent' : fps >= 30 ? 'Good' : 'Poor'}
      </div>
    </div>
  )
}

const styles = {
  container: {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '15px',
    padding: '20px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
  },
  title: {
    fontSize: '1.2rem',
    marginBottom: '15px',
  },
  metrics: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '12px',
    marginBottom: '15px',
  },
  metric: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
  },
  label: {
    fontSize: '0.9rem',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  value: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
  },
  status: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    fontSize: '0.95rem',
  },
  statusDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
}
