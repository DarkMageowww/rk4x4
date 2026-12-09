# Project memory

## Product intent & audience

- Projeto "Mesa": jogo cooperativo de tabuleiro digital (tema Pangea; versões anteriores tinham influência de Yu-Gi-Oh).
- Público: jogador(es) em sessão cooperativa; interface focada em jogo à mesa.

## Brand personality & voice

- Nome do produto: "Mesa".

## Visual design & UX direction

- Reconstrução concluída com base nas capturas: tela inicial, mapa da Pangea, mesa cooperativa, rolagem de dados, jogadores, diário de atividade, baralho com filtros.
- Estética: tema escuro com dourado; mapa Pangea; cartas; mesa responsiva (mobile + desktop) com navegação funcional.
- Direção visual autoritativa: capturas salvas no projeto (versões "mesa-pangea", "mesa-yugioh").

## Decisions, constraints & rationale

- Stack: Vite + React; backend/deploy em Cloudflare Worker; persistência via banco de dados local.
- Estado anterior (código de UI ausente, restavam `index.html`, configs e capturas) foi resolvido: a UI foi reconstruída a partir das capturas.
- Interface principal do jogo referenciada pelo `index.html`.

## Open questions & assumptions

- Testes automatizados não puderam rodar no ambiente (Bun não instalado) — pendente validar testes em outro ambiente.
- Suposição: as capturas de tela representam fielmente o estado desejado da interface.
- Pendente feedback do usuário sobre a fidelidade da reconstrução e próximos refinamentos.