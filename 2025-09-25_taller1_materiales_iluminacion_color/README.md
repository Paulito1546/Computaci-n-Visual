# Proyecto Visualización 3D

## Breve explicación del mundo creado (concepto, idea principal).

He elegido crear una escena inspirada en el juego Silksong, un universo que aprecio especialmente. El juego se desarrolla en gran medida en entornos oscuros y con una atmósfera misteriosa.

En mi escena presento al personaje Hornet frente a un nuevo elemento central: una espada. Mi objetivo es destacar este momento clave manteniendo la atmósfera oscura y enigmática propia del universo del juego.

![Escena](renders/Image1.png)


## Estructura del Proyecto

```text
2025-09-30_taller_visual_3d/
├── entorno/               # threejs/
├── datos/                 # modelos .glb / referencias
├── resultados/            # renders, presets, GIFs
├── README.md
```

## Conceptos Aprendidos

En este taller se profundizó en el conocimiento y aplicación de:

- Transformaciones geométricas: manejo avanzado de escala, rotación y traslación en escenas 3D.

- Shaders y efectos visuales: creación e integración de texturas procedurales generadas en tiempo real mediante Canvas en Three.js.

- Materiales PBR: configuración y ajuste de parámetros como rugosidad, metalicidad y mapas normales para lograr gran realismo visual.

- Control de cámaras: implementación de conmutación entre cámaras perspectiva y ortográfica para mejorar la presentación y análisis visual.

- Presets de iluminación: diseño y aplicación de diferentes esquemas lumínicos para enriquecer la atmósfera y el impacto visual.

- Dirección de arte: gestión coherente de la atmósfera y estética basadas en referencias temáticas (universo Silksong).

## Herramientas y Entornos

- Three.js / Editor de Three.js (materiales PBR, CanvasTexture, scene traversal)

- JavaScript en el editor (scripts adjuntos a la escena)

- Generación de texturas procedurales con HTML Canvas

- Gestión de cámaras perspectiva y ortográfica

- Captura de resultados (renders PNG y GIF)


## Modelos GLB usados

| Nombre del modelo | Fuente | Modificaciones aplicadas |
| ----------------- | ------ | ----------------------- |
| Hornet | https://sketchfab.com/3d-models/shaw-hornet-hollow-knight-silksong-670a87a9234c40bc9c2a4f274f6d8cc1 | Escala: [1,5 ; 1,5 ; 1,5], Rotación: [0], Cambios en materiales: [descripción] |
| shattered_crystal_sword | https://sketchfab.com/3d-models/shattered-crystal-sword-24dd0362309142729ad5e8d222724b20 | Escala: [0,5 ; 0,5 ; 0;5], Rotación: [0], Cambios en materiales: [0] |
| tunel | https://www.cgtrader.com/free-3d-models/architectural/architectural-street/car-tunnel-d5afa58a-f263-4e97-a34b-d54878ddc924 | Escala: [0], Rotación: [0], Cambios en materiales: [0] |

## Iluminación


### Posiciones de las luces

- **Luz principal (Key light):** situada en la posición (8,6,8), ligeramente elevada y a la derecha respecto al personaje, para iluminar directamente y generar sombras marcadas.

- **Luz de relleno (Fill light):** ubicada frente a la luz principal, pero más baja (-4,8,-5) y con menor intensidad (0,5), con el fin de suavizar las sombras sin iluminar directamente al sujeto.

- **Luz de contorno (Rim light):** colocada detrás del personaje, orientada hacia la cámara (0,0,-90), y que crea un halo que separa la silueta del fondo oscuro.

- **Luz ambiental (Ambient light):** luz ambiental tenue que llena la escena desde todas las direcciones, suavizando las sombras y aportando un poco de ambientación general.
---

### Preset Día

- **Key light:** color blanco neutro (RGB 255, 255, 255), intensidad media-alta para simular luz natural brillante.

- **Fill light:** color blanco cálido (RGB 255, 244, 214), intensidad baja para suavizar sombras y añadir calidez.

- **Rim light:** luz blanca tenue (RGB 230, 230, 230) para resaltar levemente la silueta.

- **Ambient light:** luz suave blanca (RGB 200, 200, 200) para aportar luz ambiental discreta y mantener el realismo.
---

#### Foto Día
![Preset Día](renders/Image2_preset_day.png)

### Preset Atardecer

- **Key light:** color naranja cálido (RGB 211, 140, 60), intensidad media para simular la luz del sol poniente.

- **Fill light:** color rojizo suave (RGB 202, 165, 165), intensidad baja-media para un ambiente cálido y relajado.

