
#ejecuta este comando en el directorio fmps91.github.io el script_windows.ps1
#ejecutar en el terminal de windows: ./script_windows.ps1


# proceso 1 de eliminar los archivos generados anteriormente ------

# Eliminar el archivo index.html
if (Test-Path "index.html") {
    Remove-Item "index.html" -Force
    Write-Host "Archivo index.html eliminado."
} else {
    Write-Host "index.html no existía."
}

# Lista de directorios a eliminar
$directorios = @("assets", "images", "librarys")

foreach ($dir in $directorios) {
    if (Test-Path $dir) {
        # -Recurse elimina todo lo que esté dentro de la carpeta
        Remove-Item $dir -Recurse -Force
        Write-Host "Directorio $dir eliminado."
    } else {
        Write-Host "El directorio $dir no existía."
    }
}

Write-Host "Proceso terminado."

# proceso 2 de copiar los archivos generados ------

# copiar todos los archivos generados
#Copy-Item -Path "cv\page\*" -Destination ".." -Recurse -Force

# copiar los archivos individuales
#Copy-Item -Path "cv\page\images" -Destination ".." -Recurse
#Copy-Item -Path "cv\page\librarys" -Destination ".." -Recurse
#Copy-Item -Path "cv\page\assets" -Destination ".." -Recurse
#Copy-Item -Path "cv\page\index.html" -Destination ".."
#Copy-Item -Path "cv\page\favicons.svg" -Destination ".."
#Copy-Item -Path "cv\page\icons.icons" -Destination ".."