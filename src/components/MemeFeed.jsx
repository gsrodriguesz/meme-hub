import { useState, useCallback, useRef } from 'react'

const SUBREDDITS = ['eu_nvr', 'MemesBR', 'EuSouOBabaca', 'BrasilSimulator']
const MAX_RETRIES = 20

function LoadingSkeleton() {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="skeleton-shimmer rounded-2xl aspect-[4/3] w-full" />
      <div className="space-y-3">
        <div className="skeleton-shimmer rounded-lg h-6 w-3/4 mx-auto" />
        <div className="skeleton-shimmer rounded-lg h-4 w-1/2 mx-auto" />
      </div>
    </div>
  )
}

function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-6xl mb-6 opacity-50">¯\_(ツ)_/¯</div>
      <p className="text-meme-text-muted text-lg mb-2">{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 px-8 py-3 bg-meme-green/10 text-meme-green border-2 border-meme-green/30
          rounded-xl font-body font-bold text-sm tracking-wider uppercase
          hover:bg-meme-green/20 hover:border-meme-green/60
          transition-all duration-300 active:scale-95"
      >
        Tentar Novamente
      </button>
    </div>
  )
}

export default function MemeFeed() {
  const [meme, setMeme] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [copied, setCopied] = useState(false)
  const [seenCount, setSeenCount] = useState(0)
  const seenUrls = useRef(new Set())

  const fetchMeme = useCallback(async () => {
    setLoading(true)
    setError(null)
    setCopied(false)

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      try {
        const sub = SUBREDDITS[Math.floor(Math.random() * SUBREDDITS.length)]
        const res = await fetch(`https://meme-api.com/gimme/${sub}`)
        if (!res.ok) throw new Error('Falha ao carregar meme')

        const data = await res.json()
        const memeData = {
          title: data.title,
          url: data.url,
          postLink: data.postLink,
          subreddit: data.subreddit,
          author: data.author,
        }

        if (!seenUrls.current.has(data.url)) {
          seenUrls.current.add(data.url)
          setSeenCount((c) => c + 1)
          setMeme(memeData)
          setLoading(false)
          return
        }
      } catch {
        if (attempt === MAX_RETRIES - 1) {
          setError('Não foi possível carregar o meme. Tente novamente mais tarde.')
          setLoading(false)
          return
        }
      }
    }

    setError('Todos os memes já foram vistos! Tente novamente mais tarde.')
    setLoading(false)
  }, [])

  const handleDownload = useCallback(async () => {
    if (!meme) return
    try {
      const res = await fetch(meme.url)
      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = blobUrl
      a.download = `meme-${Date.now()}.${blob.type.split('/')[1] || 'jpg'}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(blobUrl)
    } catch {
      window.open(meme.url, '_blank')
    }
  }, [meme])

  const handleCopyLink = useCallback(async () => {
    if (!meme) return
    try {
      await navigator.clipboard.writeText(meme.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const input = document.createElement('input')
      input.value = meme.url
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }, [meme])

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h2 className="font-display text-4xl md:text-5xl text-meme-green tracking-wide">
          EXPLORAR MEMES
        </h2>
      </div>

      <div className="flex justify-center mb-10">
        <button
          onClick={fetchMeme}
          disabled={loading}
          className="group relative px-10 py-4 bg-meme-green text-meme-darker font-display text-xl
            tracking-wider rounded-2xl transition-all duration-300
            hover:bg-meme-green/90 hover:scale-[1.02]
            active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
            animate-pulse-glow"
        >
          <span className="relative z-10">
            {loading ? 'CARREGANDO...' : 'MANDAR OUTRO!'}
          </span>
        </button>
      </div>

      {!meme && !loading && !error && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-meme-text-muted text-lg">
            Clique em <span className="text-meme-green font-bold">MANDAR OUTRO!</span> para começar
          </p>
        </div>
      )}

      {loading && <LoadingSkeleton />}

      {error && <ErrorState message={error} onRetry={fetchMeme} />}

      {meme && !loading && !error && (
        <div className="glow-border rounded-2xl bg-meme-surface p-1">
          <div className="rounded-2xl bg-meme-dark overflow-hidden">
            <div className="relative">
              <img
                src={meme.url}
                alt={meme.title}
                className="w-full max-h-[70vh] object-contain bg-meme-darker"
                loading="lazy"
              />
            </div>

            <div className="p-5 md:p-6 space-y-4">
              <h3 className="font-body font-bold text-lg md:text-xl text-meme-text text-balance leading-snug">
                {meme.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-sm text-meme-text-muted">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-meme-card rounded-full">
                  <span className="w-2 h-2 rounded-full bg-meme-cyan" />
                  r/{meme.subreddit}
                </span>
                {meme.author && (
                  <span className="text-meme-text-muted">
                    por {meme.author}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-5 py-2.5 bg-meme-card hover:bg-meme-card/80
                    rounded-xl text-sm font-semibold text-meme-text transition-all duration-200
                    active:scale-95 border border-meme-text-muted/10"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Baixar
                </button>

                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 px-5 py-2.5 bg-meme-card hover:bg-meme-card/80
                    rounded-xl text-sm font-semibold text-meme-text transition-all duration-200
                    active:scale-95 border border-meme-text-muted/10"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  {copied ? 'Copiado!' : 'Copiar Link'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {seenCount > 0 && (
        <p className="text-xs text-meme-text-muted/60 mt-2 mx-auto text-center">
          {seenCount} memes únicos vistos
        </p>
      )}
    </div>
  )
}