- **Rim light:** luz roja/marron más intensa (RGB 125, 74, 76) para enfatizar la silueta en la oscuridad.

- **Ambient light:** luz suave blanca (RGB 200, 200, 200) para aportar luz ambiental discreta y mantener el realismo.
---

#### Foto Atardecer
![Preset Atardecer](renders/Image2_preset_night.png)

Estas configuraciones buscan crear una atmósfera coherente con el universo oscuro de Silksong, jugando con fuertes contrastes y colores adecuados para distintas horas del día, destacando texturas y detalles del modelo.

## Materiales y texturas

El vestido utiliza un material PBR con los siguientes parámetros:

- **Rugosidad (roughness):** 1
  Este valor permite simular una superficie textil ligeramente mate, con reflejos suaves que corresponden a una tela no brillante.

#### Vestido sin rugosidad

![Vestido sin rugosidad](renders/Image3_Dress_without_rugosity.png)  

#### Vestido con rugosidad
![Vestido con rugosidad](renders/Image3_Dress_with_rugosity.png)  

- **Metallicidad (metalness):** 0.5
 La incorporación de un aspecto metálico en la ropa permite resaltar detalles específicos, como adornos o hilos brillantes, que interactúan de manera diferente con la luz, aportando profundidad y realismo al material. Este toque metálico añade contraste y variaciones en los reflejos, enriqueciendo la apariencia general sin perder la esencia textil del tejido.

#### Vestido sin metallica
![Vestido sin metallica](renders/Image3_Dress_without_metallic.png)  
#### Vestido con metallica
![Vestido con metallica](renders/Image3_Dress_with_metallic.png)  

- **Mapa normal (normal map):** se usa para aportar relieve y detalle a la superficie sin aumentar la complejidad geométrica, lo que mejora el realismo en la interacción con la luz.

#### Vestido sin mapa
![Vestido sin mapa](renders/Image3_Dress_with_metallic.png)  
#### Vestido con mapa
![Vestido con mapa](renders/Image3_Dress_with_Map.png)  

Estas elecciones ofrecen un balance entre realismo visual y rendimiento, enfocándose en representar fielmente una tela clásica con detalles finos aportados por el normal map.

### Variaciones de iluminación

Aquí se presentan algunas capturas que muestran el vestido bajo diferentes configuraciones de luz.

![Vestido iluminado con preset de día](renders/Image3_Dress_all_preset_day.png)

*Vestido iluminado con la configuración de día, mostrando los detalles y textura del material.*

![Vestido iluminado con preset de atardecer](renders/Image3_Dress_with_Map.png)

*Vestido iluminado con la configuración de atardecer, resaltando tonos cálidos y ambiente suave.*

Estas imágenes ilustran la importancia de la iluminación y cómo afecta la apariencia de los materiales PBR utilizados.*

## Shaders con texturas procedurales

Este trabajo consistió en crear texturas procedurales simples (ajedrez y franjas) mediante JavaScript utilizando canvas HTML, y aplicarlas a objetos 3D en el editor Three.js usando un material PBR (Physically Based Rendering). El objetivo fue entender los fundamentos de la generación dinámica de texturas y su integración en una escena 3D.

### Creación de Texturas Procedurales

Las texturas se generaron a partir de un **canvas HTML**, sobre el cual se dibujó el patrón pixel a pixel mediante un script en JavaScript. Se desarrollaron dos funciones principales:

#### 1. Textura de Ajedrez (Checkerboard)

```javascript
function createCheckerboardTexture(size = 512, checkerSize = 64) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    const numCheckers = size / checkerSize;
    for (let i = 0; i < numCheckers; i++) {
        for (let j = 0; j < numCheckers; j++) {
            context.fillStyle = ((i + j) % 2 === 0) ? '#FFFFFF' : '#000000';
            context.fillRect(i * checkerSize, j * checkerSize, checkerSize, checkerSize);
        }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.needsUpdate = true;
    return texture;
}
```

Esta función genera un patrón de ajedrez alternando cuadros blancos y negros.

#### 2. Textura de Franjas (Stripes) Verticales en Blanco y Rojo


```javascript
function createStripesTexture(size = 512, stripeWidth = 32, direction = 'vertical') {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext('2d');
    const numStripes = size / stripeWidth;
    for (let i = 0; i < numStripes; i++) {
        context.fillStyle = (i % 2 === 0) ? '#000000' : '#FF0000';
        if (direction === 'vertical') {
            context.fillRect(i * stripeWidth, 0, stripeWidth, size);
        } else {
            context.fillRect(0, i * stripeWidth, size, stripeWidth);
        }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.needsUpdate = true;
    return texture;
}
```

