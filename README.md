# Portfólio — Igor Carlos Dias

Site pessoal publicado em **[igor-dias.vercel.app](https://igor-dias.vercel.app)**.

Analista de Sistemas MES em transição para desenvolvimento back-end. O site reúne experiência profissional, projetos, competências técnicas e formação.

## Stack

- HTML5, CSS3 e JavaScript puro (sem framework nem etapa de build)
- Fontes Source Serif 4, Geist e Geist Mono (Google Fonts) e ícones Font Awesome
- Fundo animado em WebGL puro, com gradiente CSS de reserva
- Tema claro/escuro e alternância PT/EN no próprio navegador (`localStorage`)
- Deploy automático na Vercel a cada push na `main`

## Estrutura

```
main/                 # raiz publicada na Vercel
├── index.html        # página única
├── assets/css/       # estilos
├── assets/js/        # tema, idioma, menu, fundo WebGL, abas e formulário
├── images/           # fotos, prints dos projetos, og-cover e currículo (PDF)
├── robots.txt
└── sitemap.xml
```

## Rodando localmente

Basta servir a pasta `main/`:

```bash
cd main
python -m http.server 8000
# abra http://localhost:8000
```

## Contato

- LinkedIn: [/in/igordias96](https://www.linkedin.com/in/igordias96/)
- GitHub: [@IgorCarlosDias](https://github.com/IgorCarlosDias)
