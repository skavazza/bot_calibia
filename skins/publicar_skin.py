#!/usr/bin/env python3
"""Prepara uma skin para o Bot Calibia: gera skins/<id>.webp (380x589), skins/<id>-rosto.webp (128x128)
e acrescenta/atualiza a skin em skins/skins.json.

Uso:  python skins/publicar_skin.py skins/fontes/minha_skin.png --id mago-azul --nome "Mago azul" --classe mago
      (opcional) --rosto-x 176 --rosto-y 232 --rosto-tam 120   centro e tamanho do recorte do rosto, em 380x589
"""
import argparse, json
from pathlib import Path
from PIL import Image
import numpy as np

AQUI = Path(__file__).resolve().parent
W, H = 380, 589

def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('imagem', type=Path, help='PNG com fundo transparente (de preferência 380x589, corpo inteiro)')
    p.add_argument('--id', required=True, help='identificador sem espaços, ex.: mago-azul')
    p.add_argument('--nome', required=True, help='nome que aparece na janela de skins')
    p.add_argument('--classe', choices=['guerreiro', 'arqueiro', 'mago'], help='classe da skin (a janela mostra primeiro as da classe do herói)')
    p.add_argument('--rosto-x', type=int); p.add_argument('--rosto-y', type=int)
    p.add_argument('--rosto-tam', type=int, default=120)
    a = p.parse_args()

    im = Image.open(a.imagem).convert('RGBA')
    if im.getextrema()[3][0] == 255:
        print('aviso: a imagem não tem transparência — o fundo vai aparecer no jogo')
    corpo = im.crop(im.getbbox()); corpo.thumbnail((W, H), Image.LANCZOS)
    tela = Image.new('RGBA', (W, H), (0, 0, 0, 0)); tela.alpha_composite(corpo, ((W - corpo.width) // 2, H - corpo.height))
    tela.save(AQUI / f'{a.id}.webp', 'WEBP', quality=82, method=6)

    # cabeça estimada: o tronco fica no meio do corpo e a cabeça logo acima dele
    alfa = np.asarray(tela)[:, :, 3] > 128
    ys, _ = np.nonzero(alfa); topo, base = ys.min(), ys.max(); alt = base - topo
    tronco = alfa[topo + int(alt * .30): topo + int(alt * .55)]
    cx = int(np.median(np.nonzero(tronco)[1]))
    coluna = alfa[:, max(0, cx - 15):cx + 15].any(axis=1)
    cabeca = int(np.argmax(coluna))
    # escala: o desenho do jogo vai da cabeça (topo) aos pés (base); skins com efeitos/círculo ocupam menos, então aumenta
    escala = round(min(1.6, max(1.0, 585 / max(1, base - cabeca))), 2)
    # rosto: centro informado (--rosto-x/--rosto-y) ou o da cabeça estimada
    if a.rosto_x is None: a.rosto_x = cx
    if a.rosto_y is None: a.rosto_y = cabeca + a.rosto_tam // 2 - 5
    t = a.rosto_tam
    r = tela.crop((a.rosto_x - t // 2, a.rosto_y - t // 2, a.rosto_x + t // 2, a.rosto_y + t // 2))
    fundo = Image.new('RGBA', r.size, (42, 33, 24, 255)); fundo.alpha_composite(r)
    fundo.convert('RGB').resize((128, 128), Image.LANCZOS).save(AQUI / f'{a.id}-rosto.webp', 'WEBP', quality=85, method=6)

    lista_path = AQUI / 'skins.json'
    lista = json.loads(lista_path.read_text(encoding='utf-8')) if lista_path.exists() else []
    item = {'id': a.id, 'nome': a.nome, 'corpo': f'skins/{a.id}.webp', 'rosto': f'skins/{a.id}-rosto.webp', 'escala': escala, **({'classe': a.classe} if a.classe else {})}
    lista = [x for x in lista if x.get('id') != a.id] + [item]
    lista_path.write_text(json.dumps(lista, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'escala {escala} (para ficar do tamanho do herói do jogo; ajuste "escala" no skins.json se quiser)')
    print(f'pronto: skins/{a.id}.webp, skins/{a.id}-rosto.webp e skins.json ({len(lista)} skins).')
    print(f'confira o rosto; se ficou fora do lugar, rode de novo com --rosto-x/--rosto-y (centro usado: {a.rosto_x},{a.rosto_y}).')

if __name__ == '__main__':
    main()
