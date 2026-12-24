# Vídeo «IA · Artículo 4» (Westlabs)

Anuncio vertical 9:16 (1080×1920, 30 fps, 37,5 s) para Meta Ads.

- `out/westlabs-ia-art4-es.mp4` · castellano, con voz en off
- `out/westlabs-ia-art4-ca.mp4` · catalán, sin audio
- `audio/voz-es.mp3` · la voz en off (ElevenLabs, voz «Mónica»)

## Cómo está hecho

Todo el vídeo es una página (`index.html`) que se dibuja en función del tiempo:

- Los textos están al principio del `<script>`, en `TXT.es` y `TXT.ca`. `<b>` pone una palabra en azul y `{0}`…`{5}` cuela un icono 3D pequeño entre palabras.
- Los tiempos de cada escena están en `START` (segundos). Están ajustados a las frases de la voz en castellano.
- Los objetos 3D de la pregunta inicial y los iconos pequeños se dibujan con un shader WebGL, sin librerías.

Para verlo en el navegador: abrir `index.html` (castellano) o `index.html?lang=ca` (catalán). Un clic pausa.

## Volver a generar los MP4

Hace falta Node con Playwright y ffmpeg.

```bash
node render.mjs es
```

```bash
node render.mjs ca
```

Añadir la voz al vídeo en castellano (empieza en el segundo 0,35):

```bash
ffmpeg -y -i out/westlabs-ia-art4-es.mp4 -i audio/voz-es.mp3 -filter_complex "[1:a]adelay=350:all=1,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000,apad[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest out/con-voz.mp4
```

Capturas sueltas para revisar (segundos separados por comas):

```bash
node render.mjs es --stills 1,5,12
```
