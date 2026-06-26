# Meme Hub

Aplicação web para explorar e criar memes brasileiros. Consome APIs públicas de memes e oferece um criador com templates do Imgflip.

## APIs Utilizadas

### [Meme API](https://meme-api.com/) — Pública
- `GET https://meme-api.com/gimme/{subreddit}` — Retorna um meme aleatório de subreddits brasileiros
- **Subreddits:** `eu_nvr`, `MemesBR`, `EuSouOBabaca`, `BrasilSimulator`, `opiniaoimpopular`
- Deduplicação automática: memes repetidos são ignorados e uma nova requisição é feita

### [Imgflip API](https://api.imgflip.com/) — Requer cadastro grátis
- `GET https://api.imgflip.com/get_memes` — Lista templates disponíveis (público)
- `POST https://api.imgflip.com/caption_image` — Gera meme com texto customizado

## Como Usar

```bash
# 1. Instalar dependências
npm install

# 2. Configurar credenciais (apenas para o criador de memes)
cp .env.example .env
# Edite .env com suas credenciais do Imgflip (imgflip.com/signup)

# 3. Iniciar servidor de desenvolvimento
npm run dev

# 4. Build para produção
npm run build
```

### Aba "Explorar Memes"
Clique em **MANDAR OUTRO!** para ver um meme aleatório. Use **Baixar** para salvar a imagem ou **Copiar Link** para compartilhar.

### Aba "Criador de Memes"
Selecione um template na grade, digite o texto superior e inferior, e clique em **GERAR MEME!** para criar seu meme personalizado.

## Bibliotecas

| Pacote | Versão | Função |
|--------|--------|--------|
| React | ^19.2.7 | Interface de componentes |
| Vite | ^8.1.0 | Build tool e dev server |
| Tailwind CSS | ^3.4.19 | Estilização utilitária |
| PostCSS / Autoprefixer | — | Processamento CSS |
| Oxlint | ^1.69.0 | Linter |

## Estrutura do Projeto

```
src/
├── App.jsx                 # Navegação entre abas
├── index.css               # Estilos globais, animações, grain overlay
├── main.jsx                # Entry point
├── pages/
│   └── About.jsx           # Página com documentação do projeto
└── components/
    ├── MemeFeed.jsx        # Feed de memes aleatórios
    └── MemeGenerator.jsx   # Criador de memes com Imgflip
```
