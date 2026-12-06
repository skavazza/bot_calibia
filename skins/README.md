# 🧙 Skins do herói — Bot Calibia

Skins trocam o desenho do **seu** herói (na caçada, no retrato do cabeçalho e na tela do Herói). A troca acontece só **na sua tela**: os outros jogadores continuam vendo o herói normal do jogo.

## Usar uma skin

1. No jogo, com o bot rodando, clique no ícone **Skins** na barra de ícones do bot (ou em ⚙️ → *🧙 Skin do herói* → *Escolher…*).
2. A janela mostra primeiro as skins da classe do seu herói (as outras ficam em *Outras classes*). Clique em 🔍 para ver a skin grande; clique no cartão para usar.
3. Clique na skin desejada. Ela vale na hora para o personagem daquela aba — cada personagem guarda a sua escolha.
4. **Original do jogo** volta ao desenho normal. O botão **↻** procura skins novas publicadas no GitHub.

> Por padrão o herói aparece com o desenho original do jogo. Novas skins serão adicionadas em breve.

## Skins disponíveis

| Skin | id | classe |
|---|---|---|
| Mago roxo (ataque) | `mago-roxo-ataque` | mago |
| Mago vermelho e preto | `mago-vermelho` | mago |
| Mago dourado e azul | `mago-dourado` | mago |
| Cavaleiro carmesim | `cavaleiro-carmesim` | guerreiro |
| Arqueiro verde | `arqueiro-verde` | arqueiro |
| Mago azul e branco | `mago-azul` | mago |
| Arqueira púrpura (ataque) | `arqueira-purpura` | arqueiro |
| Mago sombrio com cetro | `mago-sombrio` | mago |
| Arqueiro élfico (flecha elétrica) | `arqueiro-elfico` | arqueiro |
| Guerreira dourada (investida) | `guerreira-dourada` | guerreiro |

A lista que o bot usa é o arquivo [`skins.json`](skins.json). Como o bot a lê direto do GitHub, **uma skin nova aparece para todos assim que é publicada**, sem atualizar o bot.

## Criar uma skin nova

### 1. Gerar a imagem

Use a skill [`skill/criacao-de-skins-por-referencia`](skill/criacao-de-skins-por-referencia/SKILL.md) (também em [`.zip`](skill/criacao-de-skins-por-referencia.zip)) num assistente de IA que gera imagens:

- envie a **imagem-base** do herói (ex.: [`fontes/mago-masculino-5.webp`](fontes/mago-masculino-5.webp), o desenho original do jogo) e uma ou mais **referências** (pose, roupa, paleta, efeitos);
- peça a skin em **PNG 380×589 com fundo transparente**, corpo inteiro, olhando para a **direita** (a mesma direção dos heróis do jogo);
- exemplo de pedido: *"Use a skill criacao-de-skins-por-referencia. Base: mago-masculino-5.webp. Referência de estilo: armadura dourada e azul. Pose de ataque lançando magia para a direita. PNG transparente 380×589."*

Requisitos da imagem final:

- PNG com transparência real (sem quadriculado desenhado, sem fundo branco);
- 380×589 (ou a mesma proporção), corpo inteiro com os pés na base;
- sem textos, logos ou outros personagens.

### 2. Preparar para o bot

Guarde o PNG em [`fontes/`](fontes/) e rode, na pasta do projeto (precisa de Python com `pillow` e `numpy`):

```bash
python skins/publicar_skin.py skins/fontes/minha_skin.png --id mago-azul --nome "Mago azul" --classe mago
```

O script gera `skins/<id>.webp` (corpo 380×589), `skins/<id>-rosto.webp` (retrato 128×128) e acrescenta a skin em `skins.json`, com a **escala** que deixa o herói do mesmo tamanho do desenho do jogo (skins com círculo mágico e efeitos ocupam menos da imagem, então o bot aumenta — ex.: `"escala": 1.46`). Se ficar grande ou pequeno demais, ajuste o número no `skins.json`. Confira o rosto: se o recorte ficou fora do lugar, rode de novo informando o centro do rosto na imagem 380×589:

```bash
python skins/publicar_skin.py skins/fontes/minha_skin.png --id mago-azul --nome "Mago azul" --rosto-x 176 --rosto-y 232
```

> Sem Python? Dá para fazer à mão: salve o corpo em WebP/PNG 380×589 e um recorte 128×128 do rosto em `skins/`, e acrescente em `skins.json`:
> `{ "id": "mago-azul", "nome": "Mago azul", "corpo": "skins/mago-azul.webp", "rosto": "skins/mago-azul-rosto.webp", "escala": 1.2, "classe": "mago" }`

### 3. Publicar

Faça commit e push para a branch **main**. Em alguns minutos a skin aparece na janela **🧙 Skins do herói** de todos (ou na hora, clicando em **↻**).

## Pastas

- `*.webp` — imagens usadas pelo bot (corpo e rosto de cada skin)
- `skins.json` — catálogo lido pelo bot
- `fontes/` — imagens originais (PNG/JPG) e o desenho original do jogo como referência
- `skill/` — skill de criação de skins por referência
- `publicar_skin.py` — prepara uma imagem e registra no catálogo
