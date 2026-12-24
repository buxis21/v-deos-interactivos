# Vídeos de Westlabs

Vídeos verticales (1080×1920, 30 fps) para el Instagram y los anuncios de Westlabs. Cada vídeo vive en su carpeta y es una página `index.html` que se dibuja en función del tiempo; `render.mjs` la convierte en MP4 con Chromium y ffmpeg.

## Orden de trabajo (obligatorio)

1. **Referencia.** Si Alba pasa un vídeo de referencia, verlo entero (fotogramas y texto) antes de proponer nada. Se copia el formato y el ritmo; el guion, los datos y los iconos son propios.
2. **Datos.** Todo lo que se afirme (precios, fechas, países, cifras) se comprueba con una búsqueda del momento y se anota la fuente al pie de la escena. Lo que no se pueda confirmar no entra en el vídeo y se le dice a Alba.
3. **Vídeo sin voz.** Montar el vídeo completo con el texto en pantalla y renderizarlo **sin audio**.
4. **Parar y preguntar.** Antes de poner ninguna voz en off, enseñarle a Alba el vídeo sin voz y preguntarle si lo vemos juntas. No se genera voz con ElevenLabs ni con ninguna otra herramienta hasta que ella lo haya visto y diga que adelante, y entonces se le pregunta también qué voz quiere. Vale para la primera voz y para cualquier voz nueva después de cambiar el guion.
5. **Voz.** Con su visto bueno: generar la voz, sacar el segundo en que empieza cada palabra y ajustar los tiempos del vídeo a la voz. Volver a renderizar y entregar.

## Estilo

- Colores de Westlabs: fondo noche (`#06080E`), azul (`#1D355F`) y celeste (`#65BEEA`) como color de acento. Verde y rojo solo para "hecho" y "cuidado".
- Tipografías: Poppins para todo y JetBrains Mono para etiquetas pequeñas.
- Usuario de Instagram en el pie: `@westlabs.es`. Sin pantalla final de logo salvo que Alba la pida.
- Los textos que salen en el vídeo no llevan emojis.

## Carpetas

- `agentes-ia/` · comparativa de los seis agentes de IA (estilo oscuro con focos). Es la base para vídeos explicativos largos.
- `ia-article-4/` · anuncio corto del artículo 4 del Reglamento de IA (estilo claro).
