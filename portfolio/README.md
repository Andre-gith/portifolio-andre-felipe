# Portfólio — André Felipe

Portfólio profissional de André Felipe, desenvolvedor Full Stack Júnior com ênfase em Backend. O site apresenta sua trajetória, formação, projetos e canais de contato em uma interface responsiva com identidade visual em vermelho e tons escuros.

## Conteúdo

- Apresentação e perfil profissional
- Sobre mim, trajetória e formação
- Tecnologias e ferramentas
- Projetos pessoais, acadêmicos e de clientes, incluindo a Academia Big House
- Links para contato, GitHub e redes profissionais

## Tecnologias

- HTML5, CSS3 e JavaScript
- Vite para desenvolvimento local e geração da versão de produção
- Google Fonts e Font Awesome para tipografia e ícones

> **Nota sobre a implementação:** a página publicada é a versão estática definida em `index.html`, com estilos em `public/style.css` e interações em `public/script.js`. O diretório `src/` contém uma implementação React separada e atualmente não é a entrada utilizada pela página publicada.

## Executar localmente

Requer Node.js e npm. A partir deste diretório:

```bash
npm ci
npm run dev
```

O Vite informará o endereço local no terminal. Para encerrar o servidor, use `Ctrl+C`.

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve localmente a versão gerada em `dist/` |
| `npm run lint` | Executa o ESLint nos arquivos do projeto |

Para validar a versão de produção localmente:

```bash
npm run build
npm run preview
```

## Estrutura principal

```text
portfolio/
├── index.html              # Conteúdo e estrutura da página publicada
├── public/
│   ├── style.css           # Estilos, responsividade e animações
│   ├── script.js           # Navegação e interações
│   ├── assets/             # Foto de perfil e currículo
│   └── projects/           # Imagens dos projetos
├── src/                    # Implementação React separada
├── package.json            # Dependências e scripts
└── vite.config.js          # Configuração do Vite
```

## Atualizar o conteúdo

- **Textos, seções e projetos:** edite `index.html`.
- **Visual, layout e animações:** edite `public/style.css`.
- **Menu e interações:** edite `public/script.js`.
- **Foto de perfil e currículo:** atualize os arquivos correspondentes em `public/assets/`.
- **Imagens dos projetos:** atualize os arquivos em `public/projects/` e suas referências em `index.html`.

## Publicação

A configuração do Netlify está em [`../netlify.toml`](../netlify.toml). Ela instala as dependências do projeto, executa o build e publica `portfolio/dist`:

```text
Build command: npm ci --prefix portfolio && npm run build --prefix portfolio
Publish directory: portfolio/dist
```

Com o repositório conectado ao Netlify e a integração de deploy ativa, os pushes para a branch de produção configurada iniciam uma nova publicação.

## Contato

- [GitHub](https://github.com/Andre-gith)
- [LinkedIn](https://www.linkedin.com/in/andrefeliperosa)
- [E-mail](mailto:andre.felipe.rosa@hotmail.com)
