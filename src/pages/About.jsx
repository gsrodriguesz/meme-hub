const apis = [
  {
    name: 'Meme API',
    url: 'https://meme-api.com/',
    description: 'Retorna memes aleatórios de subreddits brasileiros. Sem autenticação necessária.',
    endpoints: [
      { method: 'GET', path: '/gimme/{subreddit}', desc: 'Meme aleatório do subreddit' },
    ],
    subreddits: ['eu_nvr', 'MemesBR', 'EuSouOBabaca', 'BrasilSimulator', 'opiniaoimpopular'],
    auth: false,
  },
  {
    name: 'Imgflip API',
    url: 'https://api.imgflip.com/',
    description: 'Lista templates de memes e gera imagens customizadas com texto.',
    endpoints: [
      { method: 'GET', path: '/get_memes', desc: 'Lista todos os templates disponíveis' },
      { method: 'POST', path: '/caption_image', desc: 'Gera meme com texto (requer login)' },
    ],
    auth: true,
    authNote: 'Crie uma conta grátis em imgflip.com e configure no .env',
  },
]

const libraries = [
  { name: 'React', version: '^19.2.7', desc: 'Interface de componentes' },
  { name: 'Vite', version: '^8.1.0', desc: 'Build tool e dev server' },
  { name: 'Tailwind CSS', version: '^3.4.19', desc: 'Estilização utilitária' },
  { name: 'PostCSS', version: '^8.5.15', desc: 'Processamento CSS' },
  { name: 'Oxlint', version: '^1.69.0', desc: 'Linter' },
]

export default function About() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="text-center mb-16">
        <h2 className="font-display text-4xl md:text-5xl text-amber-400 tracking-wide mb-3">
          SOBRE O PROJETO
        </h2>
      </div>

      <div className="space-y-16">
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <span className="text-amber-400 text-sm font-bold">1</span>
            </div>
            <div>
              <h3 className="font-display text-xl text-amber-400 tracking-wide">APIs Utilizadas</h3>
              <p className="text-xs text-meme-text-muted mt-0.5">Endpoints públicos e autenticados</p>
            </div>
          </div>

          <div className="grid gap-6">
            {apis.map((api) => (
              <div key={api.name} className="rounded-2xl bg-meme-surface/50 border border-amber-500/10 overflow-hidden">
                <div className="p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h4 className="font-display text-lg text-amber-400 tracking-wide mb-1">{api.name}</h4>
                      <p className="text-sm text-meme-text-muted">{api.description}</p>
                    </div>
                  
                  </div>

                  <div className="space-y-2 mb-4">
                    {api.endpoints.map((ep) => (
                      <div
                        key={ep.path}
                        className="flex items-center gap-3 px-4 py-2.5 bg-meme-darker/50 rounded-xl
                          border border-meme-text-muted/5"
                      >
                        <span className={`shrink-0 px-2 py-0.5 rounded text-[11px] font-body font-bold
                          tracking-widest uppercase
                          ${ep.method === 'GET'
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-amber-500/15 text-amber-400'
                          }`}
                        >
                          {ep.method}
                        </span>
                        <code className="text-sm text-meme-text font-body">{ep.path}</code>
                        <span className="hidden sm:inline text-xs text-meme-text-muted ml-auto">{ep.desc}</span>
                      </div>
                    ))}
                  </div>

                  {api.subreddits && (
                    <div className="flex flex-wrap gap-2">
                      {api.subreddits.map((sub) => (
                        <span
                          key={sub}
                          className="px-2.5 py-1 text-xs font-body text-meme-text-muted bg-meme-darker/50
                            rounded-lg border border-meme-text-muted/5"
                        >
                          r/{sub}
                        </span>
                      ))}
                    </div>
                  )}

                  {api.auth && (
                    <div className="mt-4 px-4 py-3 bg-amber-500/5 border border-amber-500/10 rounded-xl">
                      <p className="text-xs text-amber-400/80 font-body">
                        <span className="font-bold text-amber-400">🔐 Autenticação necessária:</span>{' '}
                        {api.authNote}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <span className="text-amber-400 text-sm font-bold">2</span>
            </div>
            <div>
              <h3 className="font-display text-xl text-amber-400 tracking-wide">Como Usar</h3>
              <p className="text-xs text-meme-text-muted mt-0.5">Passo a passo para rodar o projeto</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                step: '01',
                title: 'Instalar dependências',
                code: 'npm install',
              },
              {
                step: '02',
                title: 'Configurar credenciais',
                code: 'cp .env.example .env',
                note: 'Edite o .env com seus dados do Imgflip',
              },
              {
                step: '03',
                title: 'Iniciar servidor',
                code: 'npm run dev',
                note: 'Acesse http://localhost:5173',
              },
              {
                step: '04',
                title: 'Build produção',
                code: 'npm run build',
                note: 'Gera os arquivos em dist/',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-meme-surface/30 border border-meme-text-muted/10 p-5
                  hover:border-amber-500/20 transition-colors duration-200"
              >
                <span className="text-xs font-body font-bold text-amber-500/50 tracking-widest">{item.step}</span>
                <h4 className="font-body font-bold text-meme-text text-sm mt-1 mb-3">{item.title}</h4>
                <div className="px-3.5 py-2.5 bg-meme-darker/70 rounded-xl border border-meme-text-muted/5">
                  <code className="text-sm text-emerald-400 font-body">{item.code}</code>
                </div>
                {item.note && (
                  <p className="text-xs text-meme-text-muted mt-2">{item.note}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <span className="text-amber-400 text-sm font-bold">3</span>
            </div>
            <div>
              <h3 className="font-display text-xl text-amber-400 tracking-wide">Bibliotecas</h3>
              <p className="text-xs text-meme-text-muted mt-0.5">Pacotes utilizados no projeto</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-meme-text-muted/10">
            <table className="w-full">
              <thead>
                <tr className="bg-meme-surface/50">
                  <th className="text-left px-5 py-3.5 text-xs font-body font-bold text-meme-text-muted uppercase tracking-wider">Pacote</th>
                  <th className="text-left px-5 py-3.5 text-xs font-body font-bold text-meme-text-muted uppercase tracking-wider hidden sm:table-cell">Versão</th>
                  <th className="text-left px-5 py-3.5 text-xs font-body font-bold text-meme-text-muted uppercase tracking-wider">Função</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-meme-text-muted/10">
                {libraries.map((lib) => (
                  <tr key={lib.name} className="hover:bg-meme-surface/30 transition-colors">
                    <td className="px-5 py-4">
                      <span className="font-body font-bold text-meme-text text-sm">{lib.name}</span>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <code className="text-xs text-amber-400/80 font-body bg-amber-500/5 px-2 py-0.5 rounded">
                        {lib.version}
                      </code>
                    </td>
                    <td className="px-5 py-4 text-sm text-meme-text-muted">{lib.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
