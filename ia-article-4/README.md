# Vídeo «IA · Artículo 4» (Westlabs)

Anuncio vertical 9:16 (1080×1920, 30 fps, 34,5 s) para Meta Ads, en castellano y sin audio.

- `out/westlabs-ia-art4.mp4` · el vídeo

## Cómo está hecho

Todo el vídeo es una página (`index.html`) que se dibuja en función del tiempo:

- Los textos están al principio del `<script>`, en `TXT.es` (también hay `TXT.ca`, en catalán, sin renderizar). `<b>` pone una palabra en azul con subrayado y `{0}`…`{5}` cuela un icono 3D pequeño entre palabras.
- Los tiempos de cada escena están en `START` (segundos).
- Los objetos 3D de la pregunta inicial y los iconos pequeños se dibujan con un shader WebGL, sin librerías.
- El distintivo de Microsoft Partner del final está dibujado a mano (cuatro cuadrados y texto). Antes de publicar conviene cambiarlo por la insignia oficial.

Para verlo en el navegador: abrir `index.html`. Un clic pausa.

## Volver a generar el MP4

Hace falta Node con Playwright y ffmpeg.

```bash
node render.mjs es
```

Capturas sueltas para revisar (segundos separados por comas):

```bash
node render.mjs es --stills 1,5,12
```
