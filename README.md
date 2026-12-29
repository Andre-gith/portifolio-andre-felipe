# Portfólio — André Felipe

Site pessoal de André Felipe, desenvolvedor Full Stack Júnior com ênfase em back-end.

**Acessar:** [portifolio-andre-felipe.netlify.app](https://portifolio-andre-felipe.netlify.app/)

O portfólio reúne apresentação profissional, formação, trajetória, tecnologias, projetos e canais de contato. A interface é responsiva, utiliza identidade visual escura com acentos vermelhos e inclui animações com suporte à preferência por movimento reduzido.

## Tecnologias

- HTML, CSS e JavaScript na página publicada
- Vite para desenvolvimento e build
- React está presente em `portfolio/src/`, mas não é a entrada utilizada pela versão publicada

## Executar localmente

Na raiz deste repositório:

```bash
npm ci --prefix portfolio
npm run dev --prefix portfolio
```

Para gerar e visualizar a versão de produção:

```bash
npm run build --prefix portfolio
npm run preview --prefix portfolio
```

## Publicação

O deploy do Netlify é configurado em [`netlify.toml`](./netlify.toml). O build publica `portfolio/dist`; pushes para a branch de produção configurada geram uma nova publicação quando a integração do Netlify está ativa.

Para detalhes sobre a página e como atualizar seu conteúdo, consulte [`portfolio/README.md`](./portfolio/README.md).

## Contato

- [LinkedIn](https://www.linkedin.com/in/andrefeliperosa)
- [E-mail](mailto:andre.felipe.rosa@hotmail.com)
