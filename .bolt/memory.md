# Project memory

## Product intent & audience

- Projeto "Mesa": um jogo cooperativo de tabuleiro digital (estilo tabuleiro virtual, com tema remete a Pangea e influência de Yu-Gi-Oh nas versões anteriores).
- Público: jogador(es) em sessão cooperativa; interface com foco em jogo à mesa.

## Brand personality & voice

- Nome do produto: "Mesa".

## Visual design & UX direction

- Telas previstas/inferidas das capturas salvas: home/tela inicial, mesa de jogo com mapa, gerenciamento de deck, dados (dice), versão mobile.
- Interface principal do jogo referenciada pelo `index.html`.
- Estética associada às versões anteriores: "mesa-pangea", "mesa-yugioh", mapa, dados — dirigir-se às capturas salvas no projeto como referência visual autoritativa até que o código seja reconstruído.

## Decisions, constraints & rationale

- Stack: Vite + React.
- Backend/deploy: Cloudflare Worker; persistência via banco de dados local.
- Estado atual crítico: o código-fonte da interface não está mais no projeto; restaram apenas `index.html`, configurações (Vite, Worker, DB local) e capturas de tela de versões anteriores.
- Plano acordado: reconstruir a UI a partir das capturas; usuário ainda escolhendo entre (1) reconstruir tudo, (2) começar por uma tela específica, ou (3) descrever o que faltava.
- Antes de reconstruir do zero, vale verificar "Versões anteriores" do Bolt, que pode conter código mais recente restaurável.

## Open questions & assumptions

- Qual abordagem de retomada o usuário prefere (reconstrução total, parcial, ou descrição do que faltava)?
- Versão anterior do Bolt pode ter o código mais recente — pendente confirmação do usuário.
- Suposição: as capturas de tela representam fielmente o estado desejado da interface.