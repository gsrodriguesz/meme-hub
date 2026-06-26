import { useState, useEffect, useCallback } from 'react'

const TEMPLATES_API = 'https://api.imgflip.com/get_memes'
const CAPTION_API = 'https://api.imgflip.com/caption_image'
const IMGFLIP_USER = import.meta.env.VITE_IMGFLIP_USERNAME
const IMGFLIP_PASS = import.meta.env.VITE_IMGFLIP_PASSWORD

function TemplateSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="skeleton-shimmer rounded-xl aspect-[4/3]" />
      ))}
    </div>
  )
}

function GeneratedMeme({ url, onReset }) {
  const handleDownload = useCallback(async () => {
    try {
      const res = await fetch(url)
      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = blobUrl
      a.download = `meu-meme-${Date.now()}.${blob.type.split('/')[1] || 'jpg'}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(blobUrl)
    } catch {
      window.open(url, '_blank')
    }
  }, [url])

  return (
    <div className="space-y-5 animate-[float_0.5s_ease-out]">
      <div className="glow-border rounded-2xl bg-meme-surface p-1">
        <div className="rounded-2xl bg-meme-dark overflow-hidden">
          <img
            src={url}
            alt="Meme gerado"
            className="w-full max-h-[60vh] object-contain"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-3 bg-meme-green text-meme-darker
            rounded-xl font-body font-bold text-sm tracking-wider uppercase
            hover:bg-meme-green/90 transition-all duration-200 active:scale-95"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Baixar Meme
        </button>
        <button
          onClick={onReset}
          className="px-6 py-3 bg-meme-card hover:bg-meme-card/80 text-meme-text
            rounded-xl font-body font-semibold text-sm transition-all duration-200
            active:scale-95 border border-meme-text-muted/10"
        >
          Criar Outro
        </button>
      </div>
    </div>
  )
}

export default function MemeGenerator() {
  const [templates, setTemplates] = useState([])
  const [loadingTemplates, setLoadingTemplates] = useState(true)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [textTop, setTextTop] = useState('')
  const [textBottom, setTextBottom] = useState('')
  const [generating, setGenerating] = useState(false)
  const [generatedMeme, setGeneratedMeme] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchTemplates() {
      try {
        const res = await fetch(TEMPLATES_API)
        if (!res.ok) throw new Error('Falha ao carregar templates')

        const data = await res.json()
        if (data.success) {
          setTemplates(data.data.memes)
        } else {
          throw new Error(data.error_message || 'Erro desconhecido')
        }
      } catch {
        setError('Não foi possível carregar os templates.')
      } finally {
        setLoadingTemplates(false)
      }
    }

    fetchTemplates()
  }, [])

  const handleSelectTemplate = useCallback((template) => {
    setSelectedTemplate(template)
    setGeneratedMeme(null)
    setError(null)
  }, [])

  const handleGenerate = useCallback(async () => {
    if (!selectedTemplate || !textTop && !textBottom) {
      setError('Preencha pelo menos um texto e selecione um template.')
      return
    }
    if (!IMGFLIP_USER || !IMGFLIP_PASS) {
      setError('Configure VITE_IMGFLIP_USERNAME e VITE_IMGFLIP_PASSWORD no .env')
      return
    }

    setGenerating(true)
    setError(null)
    setGeneratedMeme(null)

    const params = new URLSearchParams({
      template_id: selectedTemplate.id,
      username: IMGFLIP_USER,
      password: IMGFLIP_PASS,
      text0: textTop,
      text1: textBottom,
    })

    try {
      const res = await fetch(CAPTION_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params,
      })

      const data = await res.json()

      if (data.success) {
        setGeneratedMeme(data.data.url)
      } else {
        throw new Error(data.error_message || 'Erro ao gerar meme')
      }
    } catch (err) {
      setError(err.message || 'Falha ao gerar meme.')
    } finally {
      setGenerating(false)
    }
  }, [selectedTemplate, textTop, textBottom])

  const handleReset = useCallback(() => {
    setGeneratedMeme(null)
    setSelectedTemplate(null)
    setTextTop('')
    setTextBottom('')
    setError(null)
  }, [])

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h2 className="font-display text-4xl md:text-5xl text-meme-pink tracking-wide">
          CRIADOR DE MEMES
        </h2>
      </div>

      {generatedMeme ? (
        <GeneratedMeme url={generatedMeme} onReset={handleReset} />
      ) : (
        <>
          {error && (
            <div className="max-w-lg mx-auto mb-6 p-4 bg-meme-pink/10 border border-meme-pink/20
              rounded-xl text-center">
              <p className="text-meme-pink text-sm font-semibold">{error}</p>
            </div>
          )}

          {loadingTemplates ? (
            <TemplateSkeleton />
          ) : (
            <>
              {selectedTemplate && (
                <div className="max-w-xl mx-auto mb-8 p-5 bg-meme-surface rounded-2xl border border-meme-text-muted/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-body font-bold text-meme-text text-sm uppercase tracking-wider">
                      Editar: {selectedTemplate.name}
                    </h3>
                    <button
                      onClick={() => setSelectedTemplate(null)}
                      className="text-meme-text-muted hover:text-meme-pink transition-colors text-sm"
                    >
                      Trocar
                    </button>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Texto Superior"
                      value={textTop}
                      onChange={(e) => setTextTop(e.target.value)}
                      maxLength={100}
                      className="w-full px-4 py-3 bg-meme-darker border border-meme-text-muted/20 rounded-xl
                        text-meme-text text-center font-body font-bold text-lg uppercase
                        placeholder:text-meme-text-muted/30 placeholder:normal-case
                        focus:outline-none focus:border-meme-green/50 transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Texto Inferior"
                      value={textBottom}
                      onChange={(e) => setTextBottom(e.target.value)}
                      maxLength={100}
                      className="w-full px-4 py-3 bg-meme-darker border border-meme-text-muted/20 rounded-xl
                        text-meme-text text-center font-body font-bold text-lg uppercase
                        placeholder:text-meme-text-muted/30 placeholder:normal-case
                        focus:outline-none focus:border-meme-green/50 transition-colors"
                    />
                  </div>

                  <button
                    onClick={handleGenerate}
                    disabled={generating}
                    className="w-full py-3.5 bg-meme-pink text-white font-display text-lg tracking-wider
                      rounded-xl hover:bg-meme-pink/90 transition-all duration-200
                      disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                  >
                    {generating ? 'GERANDO...' : 'GERAR MEME!'}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => handleSelectTemplate(template)}
                    className={`group relative rounded-xl overflow-hidden aspect-[4/3] bg-meme-surface
                      border-2 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]
                      ${selectedTemplate?.id === template.id
                        ? 'border-meme-pink shadow-[0_0_15px_rgba(255,0,127,0.3)]'
                        : 'border-transparent hover:border-meme-text-muted/20'
                      }`}
                  >
                    <img
                      src={template.url}
                      alt={template.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-meme-darker/90 via-transparent to-transparent
                      opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    <div className="absolute bottom-0 left-0 right-0 p-2
                      translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                      <p className="text-xs text-meme-text font-semibold truncate text-center">
                        {template.name}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}
