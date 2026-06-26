import { useState } from 'react'
import MemeFeed from './components/MemeFeed'
import MemeGenerator from './components/MemeGenerator'
import About from './pages/About'

function App() {
  const [activeTab, setActiveTab] = useState('explore')

  return (
    <div className="min-h-screen grain-overlay">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-meme-dark/80 border-b border-meme-text-muted/10">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="font-display text-xl text-meme-text tracking-wide leading-none">
                Meme Hub
              </h1>
            </div>

            <div className="flex items-center gap-1">
              <nav className="flex gap-1">
                <button
                  onClick={() => setActiveTab('explore')}
                  className={`px-4 py-2.5 rounded-xl text-sm font-body font-bold
                    transition-all duration-200 ${
                      activeTab === 'explore'
                        ? 'bg-meme-green/10 text-meme-green'
                        : 'text-meme-text-muted hover:text-meme-text hover:bg-meme-surface/50'
                    }`}
                >
                  Explorar
                </button>
                <button
                  onClick={() => setActiveTab('create')}
                  className={`px-4 py-2.5 rounded-xl text-sm font-body font-bold
                    transition-all duration-200 ${
                      activeTab === 'create'
                        ? 'bg-meme-pink/10 text-meme-pink'
                        : 'text-meme-text-muted hover:text-meme-text hover:bg-meme-surface/50'
                    }`}
                >
                  Criar
                </button>
              </nav>

              <div className="w-px h-6 bg-meme-text-muted/20 mx-1" />

              <button
                onClick={() => setActiveTab('about')}
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-body font-bold
                  transition-all duration-200 ${
                    activeTab === 'about'
                      ? 'bg-amber-500/10 text-amber-400'
                      : 'text-meme-text-muted hover:text-amber-400 hover:bg-amber-500/5'
                  }`}
                title="Sobre o projeto"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === 'explore' && <MemeFeed />}
        {activeTab === 'create' && <MemeGenerator />}
        {activeTab === 'about' && <About />}
      </main>
    </div>
  )
}

export default App
