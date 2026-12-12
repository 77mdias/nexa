"""Gera uma textura por peça do símbolo a partir do SVG oficial (degradê sem recorte, traço e sombra por cima).

Uso: python3 -I textures.py <nexa-simbolo.svg> <pasta-de-saida>
"""
import pathlib
import re
import subprocess
import sys

src = pathlib.Path(sys.argv[1]).read_text()
out = pathlib.Path(sys.argv[2]).resolve()
out.mkdir(parents=True, exist_ok=True)

W, H = 1960, 1200
defs = re.search(r"<defs>.*?</defs>", src, re.S).group(0)
edges = re.search(r'<g fill="none".*?</g>', src, re.S).group(0)
shadow = re.search(r'<g clip-path="url\(#c\)">.*?</g>', src, re.S).group(0)


def rect(gradient):
    return f'<rect width="{W}" height="{H}" fill="url(#{gradient})"/>'


layers = {
    "leg": rect("leg") + edges,
    "front": rect("front") + edges,
    "front_s": rect("front") + edges + shadow,
    "back": rect("back") + rect("sh"),
    "back_s": rect("back") + rect("sh") + shadow,
    "fold": rect("fold"),
    "fold_s": rect("fold") + shadow,
    "ot": rect("ot"),
    "ob": rect("ob"),
    "sm": rect("sm"),
    # referência: o símbolo inteiro, para comparar com o quadro final do 3D
    "ref": re.search(r"</defs>(.*)</svg>", src, re.S).group(1),
}
for name, body in layers.items():
    svg = out / f"{name}.svg"
    svg.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{defs}{body}</svg>'
    )
    subprocess.run(
        ["google-chrome", "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
         "--default-background-color=00000000", f"--window-size={W},{H}", f"--screenshot={out / (name + '.png')}",
         svg.as_uri()],
        check=True, capture_output=True,
    )
    print(name, (out / f"{name}.png").stat().st_size)
