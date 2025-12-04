# Examen Final – Computación Visual

## Punto 1 – Procesamiento de Imágenes en Python

### Instrucciones de Ejecución

Para ejecutar este proyecto:
1. Descargue el archivo `examen_final_python.ipynb`
2. Abra el archivo en un cuaderno (por ejemplo, Google Colab)
3. Ejecute el cuaderno: no es necesario descargar la foto, se descarga automáticamente

### Detalles de Implementación

Para este primer punto, el objetivo fue analizar y transformar la imagen de un animal en vía de extinción (Tigre de Bengala) mediante técnicas de visión por computador. Iniciamos cargando la imagen original en formato RGB y aplicamos filtros de preprocesamiento: un suavizado Gaussiano para eliminar el ruido de alta frecuencia (detalles finos irrelevantes) y un detector de bordes Canny, el cual nos permite extraer la estructura geométrica pura del animal, ignorando la información de color.

Posteriormente, trabajamos sobre la versión binarizada de la imagen utilizando operaciones morfológicas. Aplicamos una 'Dilatación' para engrosar y conectar las líneas de los bordes detectados, cerrando pequeños huecos, seguido de una 'Erosión'. Esta combinación nos permitió limpiar la máscara del objeto, resaltando la silueta del tigre de una manera más robusta que la detección de bordes simple.

**Resultados (GIF):**
La secuencia a continuación muestra: *Original -> Filtros (Blur/Canny) -> Original -> Morfológicas (Dilatación/Erosión)*.

![Proceso Python](python/gifs/proceso_imagen.gif)

---

## Punto 2 – Escena con Formas Básicas en Three.js

Se construyó una escena 3D interactiva compuesta por primitivas geométricas texturizadas, iluminación dinámica y controles de usuario.

### Instrucciones de Ejecución
Para correr este proyecto localmente:
1. Asegúrate de tener instalado **Node.js** o **Python**.
2. Abre una terminal en la carpeta `threejs/`.
3. Ejecuta un servidor local:
   - Con Python: `python -m http.server 8000`
   - Con Node (npx): `npx serve`
4. Abre tu navegador en `http://localhost:8000`.

### Detalles de Implementación

#### 1. Cambio de Perspectiva
Se implementaron dos cámaras (`PerspectiveCamera`): una frontal/aérea y otra lateral. Se añadió un "Event Listener" para detectar la tecla **'C'**, la cual alterna la variable `currentCamera` que usa el renderizador.

```javascript
window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'c') {
        // Alternar entre cámara 1 y cámara 2
        currentCamera = (currentCamera === camera1) ? camera2 : camera1;
        controls.object = currentCamera; // Actualizar controles
    }
});
```

#### 2. Animaciones

La animación se logra dentro del bucle de renderizado `animate()`, usando requestAnimationFrame. Se modifican las propiedades de rotación de los objetos en cada frame.

```javascript
function animate() {
    requestAnimationFrame(animate);
    // Rotación continua del cubo
    cube.rotation.y += 0.01;
    cube.rotation.x += 0.005;
    renderer.render(scene, currentCamera);
}
```

#### 3. Texturas

Se cargaron texturas externas para dar realismo a los objetos geométricos usando TextureLoader.
- Madera (Cubo): https://images.pexels.com/photos/129733/pexels-photo-129733.jpeg?auto=compress&cs=tinysrgb&w=600
- Piedra (Esfera): https://www.sketchuptextureclub.com/public/texture_m/247-old-wall-stone-texture-seamless.jpg

```javascript
const textureLoader = new THREE.TextureLoader();
const woodTexture = textureLoader.load('textures/wood.jpg');
const stoneTexture = textureLoader.load('textures/stone.jpg');
```

#### 4. OrbitControls

Se utilizó la librería `OrbitControls` importada desde los addons de Three.js para permitir al usuario rotar alrededor de la escena y hacer zoom con el mouse.

```javascript
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const controls = new OrbitControls(camera1, renderer.domElement);
controls.enableDamping = true; // Suavizado del movimiento
```

**Resultados (GIF):**
![Escena Threejs](threejs/gifs/escena.gif)
