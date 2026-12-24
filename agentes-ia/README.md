# Vídeo «Los 6 agentes de IA» (Westlabs)

Vídeo vertical 9:16 (1080×1920, 30 fps, unos 2 min 20 s) que compara Dots, Muse, Grok Bot, Claude Duet, OpenClaw y Hermes con las novedades de diciembre de 2026.

- `out/westlabs-agentes-ia-es.mp4` · castellano, **sin voz** (pendiente de revisar con Alba antes de grabarla)

## Cómo está hecho

Todo el vídeo es la página `index.html`, que se dibuja en función del tiempo.

- **Guion.** Está en `GUION`, al principio del `<script>`. Cada línea es una frase que aparece arriba palabra a palabra. `<b>` pone la palabra en celeste y subrayada; `<i>` marca un nombre propio. El tercer valor es una pausa extra en segundos.
- **Tiempos.** Cada frase tiene un nombre (`d4`, `m8`…) y todo lo que pasa en pantalla está atado a esos nombres con `data-a="d4"` (aparece cuando empieza la frase), `data-a="d4.2"` (en su tercera palabra) o `data-a="d4+0.5"` (medio segundo después). Si se cambia el guion, las escenas se recolocan solas.
- **Sin voz**, la duración de cada palabra se calcula por su longitud (`RITMO`, letras por segundo).
- **Con voz**, se rellena `VOZ` con el segundo en que empieza cada palabra, en el mismo orden del guion, y el vídeo entero se ajusta a la voz.
- **Iconos de los agentes.** Son dibujos propios (lista `AGS`), no los logos oficiales.

Para verlo en el navegador: abrir `index.html`. Un clic pausa; las flechas izquierda y derecha saltan 3 segundos. `index.html?t=62` enseña el segundo 62 parado.

## Volver a generar el MP4

Hace falta Node con Playwright y ffmpeg.

```bash
node render.mjs es
```

Capturas sueltas para revisar (segundos separados por comas), en `out/stills/`:

```bash
node render.mjs es --stills 5,40,90
```

Con la voz ya aprobada y grabada:

```bash
node render.mjs es --audio audio/voz-es.mp3
```

## Datos y fuentes (comprobados el 24 de diciembre de 2026)

| Dato del vídeo | De dónde sale | Fiabilidad |
| --- | --- | --- |
| Dots pasa de 100 $ a 20 $/mes (ChatGPT Plus) y llega a Europa el 2 de diciembre | Varios medios especializados | Alta, pero no he leído el comunicado de OpenAI |
| Muse llega a la UE el 7 de diciembre (web, apps y WhatsApp), gratis para empezar, pide permiso antes de acciones importantes | The Next Web y otros medios | Alta; el despliegue en WhatsApp puede ser gradual |
| Grok Bot desde 30 $/mes, con un límite semanal compartido | Guías de precios de terceros | Media |
| Límite de Grok Bot doblado hasta el 4 de enero de 2027 | Una sola noticia, del 22-23 de diciembre | **Baja: confirmar antes de publicar** |
| Claude Duet sin lista de espera desde el 10 de diciembre, más de 150 países, sin EEE, Reino Unido ni Suiza | Artículo de Anthropic y TechRadar | Alta |
| OpenClaw: unas 397.000 estrellas en GitHub | Comparativas del 20-22 de diciembre | Alta |
| OpenClaw ejecuta sin pedir aprobación por defecto | Documentación de OpenClaw (exec approvals) | Alta para el modo por defecto en gateway y nodos |
| Hermes Agent 1.0 sale de beta el 8 de diciembre; escribe sus propias habilidades | Nous Research, documentación oficial | Alta |

No está en el vídeo, a propósito: si Grok Bot se puede usar desde España. Las fuentes se contradicen.

Los ejemplos (la tele, la cena, las tareas, los comandos) son ilustrativos y así lo dice el pie de cada escena.
