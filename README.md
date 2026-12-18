# Nexus Flow AI

Site multipáginas da Nexus Flow AI, focado em agentes inteligentes e automação comercial para empresas.

## Stack
- HTML5 semântico
- Tailwind CSS via CDN
- Three.js via ES Module para a malha nodal 3D
- GSAP para animações de entrada e microinterações

## Estrutura
```text
index.html
servicos.html
sobre.html
contato.html
assets/
  css/style.css
  js/main.js
  js/scene3d.js
```

## Executar localmente
Sirva a pasta com qualquer servidor estático, por exemplo:

```bash
python3 -m http.server 4173
```

Depois abra `http://localhost:4173`.

## Publicação
Projeto estático pronto para importação na Vercel sem comando de build.
