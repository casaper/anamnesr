import { JSX, useEffect, useState } from 'react'

interface OllamaStatus {
  checking: boolean
  installed: boolean
  running: boolean
  error: string | null
}

export default function OllamaStatus(): JSX.Element {
  const [status, setStatus] = useState<OllamaStatus>({
    checking: true,
    installed: false,
    running: false,
    error: null
  })

  useEffect(() => {
    checkOllamaStatus()
  }, [])

  const checkOllamaStatus = async (): Promise<void> => {
    setStatus((prev) => ({ ...prev, checking: true, error: null }))

    try {
      const result = await window.api.ollama.checkStatus()
      setStatus({
        checking: false,
        installed: result.installed,
        running: result.running,
        error: null
      })
    } catch (err) {
      setStatus({
        checking: false,
        installed: false,
        running: false,
        error: err instanceof Error ? err.message : 'Failed to check Ollama status'
      })
    }
  }

  const openOllamaWebsite = (): Promise<void> => window.api.ollama.openWebsite()

  if (status.checking) {
    return (
      <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h3>Checking Ollama status...</h3>
      </div>
    )
  }

  if (status.error) {
    return (
      <div
        style={{
          padding: '20px',
          border: '1px solid #f44336',
          borderRadius: '8px'
        }}
      >
        <h3>Error</h3>
        <p>{status.error}</p>
        <button onClick={checkOllamaStatus}>Retry</button>
      </div>
    )
  }

  if (!status.installed) {
    return (
      <div
        style={{
          padding: '20px',
          border: '1px solid #ff9800',
          borderRadius: '8px'
        }}
      >
        <h3>⚠️ Ollama Not Installed</h3>
        <p>Ollama is required to run this application but is not currently installed.</p>
        <div style={{ marginTop: '15px' }}>
          <button
            onClick={openOllamaWebsite}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginRight: '10px'
            }}
          >
            Download Ollama
          </button>
          <button
            onClick={checkOllamaStatus}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Check Again
          </button>
        </div>
      </div>
    )
  }

  if (!status.running) {
    return (
      <div
        style={{
          padding: '20px',
          border: '1px solid #ff9800',
          borderRadius: '8px'
        }}
      >
        <h3>⚠️ Ollama Not Running</h3>
        <p>Ollama is installed but not currently running.</p>
        <p>
          Please start Ollama by running: <code style={{ padding: '2px 6px' }}>ollama serve</code>
        </p>
        <div style={{ marginTop: '15px' }}>
          <button
            onClick={checkOllamaStatus}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Check Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        padding: '20px',
        border: '1px solid #4CAF50',
        borderRadius: '8px'
      }}
    >
      <h3>✓ Ollama Ready</h3>
      <p>Ollama is installed and running correctly.</p>
    </div>
  )
}
