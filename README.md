# Feliz Natal, Dayse — um presente de Guilhermo

Um presente digital de Natal: tela de abertura com neve, uma carta em envelope
animado, 12 presentes interativos, uma árvore de Natal com 12 enfeites clicáveis
e um encerramento com cartão para baixar. Tudo em ilustrações SVG originais —
nenhuma fotografia.

## Personalizar (só um arquivo)

Edite **`assets/js/content.js`**:

- `presentes` — os 12 presentes (título, referência/data, ícone e texto);
- `enfeites` — os 12 enfeites da árvore (ícone, título, texto e posição x/y);
- `carta` — saudação, parágrafos e assinatura;
- `finalTexto` / `finalAssinatura` — mensagem de encerramento.

Ícones disponíveis (de `index.html`): `ic-heart`, `ic-star`, `ic-moon`,
`ic-book`, `ic-music`, `ic-flower`, `ic-game`, `ic-choco`, `ic-hotdog`,
`ic-shield`, `ic-mirror`, `ic-paw`, `ic-bell`, `ic-gavel`, `ic-mic`, `ic-gift`.

Valide antes de publicar:

```bash
node tools/validate-content.mjs
```

## Rodar local

Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `natal-dayse`) e envie **o conteúdo desta pasta**
   para a raiz do repo.
2. Settings → Pages → Source: branch `main`, pasta `/ (root)`.
3. Ajuste no `index.html` a URL do `og:image` para a URL pública do seu Pages
   (hoje está o palpite `guilherme157rdf.github.io/natal-dayse/...`), para o
   preview do WhatsApp ficar certinho.

## Notas

- Fontes auto-hospedadas em `assets/fonts/` (Cormorant Garamond, Great Vibes e
  Manrope, licença OFL) — zero requisições externas.
- Sem servidor, sem rastreadores: o progresso (presentes/enfeites abertos) fica
  só no aparelho, via `localStorage`.
- Som é sintetizado na hora (Web Audio); nada de arquivo de áudio.