Esta función dibuja franjas alternas verticales en blanco y rojo.


### Aplicación sobre Objetos en la Escena

Para aplicar estas texturas, se usó una función que busca un objeto mesh por su **nombre exacto** en la escena y le asigna la textura mediante su material PBR:

```javascript
function applyTextureToNamedMesh(texture, meshName) {
    let found = false;
    editor.scene.traverse(function(object) {
        if (object.isMesh && object.name === meshName) {
            texture.repeat.set(10, 1);
            texture.needsUpdate = true;
            object.material.map = texture;
            object.material.needsUpdate = true;
            found = true;
        }
    });
    if (!found) {
        console.warn('Mesh "' + meshName + '" non trouvé.');
    } else {
        editor.signals.materialChanged.dispatch(null);
        console.log('Texture appliquée avec répétition sur:', meshName);
    }
}
```

---

## Parámetros Modificables y Su Efecto

- `size` (int): Tamaño en píxeles del canvas. Influye en la resolución de la textura. (Ejemplo: 512)
- `checkerSize` (int): Tamaño en píxeles de cada cuadro del patrón ajedrez.
- `stripeWidth` (int): Ancho en píxeles de cada franja vertical u horizontal en la textura de franjas.
- `direction` (string): `'horizontal'` o `'vertical'` para las franjas.
- `texture.repeat.set(x, y)`: Controla cuántas veces se repite la textura sobre el objeto en dirección horizontal (x) y vertical (y).

---

## Parámetros Utilizados

Para el ajedrez:

```javascript
const checkerTexture = createCheckerboardTexture(512, 64);
applyTextureToNamedMesh(checkerTexture, 'lambert2');
```

Para las franjas verticales blancas y negras anchas:
```javascript
const stripesTexture = createStripesTexture(512, 256, 'vertical');
applyTextureToNamedMesh(stripesTexture, 'Plane');
```

En ambos casos la textura se repite 10 veces en horizontal con `texture.repeat.set(10,1)`.

---

### Resultados Visuales

#### Objeto con Textura de Ajedrez

![Espada y Ajedrez](renders/Image4_CheckerSword.png)  

---

#### Objeto con Textura de Franjas Verticales Blanco y Rojo

![Túnel y bandas](renders/Image4_TunelBande.png)  

---

## Modelos de Colores 

