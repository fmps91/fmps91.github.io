#!/bin/bash

#ejecuta este comando en el directorio fmps91.github.io: chmod +x script_mac_ubuntu.sh
# 2 formas de ejecutar el bash
# una asi en el terminal: ./script_mac_ubuntu.sh
# otra es asi en el terminal: bash script_mac_ubuntu.sh


# proceso 1 de eliminar los archivos generados anteriormente ------

# Eliminar el archivo index.html si existe
if [ -f "index.html" ]; then
    rm "index.html"
    echo "Archivo index.html eliminado."
else
    echo "index.html no existía."
fi

# Eliminar el archivo favicons.svg si existe
if [ -f "favicon.svg" ]; then
    rm "favicon.svg"
    echo "Archivo favicon.svg eliminado."
else
    echo "favicon.svg no existía."
fi

# Eliminar el archivo icons.icons si existe
if [ -f "icons.svg" ]; then
    rm "icons.svg"
    echo "Archivo icons.svg eliminado."
else
    echo "icons.svg no existía."
fi

# Eliminar los directorios y todo su contenido
for dir in assets images librarys; do
    if [ -d "$dir" ]; then
        rm -rf "$dir"
        echo "Directorio $dir eliminado."
    else
        echo "El directorio $dir no existía."
    fi
done

echo "Proceso terminado."

# proceso 2 de copiar los archivos generados ------
# un solo comando
#cp -R cv/page/* . 

# varios comandos este es recomendando porque puede que tengas archivos
# que no quieras copiar y te evita problemas
# cp -R cv/page/images ..
# cp -R cv/page/librarys ..
# cp -R cv/page/assets ..
# cp -R cv/page/index.html ..
# cp -R cv/page/favicons.svg ..
# cp -R cv/page/icons.svg ..
