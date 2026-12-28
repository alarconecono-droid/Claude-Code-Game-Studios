#!/bin/sh
# Construye juego/index.html (publicable) y juego/prueba.html (solo para pruebas).
cd "$(dirname "$0")" || exit 1
(cd en && python3 une.py | tail -1) && python3 build.py | grep -v "^OJO\|^ const yf"; python3 tools/sin.py
