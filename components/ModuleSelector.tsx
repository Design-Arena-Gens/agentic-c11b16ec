'use client'

interface ModuleSelectorProps {
  activeModule: string
  setActiveModule: (module: string) => void
}

export default function ModuleSelector({ activeModule, setActiveModule }: ModuleSelectorProps) {
  const modules = [
    { id: 'home', icon: '🏠', name: 'Home' },
    { id: 'voice', icon: '🎤', name: 'Voice Recognition' },
    { id: 'tts', icon: '🔊', name: 'Text-to-Speech' },
    { id: 'api', icon: '🔌', name: 'API Integration' },
    { id: 'screen', icon: '🖥️', name: 'Screen Control' },
    { id: 'commands', icon: '🎯', name: 'Voice Commands' },
  ]

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>📦 Modules</h3>
      <div style={styles.modules}>
        {modules.map(module => (
          <button
            key={module.id}
            onClick={() => setActiveModule(module.id)}
            style={{
              ...styles.module,
              background: activeModule === module.id
                ? 'rgba(59, 130, 246, 0.3)'
                : 'rgba(255, 255, 255, 0.1)',
              borderColor: activeModule === module.id
                ? 'rgba(59, 130, 246, 0.8)'
                : 'rgba(255, 255, 255, 0.2)',
            }}
          >
            <span style={styles.icon}>{module.icon}</span>
            <span style={styles.name}>{module.name}</span>
          </button>
        ))}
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
  },
  title: {
    color: 'white',
    marginBottom: '15px',
    fontSize: '1.2rem',
  },
  modules: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  module: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '10px',
    border: '2px solid',
    cursor: 'pointer',
    transition: 'all 0.2s',
    color: 'white',
  },
  icon: {
    fontSize: '1.5rem',
  },
  name: {
    fontSize: '0.95rem',
    fontWeight: '500',
  },
}
