# Vídeo «IA · Artículo 4» (Westlabs)

Anuncio vertical 9:16 (1080×1920, 30 fps, 37 s) para Meta Ads, en castellano y catalán.

- `out/westlabs-ia-art4-es.mp4` · versión en castellano
- `out/westlabs-ia-art4-ca.mp4` · versión en catalán

## Cómo está hecho

Todo el vídeo es una página (`index.html`) que se dibuja en función del tiempo:

- La figura 3D, el suelo de rejilla y las estrellas son un shader WebGL (sin librerías). La figura se transforma de una escena a otra.
- Los textos son HTML animado encima. Están al principio del `<script>`, en `TXT.es` y `TXT.ca`.
- Los tiempos de cada escena están en `SCENES` (campo `start`, en segundos).

Para verlo en el navegador: abrir `index.html` (castellano) o `index.html?lang=ca` (catalán). Un clic pausa.

## Volver a generar los MP4

Hace falta Node con Playwright y ffmpeg.

```bash
node render.mjs es
```

```bash
node render.mjs ca
```

Con voz en off o música (un archivo de audio):

```bash
node render.mjs es --audio voz-es.mp3
```

Capturas sueltas para revisar (segundos separados por comas):

```bash
node render.mjs es --stills 1,5,12
```

## Zonas seguras

El texto importante queda entre los 270 px de arriba y los 1.450 px, para que la interfaz de Reels y Stories no lo tape.
