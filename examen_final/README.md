# Examen Final – Computación Visual

## Integrante
Nombre Estudiante (ID)

## Punto 1 – Python (Procesamiento de Imágenes)
**Enfoque:** Se cargó una imagen de un Tigre (animal en peligro). Se aplicaron filtros de suavizado Gaussiano para reducir ruido y Canny para obtener la estructura estructural del animal. Posteriormente, se separaron los canales RGB observando la dominancia del rojo. Finalmente, se usaron operaciones morfológicas (dilatación y erosión) para manipular la máscara binaria de bordes.

**Resultados (GIF):**
![Proceso Python](python/gifs/proceso_imagen.gif)

## Punto 2 – Three.js (Escena 3D)
**Descripción:** Se creó una escena con iluminación ambiental y direccional. La composición incluye un cubo (textura madera), una esfera (textura piedra) y un torus knot (wireframe).
**Interacción:**
- **Animación:** El cubo rota sobre su eje y el torus levita.
- **Cámara:** Se puede alternar entre vista frontal y lateral presionando la tecla **'C'**.
- **Controles:** Se implementó `OrbitControls` para zoom y rotación libre.

**Ejecución:**
1. Navegar a la carpeta `threejs/`.
2. Ejecutar servidor local: `npx serve` o `python -m http.server`.
3. Abrir `localhost:8000`.

**Resultados (GIF):**
![Escena Threejs](threejs/gifs/escena.gif)

# 4. Empaquetado final para descargar
shutil.make_archive("examen_final_entrega", 'zip', "examen_final")
print("\n🎉 ¡PROCESO COMPLETADO! Descarga 'examen_final_entrega.zip' desde la barra lateral izquierda.")