'use client'

import { useState, useEffect } from 'react'

export default function UpdateChecker() {
  const [updateAvailable, setUpdateAvailable] = useState(false)
  const [currentVersion, setCurrentVersion] = useState('1.0.0')
  const [latestVersion, setLatestVersion] = useState('1.0.0')

  useEffect(() => {
    checkForUpdates()
    const interval = setInterval(checkForUpdates, 3600000) // Check every hour
    return () => clearInterval(interval)
  }, [])

  const checkForUpdates = async () => {
    // Simulate update check
    const versions = ['1.0.0', '1.0.1', '1.1.0', '1.2.0']
    const latest = versions[Math.floor(Math.random() * versions.length)]
    setLatestVersion(latest)

    if (latest !== currentVersion) {
      setUpdateAvailable(true)
    }
  }

  const performUpdate = () => {
    setCurrentVersion(latestVersion)
    setUpdateAvailable(false)
    alert('Update installed successfully! Refreshing...')
    setTimeout(() => window.location.reload(), 1000)
  }

  return (
    <div style={styles.container}>
      {updateAvailable ? (
        <div style={styles.updateBadge} onClick={performUpdate}>
          🔄 Update Available: v{latestVersion}
        </div>
      ) : (
        <div style={styles.versionBadge}>
          ✓ v{currentVersion} (Up to date)
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    display: 'inline-block',
    marginTop: '10px',
  },
  updateBadge: {
    padding: '8px 15px',
    background: 'rgba(239, 68, 68, 0.3)',
    border: '1px solid rgba(239, 68, 68, 0.5)',
    borderRadius: '20px',
    color: 'white',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  versionBadge: {
    padding: '8px 15px',
    background: 'rgba(16, 185, 129, 0.3)',
    border: '1px solid rgba(16, 185, 129, 0.5)',
    borderRadius: '20px',
    color: 'white',
    fontSize: '0.9rem',
  },
}
