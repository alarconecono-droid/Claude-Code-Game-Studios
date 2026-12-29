# Ánima: Ecos del Vínculo

RPG HD-2D para navegador (HTML, Canvas y WebGL, sin dependencias), en español e inglés.

- `juego/`: el juego listo para publicar. Se abre `juego/index.html` desde un servidor web.
- `base/index.html`: motor original sobre el que se aplican los cambios.
- `build.py`: ajustes al motor y unión de los módulos de `mod/`.
- `mod/`: módulos del juego (historia, encargos, combate, espíritus, gráficos, sonido, idioma…).
- `en/`: textos en español (`es.json`) y su traducción (`e0.txt` a `e7.txt`).
- `tools/`: pruebas automáticas (Playwright) y utilidades de imagen y sonido.
- `prompt-maestro-anima.txt`, `prompts-10-monstruos.md`: descripciones para crear sprites.

## Construir y probar

    sh constr.sh                      # genera juego/index.html, juego/prueba.html y juego/en.js
    node tools/srv.js juego           # servidor en http://localhost:8123
    mkdir -p cap falta
    node tools/acto1.js               # acto I completo
    node tools/hist.js                # acto II completo
    node tools/enc.js                 # encargos
    IDI=en node tools/acto1.js        # lo mismo en inglés

`juego/prueba.html` expone funciones internas para las pruebas: no publicarla.

La música se graba con `node tools/mus_graba.js` (partituras en `TEMAS`).

Las utilidades que recortan sprites o generan sonidos necesitan los archivos originales, que no están aquí; sus resultados sí están en `juego/img` y `juego/sfx`.

## Créditos

Basado en la novela «La Arquitecta de la Singularidad». Arte adicional: Hyptosis (CC-BY 3.0, OpenGameArt). Tileset de bosque: free_pixel_16_woods. Efectos de sonido: Kenney.nl, OpenGameArt y FSD50K (CC0). Música, personajes, criaturas y retratos: propios del juego.
