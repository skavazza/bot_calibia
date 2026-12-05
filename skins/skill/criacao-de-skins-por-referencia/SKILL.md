---
name: criacao-de-skins-por-referencia
description: Criação e adaptação de skins de personagens a partir de uma imagem-base e uma ou mais imagens de referência. Use para gerar sprites de personagens com nova pose, direção, roupa, paleta ou linguagem visual, mantendo a identidade do personagem e exportando PNG no tamanho solicitado, inclusive com fundo transparente.
---

# Criação de skins por referência

## Objetivo

Produzir uma skin jogável ou ilustrativa a partir de um personagem-base e de qualquer imagem de referência visual. A referência pode indicar pose, direção, silhueta, roupa, armadura, estilo, cores, efeitos mágicos ou enquadramento. Preserve a identidade do personagem-base quando o usuário não pedir uma substituição completa.

## Fluxo principal

1. **Identificar as entradas.** Classifique cada imagem como:
   - **base:** personagem que deve ser preservado;
   - **referência de pose/direção:** imagem que define postura, inclinação, lado para o qual olha ou posição dos braços;
   - **referência de skin/estilo:** imagem que define roupa, materiais, paleta, detalhes, efeitos ou acabamento.
   Se o usuário enviar apenas uma imagem, trate-a como referência principal e peça o personagem-base somente se ele não estiver claro no contexto.

2. **Extrair as restrições visuais.** Determine antes de editar:
   - direção do olhar e do corpo;
   - postura neutra, ataque, defesa, corrida ou lançamento de magia;
   - elementos que devem permanecer do personagem-base;
   - elementos que podem ser substituídos pela referência;
   - enquadramento de corpo inteiro, margem segura e orientação;
   - tamanho final, formato e transparência.

3. **Escolher a operação.**
   - Para pose, direção, roupa, efeitos, estilo ou troca semântica, use edição de imagem por IA com a imagem-base como primeira referência.
   - Para espelhar, redimensionar, converter para PNG ou finalizar transparência, use processamento determinístico após a edição.
   - Não use uma simples inversão horizontal quando o usuário pediu uma pose nova: a pose precisa ser reconstruída para combinar com a referência.

4. **Gerar a edição.** Use `manus-tools/generate_image_variation` com:
   - `model: "default"` para ilustrações e sprites estilizados;
   - `quality: "medium"` salvo instrução explícita diferente compatível com o plano;
   - prompt em inglês;
   - imagem-base e referências visuais no campo `references`;
   - `transparent_background: "#000000"` quando o resultado precisar de alfa real, ou `""` quando o fundo opaco for solicitado;
   - caminho absoluto terminado em `.png`.

5. **Escrever o prompt de edição.** Sempre declarar:
   - `Edit the provided character image.`
   - qual região ou aspecto será alterado;
   - qual referência define pose/direção/estilo;
   - o que deve ser preservado: identidade, rosto, proporções, paleta, silhueta, acessórios, perspectiva e acabamento;
   - composição e enquadramento desejados;
   - proibições: não virar de costas, não trocar o personagem, não cortar membros, não adicionar texto, logos ou personagens extras.

   Modelo recomendado:

   ```text
   Edit the provided character image. Change only [pose / direction / outfit / visual treatment], using the reference image for [specific reference dimension]. Preserve [identity anchors and unchanged elements]. Keep the character [full body / framed safely], facing [direction], with [composition]. Do not [unwanted changes].
   ```

6. **Finalizar o arquivo.** Após a geração:
   - converter para RGBA;
   - redimensionar exatamente para o tamanho solicitado sem trocar a proporção de forma silenciosa;
   - se a proporção divergir, preferir preservar o corpo inteiro com composição adequada; não cortar conteúdo sem autorização;
   - salvar em PNG com nome descritivo;
   - quando solicitado fundo transparente, confirmar que o canal alfa possui pixels transparentes e que não há halo branco evidente.

7. **Validar uma vez.** Conferir somente os critérios explícitos:
   - pose e direção correspondem à referência;
   - identidade e elementos essenciais do personagem foram preservados;
   - corpo inteiro não foi cortado;
   - dimensões e formato estão corretos;
   - transparência real existe quando solicitada.
   Corrigir apenas uma falha crítica; não gerar variantes extras sem pedido.

## Padrões e decisões

### Direção

Use a referência para definir o lado para o qual o personagem olha e atua. Descreva explicitamente “toward the left/right side of the image” no prompt. Não assuma que “espelhar” equivale a “criar uma pose de ataque”. Se o usuário disser “mesma direção das skins originais”, use a orientação dominante das skins como fonte de verdade.

### Identidade do personagem

Preserve os marcadores mais reconhecíveis: formato do rosto, idade aparente, cabelo ou capuz, silhueta, cores principais, ornamentos, arma, proporções e estilo de renderização. A referência pode controlar pose e acabamento sem substituir esses marcadores, salvo pedido explícito de nova skin completa.

### Fundo transparente

Peça transparência nativa ao editor de imagem sempre que possível. Não desenhe quadriculado para simular transparência. Depois da geração, use processamento determinístico apenas para redimensionar e, se necessário, remover resíduos claros do fundo original. Evite apagar áreas internas brancas que fazem parte de olhos, runas, magia ou reflexos.

### Tamanho e recorte

Se o usuário não informar dimensões, manter as dimensões da imagem-base. Para sprites, preservar corpo inteiro, margem segura e arma/efeitos completos. Se o tamanho solicitado tiver outra proporção, informar internamente o risco e preferir letterboxing transparente ou uma edição que recomponha o enquadramento; não cortar cabeça, pés, arma ou efeitos.

### Nomenclatura de saída

Use nomes previsíveis, por exemplo:

- `personagem_skin_<referencia>.png`
- `personagem_skin_<referencia>_transparente_380x589.png`

Entregue somente o arquivo final solicitado, não imagens intermediárias.

## Utilitário opcional

Para a etapa determinística de conversão e redimensionamento, usar `scripts/finalize_sprite.py`. Ele não cria conteúdo novo; apenas converte para RGBA, redimensiona para as dimensões fornecidas e salva PNG.

## Publicar a skin no Bot Calibia

Depois de finalizar o PNG (380×589, fundo transparente, corpo inteiro, mesma direção das skins do jogo):

1. Guardar o PNG original em `skins/fontes/`.
2. Exportar `skins/<id>.webp` (380×589, transparente) e `skins/<id>-rosto.webp` (128×128, recorte quadrado do rosto/capuz sobre fundo #2a2118).
3. Acrescentar em `skins/skins.json`: `{ "id": "<id>", "nome": "<Nome>", "corpo": "skins/<id>.webp", "rosto": "skins/<id>-rosto.webp" }`.
4. Publicar no GitHub (main). O bot lê `skins.json` do repositório, então a skin aparece na janela **🧙 Skins do herói** de todos sem atualizar o bot (botão ↻ para buscar na hora).
