import { useState } from 'react'
import './App.css'
import { GlassCard } from './components/GlassCard'
import { AllocationLab } from './pages/AllocationLab'
import { FactorForge } from './pages/FactorForge'
import { CrashMinigame } from './pages/CrashMinigame'
import { FactorQuiz } from './pages/FactorQuiz'
import { Chatbot } from './components/Chatbot'

function App() {
  const [currentView, setCurrentView] = useState('home');

  return (
    <div className="app-container">
      <header className="glass-panel" style={{ margin: '1.5rem', padding: '1rem 2rem' }}>
        <div className="flex-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }} onClick={() => setCurrentView('home')}>
            <div style={{ width: '40px', height: '40px', background: 'var(--accent-blue)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px var(--accent-glow-blue)' }}>
              <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>A</span>
            </div>
            <h2 style={{ margin: 0 }}>AssetLab</h2>
          </div>
          <nav style={{ display: 'flex', gap: '1rem' }}>
            <button
              className={`btn ${currentView === 'lab' ? 'btn-primary' : ''}`}
              onClick={() => setCurrentView('lab')}
            >
              The Sandbox
            </button>
            <button
              className={`btn ${currentView === 'factors' ? 'btn-accent' : ''}`}
              onClick={() => setCurrentView('factors')}
            >
              Power-Ups
            </button>
            <button
              className={`btn ${currentView === 'crash' ? 'btn-primary' : ''}`}
              style={{ background: currentView === 'crash' ? '#f43f5e' : '', boxShadow: currentView === 'crash' ? '0 0 15px rgba(244, 63, 94, 0.5)' : '' }}
              onClick={() => setCurrentView('crash')}
            >
              Crash Simulator
            </button>
            <button
              className={`btn ${currentView === 'quiz' ? 'btn-accent' : ''}`}
              style={{ background: currentView === 'quiz' ? '#10b981' : '', boxShadow: currentView === 'quiz' ? '0 0 15px rgba(16, 185, 129, 0.5)' : '' }}
              onClick={() => setCurrentView('quiz')}
            >
              Factor Matchmaker
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content container animate-fade-in">
        {currentView === 'home' && (
          <div style={{ padding: '4rem 0', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Master Your <span className="text-gradient">Financial Future</span>
            </h1>
            <p className="text-secondary" style={{ fontSize: '1.3rem', marginBottom: '3rem' }}>
              Learn asset allocation and factor design in an interactive, risk-free sandbox designed to make investing intuitive and fun.
            </p>
            <div className="flex-center" style={{ gap: '1.5rem' }}>
              <button className="btn btn-primary animate-pulse-glow" style={{ padding: '1rem 2rem', fontSize: '1.2rem' }} onClick={() => setCurrentView('lab')}>
                Enter The Sandbox
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '4rem', textAlign: 'left' }}>
              <GlassCard hover onClick={() => setCurrentView('lab')} style={{ cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🧪</div>
                <h3 style={{ color: 'var(--text-primary)' }}>The Sandbox</h3>
                <p className="text-secondary">Mix different asset types like stocks, bonds, and cash. See how they react to real historical market simulations.</p>
              </GlassCard>
              <GlassCard hover onClick={() => setCurrentView('factors')} style={{ cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
                <h3 style={{ color: 'var(--text-primary)' }}>Power-Ups</h3>
                <p className="text-secondary">Discover "Factors" like Value, Momentum, and Quality to supercharge your portfolio returns.</p>
              </GlassCard>
              <GlassCard hover onClick={() => setCurrentView('crash')} style={{ cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📉</div>
                <h3 style={{ color: 'var(--text-primary)' }}>Survive the Crash</h3>
                <p className="text-secondary">Test your portfolio against history's worst financial disasters and learn about Drawdown.</p>
              </GlassCard>
              <GlassCard hover onClick={() => setCurrentView('quiz')} style={{ cursor: 'pointer' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🧩</div>
                <h3 style={{ color: 'var(--text-primary)' }}>Factor Matchmaker</h3>
                <p className="text-secondary">Take a fun personality quiz to find out which Factor Power-Up matches your investing style.</p>
              </GlassCard>
            </div>
          </div>
        )}

        {currentView === 'lab' && (
          <AllocationLab />
        )}

        {currentView === 'factors' && (
          <FactorForge />
        )}

        {currentView === 'crash' && (
          <CrashMinigame />
        )}

        {currentView === 'quiz' && (
          <FactorQuiz />
        )}
      </main>
      <Chatbot />
    </div>
  )
}

export default App
