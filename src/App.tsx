import { useState } from 'react'
import { LiquidRectangleGauge } from './index'

function App() {
  const [value, setValue] = useState(65)
  const [color, setColor] = useState('#3b82f6')
  const [waveAmplitude, setWaveAmplitude] = useState(12)

  const codeSnippet = `import { LiquidRectangleGauge } from 'react-liquid-rectangle-gauge'

function MyComponent() {
  return (
    <LiquidRectangleGauge
      value={${value}}
      color="${color}"
      waveColor="${color}"
      waveAmplitude={${waveAmplitude}}
    />
  )
}`

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#0f172a',
      color: '#f1f5f9',
      fontFamily: 'Inter, system-ui, sans-serif',
      padding: '4rem 2rem'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: '800', 
            marginBottom: '1rem',
            background: 'linear-gradient(to right, #38bdf8, #818cf8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            react-liquid-rectangle-gauge
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#94a3b8' }}>
            A premium, animated liquid fill gauge for your React applications.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <code style={{ 
              padding: '0.75rem 1.5rem', 
              backgroundColor: '#1e293b', 
              borderRadius: '8px', 
              border: '1px solid #334155',
              color: '#38bdf8'
            }}>
              npm install react-liquid-rectangle-gauge
            </code>
          </div>
        </header>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '4rem',
          alignItems: 'start'
        }}>
          {/* Live Preview */}
          <section>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Live Preview</h2>
            <div style={{
              backgroundColor: '#1e293b',
              padding: '4rem',
              borderRadius: '24px',
              border: '1px solid #334155',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
            }}>
              <LiquidRectangleGauge
                value={value}
                width={200}
                height={300}
                color={color}
                waveColor={color}
                textColor="#ffffff"
                borderRadius={24}
                borderWidth={8}
                waveAmplitude={waveAmplitude}
              />
              
              <div style={{ marginTop: '3rem', width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <label style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Fill Level</label>
                    <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{value}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => setValue(parseInt(e.target.value))}
                    style={{ cursor: 'pointer' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <label style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Wave Amplitude</label>
                    <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{waveAmplitude}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="40"
                    value={waveAmplitude}
                    onChange={(e) => setWaveAmplitude(parseInt(e.target.value))}
                    style={{ cursor: 'pointer' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <label style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Theme Color</label>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map(c => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: c,
                          border: color === c ? '2px solid white' : 'none',
                          cursor: 'pointer',
                          boxShadow: color === c ? `0 0 15px ${c}` : 'none',
                          transition: 'all 0.2s'
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Usage Code */}
          <section>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem' }}>Usage</h2>
            <div style={{
              backgroundColor: '#0f172a',
              padding: '2rem',
              borderRadius: '16px',
              border: '1px solid #334155',
              position: 'relative'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '0.75rem', 
                right: '1rem', 
                fontSize: '0.75rem', 
                color: '#475569',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                tsx
              </div>
              <pre style={{ 
                margin: 0, 
                fontSize: '0.95rem', 
                lineHeight: '1.6', 
                color: '#e2e8f0',
                overflowX: 'auto'
              }}>
                {codeSnippet}
              </pre>
            </div>
            
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#94a3b8' }}>Available Props</h3>
              <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.875rem', color: '#64748b' }}>
                <li style={{ marginBottom: '0.5rem' }}>• <code>value</code>: number (0-100)</li>
                <li style={{ marginBottom: '0.5rem' }}>• <code>color</code>: string (hex/rgb)</li>
                <li style={{ marginBottom: '0.5rem' }}>• <code>waveAmplitude</code>: number</li>
                <li style={{ marginBottom: '0.5rem' }}>• <code>borderRadius</code>: number</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default App
