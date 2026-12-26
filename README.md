# Pibe de barrio

Juego de fútbol argentino para el celular, en horizontal. Creás un pibe de 14 años y manejás su carrera, de la Novena a Primera.

## Carpetas

- `pibe/`: el juego. No hay que compilar nada: abrí `pibe/index.html` en el navegador.
- `app-iphone/`: la versión instalable, con ícono y uso sin internet. `python3 app-iphone/armar.py` la arma a partir de `pibe/` y deja la carpeta `pibe-de-barrio/` y su `.zip`, que no se guardan en el repositorio.
- `pruebas/`: pruebas automáticas con Playwright. Por ejemplo, `node pruebas/nov.js 844 390` recorre las gambetas y el progreso, y `node pruebas/pwa.js` revisa la instalación (antes hay que correr `armar.py`).

La partida se guarda en el navegador. Para pasarla a otro lado: Menú → Copiar código de partida.

## Publicación

Cada cambio en `pibe/` o `app-iphone/` que llega a `main` se publica solo en https://argrama.github.io/juego-de-futbol-para-celular/ (`.github/workflows/publicar.yml`). Requiere Settings → Pages → Source: GitHub Actions.
