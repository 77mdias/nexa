# Logo animado do hero

Fontes de `public/logo/nexa-intro.webm` (2,4s, 60 fps) e `public/logo/nexa-loop.webm` (6s, 30 fps, emenda perfeita).
Quem toca no site é `src/components/hero-logo.tsx`.

1. `textures.py`: tira do `nexa-simbolo.svg` uma textura por peça (precisa do Chrome).
2. `scene.py`: monta o símbolo em 3D no Blender e grava os quadros transparentes e o `track.json` (posição da luz).
3. `composicao.html`: composição do HyperFrames que junta o 3D com o brilho que corre na órbita.

```sh
python3 -I textures.py ../assets/brand/nexa-simbolo.svg work/tex
blender -b --factory-startup -P scene.py -- work/tex work/frames --fps 60

npx hyperframes init film --skip-skills && cp composicao.html film/index.html && mkdir -p film/assets
(printf 'window.TRACK = '; cat work/frames/track.json; echo ';') > film/assets/track.js
ffmpeg -framerate 60 -i work/frames/f%04d.png -c:v libvpx-vp9 -pix_fmt yuva420p -crf 8 -b:v 0 -g 1 film/assets/symbol.webm
(cd film && npx hyperframes render --format png-sequence --fps 60 -o ../work/comp)

VP9="-c:v libvpx-vp9 -pix_fmt yuva420p -crf 42 -b:v 0 -cpu-used 1 -auto-alt-ref 0 -an"
ffmpeg -framerate 60 -start_number 1 -i work/comp/frame_%06d.png -frames:v 144 -vf scale=720:-2:flags=lanczos $VP9 nexa-intro.webm
ffmpeg -framerate 60 -start_number 145 -i work/comp/frame_%06d.png -frames:v 360 -vf fps=30,scale=720:-2:flags=lanczos $VP9 nexa-loop.webm
```

De frente e parado, o 3D é igual ao SVG. Se o logo mudar, atualize também os contornos em `scene.py` (`PLATES` e `ORBIT`).

**Safari:** não mostra transparência em WebM, então fica com o SVG parado. Para animar lá, falta uma versão em HEVC com
transparência (x265 compilado com `ENABLE_ALPHA`, ou o codificador do macOS).
