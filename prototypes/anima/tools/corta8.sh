# recorta las 12 láminas, cuatro a la vez: sh tools/corta8.sh carpeta
for g in "0 1 2 3" "4 5 6 7" "8 9 10 11"; do for n in $g; do python3 tools/recorta8.py $1 $n 2>&1 | tail -3 & done; wait; done