Mi paleta de colores está compuesta por un rojo intenso (#ff0000), blanco y negro, tres colores fundamentales que ofrecen un fuerte contraste visual. El rojo aporta un tono muy marcado, mientras que el blanco y el negro representan los extremos de la luminosidad.

El espacio cromático **CIELAB** es un modelo de color que representa la percepción humana de los colores de forma más precisa que el RGB. Se basa en tres componentes:  
- **L*** (luminosidad) que varía de 0 (negro absoluto) a 100 (blanco absoluto),  
- **a***, eje verde-rojo (valores negativos hacia el verde y positivos hacia el rojo),  
- **b***, eje azul-amarillo (valores negativos hacia el azul y positivos hacia el amarillo).

Este espacio está diseñado para que la distancia entre dos colores corresponda a la diferencia visual percibida por el ojo humano.

El uso del contraste perceptual en el espacio CIELAB para mi paleta permite garantizar que los materiales en rojo, blanco y negro estén bien separados visualmente. El negro y el blanco se distinguen por su extrema luminosidad, y el rojo destaca por su tono. Así, la diferencia entre estos colores, medida por la distancia en el espacio CIELAB, es lo suficientemente grande para asegurar una buena visibilidad y una clara diferenciación de los materiales en la escena.

## Cámaras

### Configuración de las cámaras en perspectiva y ortográfica

En la escena Three.js, primero creé dos cámaras distintas: una cámara en perspectiva y una cámara ortográfica. La cámara en perspectiva simula la visión humana, con un efecto de profundidad y perspectiva natural, lo que es ideal para una representación realista e inmersiva de mi mundo 3D. La cámara ortográfica, por otro lado, muestra los objetos sin perspectiva, es decir, sin disminución del tamaño con la distancia, lo cual es especialmente útil para vistas técnicas, planos 2D o depuraciones precisas donde las proporciones deben ser exactas.

### Implementación de un mecanismo para alternar entre las cámaras

Luego, implementé un script JavaScript adjunto a un objeto de la escena que gestiona este cambio. Este script detecta la presencia de las dos cámaras mediante sus nombres en la escena (PerspectiveCamera y OrthographicCamera). Inicializa la cámara en perspectiva como cámara activa por defecto. Gracias a un oyente de eventos de teclado, permite al usuario alternar entre ambas cámaras presionando la tecla "C". Para evitar problemas relacionados con activaciones múltiples del evento de teclado, el script ignora las repeticiones automáticas y no considera las teclas combinadas con Ctrl, Alt o Shift. El cambio se realiza actualizando la cámara activa en la escena mediante scene.userData.activeCamera.

```javascript
var cameraPerspective = scene.getObjectByName("PerspectiveCamera");
var cameraOrthographic = scene.getObjectByName("OrthographicCamera");
var currentCamera = cameraPerspective;

function init() {
    if (window.cameraSwitcherInitialized) return;
    window.cameraSwitcherInitialized = true;

    console.log("Script de caméra initialisé");

    if (cameraPerspective && cameraOrthographic) {
        console.log("Caméras trouvées");
        scene.userData.activeCamera = currentCamera;
    } else {
        console.log("Erreur : caméras non trouvées");
    }

    window.addEventListener('keydown', keydown);
}

function switchCamera() {
    if (currentCamera === cameraPerspective) {
        currentCamera = cameraOrthographic;
        console.log("Caméra orthographique activée");
    } else {
        currentCamera = cameraPerspective;
        console.log("Caméra perspective activée");
    }
    scene.userData.activeCamera = currentCamera;
}

function keydown(event) {
    if(event.repeat) return;
    if(event.altKey || event.ctrlKey || event.shiftKey) return;

    console.log("Touche pressée: " + event.key);

    if (event.key.toLowerCase() === 'c') {
        switchCamera();
    }
}

init();
```


### Aportes de cada vista al mundo 3D

La vista desde la cámara en perspectiva ofrece una sensación de realismo, inmersiva y natural, ideal para visualizar un entorno natural o arquitectónico como lo percibiría un observador humano. En cambio, la vista ortográfica ofrece una lectura más neutra y precisa de las formas, sin distorsiones de perspectiva, lo que facilita el diseño técnico, los alineamientos precisos y la visualización de los detalles sin deformaciones. Así, alternar entre estas dos vistas enriquece la comprensión y exploración del mundo 3D, combinando estética y precisión.

#### Cámara perspectiva
![Cámara perspectiva](renders/Image5_PerspectiveCamera.png) 

#### Cámara ortográfica
![Cámara ortográfica](renders/Image5_Orthagrafic_View_1.png) 
![Cámara ortográfica 2](renders/Image5_Orthagrafic_View_2.png) 

## Animaciones

### Rotación de la espada

```javascript
function update( event ) { 
  this.rotation.y += 0.01; 
}
```
### Movimiento lateral de la luz

```javascript
let direction = 1;

function update(event) {
  // Déplacer la lumière sur l'axe Z
  this.position.z += 0.05 * direction;

  // Inverser la direction entre -10 et 10 (plus profond et moins profond)
  if (this.position.z > 15) direction = -1;
  if (this.position.z < -10) direction = 1;
}
```

### Movimiento de abajo hacia arriba y luego rotación alrededor del sujeto de la cámara.


```javascript
let phase = 0; // 0 = montée, 1 = rotation
let angle = 0;

function update(event) {
  if (phase === 0) {
    // Phase montée
    camera.position.y += 0.005;
    camera.lookAt(0, 0, 0);
    if (camera.position.y >= 6) {
      phase = 1;
      camera.position.y = 6; // Fixer l'altitude
    }
  } else if (phase === 1) {
    // Phase rotation autour de (0,0,0) avec rayon 10
    angle += 0.005;
    const radius = 10;

    camera.position.x = Math.cos(angle) * radius;
    camera.position.z = Math.sin(angle) * radius;
    camera.position.y = 6; // Maintenir la hauteur constante

    camera.lookAt(0, 0, 0); // Regarder toujours le centre
  }
}
```

### Vídeo final

![Gif](renders/Final_animation_3.gif) 

## Conclusión

Le taller permitió consolidar el proceso de trabajo en el editor de Three.js, abarcando desde la importación de modelos GLB hasta la asignación de materiales PBR y la incorporación de texturas procedurales generadas en tiempo real. La interacción entre los parámetros de rugosidad, metalicidad y mapas normales evidenció cómo pequeños ajustes pueden modificar sustancialmente la percepción visual bajo distintos esquemas de iluminación.