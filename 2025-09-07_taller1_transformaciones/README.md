# Taller 1 - Transformaciones Básicas en Computación Visual
 
## Fecha
`2025-09-09` 

---

## Objetivo del Taller

Explorar los conceptos fundamentales de transformaciones geométricas (traslación, rotación y escala) en distintos entornos de programación visual. Cada estudiante debe crear un "Hola Mundo Visual" donde se muestre un objeto o escena básica y se le apliquen transformaciones estáticas y animadas en función del tiempo.
---

## Conceptos Aprendidos

### Python

- [x] Transformaciones geométricas (escala, rotación, traslación)
- [x] Matrices de transformación homogéneas 3x3
- [x] Coordenadas homogéneas (x, y, 1)
- [x] Animaciones por interpolación temporal
- [x] Generación de GIFs animados
- [x] Rotación alrededor del centroide de figuras
- [x] Movimientos oscilatorios y cíclicos

### Unity

- [x] Transformaciones geométricas (traslación, rotación y escalado)
- [x] Traslación aleatoria (`transform.Translate()`, `Time.deltaTime`) 
- [x] Rotación dependiente del tiempo 
- [x] Escalado oscilante con funciones trigonométricas
- [x] Programación en C# para Unity

### Three.js con React Three Fiber

- [x] Transformaciones geométricas: escala, rotación y traslación de objetos 3D para animación
- [x] Uso avanzado de React Three Fiber para renderizado 3D en aplicaciones web
- [x] Control de cámara con OrbitControls para navegación intuitiva en escenas 3D
- [x] Gestión del ciclo de renderizado y animaciones usando hooks `useFrame` y `useRef`
- [x] Técnicas para mejorar la experiencia de usuario mediante instrucciones visuales en la interfaz

### Processing 

- [x] Transformaciones geométricas (escala, rotación, traslación)
- [x] Animación basada en tiempo (frameCount, millis())
- [x] Funciones trigonométricas para movimiento (sin, cos)
- [x] Matrices de transformación (pushMatrix, popMatrix)
- [x] Gráficos 3D en Processing
- [x] Sistema de coordenadas y origen de referencia

---

## Herramientas y Entornos

Especifica los entornos usados:

- Python (`numpy`, `matplotlib`, `imageio`, `IPython.display`)
- Google Colab
- Unity (versión LTS, C#)
- Three.js / React Three Fiber y Drei para renderizado 3D e interacción (JavaScript / JSX para desarrollo frontend)
- Processing IDE (versión 4.3+)
- Vscode

---

## Estructura del Proyecto

```
2025-04-15_taller1_transformaciones/
├── python/               
├── unity/                 
├── threejs/   
├── processing/  
├── resultados/    
├── README.md
```

---

## Implementación

### Etapas realizadas

#### Python

1. **Creación de figura 2D**: Definición de triángulo como array numpy con coordenadas (x,y)
2. **Implementación de matrices de transformación**: Traslación, rotación y escala usando matrices homogéneas 3x3
3. **Desarrollo de animaciones**: Bucles temporales con interpolación para crear movimiento fluido
4. **Optimización de rotación**: Rotación alrededor del centroide calculado dinámicamente
5. **Exportación a GIF**: Generación de archivos animados usando imageio

#### Unity

1. **Preparación de escena**: Creación de proyecto 3D vacío en Unity y adición de un cubo.
2. **Creación del script**: Desarrollo del script C# con las transformaciones requeridas.
3. **Asignación del script**: Vinculación del script al objeto 3D en la escena.
4. **Ejecución y pruebas**: Verificación del comportamiento de las transformaciones.

#### Three.js con React Three Fiber

1. **Creación de la geometría animada** : esfera que describe una trayectoria circular y rota sobre su propio eje.
2. **División visual de la esfera en dos mitades con colores contrastantes** : facilitar la percepción de la rotación.
3. **Implementación de controles de navegación con `OrbitControls`** : permitir rotar, hacer zoom y mover la cámara.
4. **Ajuste del fondo de la escena a color negro** :  mejorar el contraste y la visibilidad del objeto.
5. **Añadido un panel de instrucciones** : que el usuario conozca cómo interactuar con la escena.

#### Processing 

1. **Configuración del entorno 3D**: Establecimiento de ventana 400x400 con modo P3D y luces básicas.
2. **Aplicación de transformaciones**: Implementación de translate(), rotate() y scale() con funciones temporales.
3. **Animación temporal**: Uso de millis() y frameCount para crear movimientos continuos y cíclicos.
4. **Aislamiento de transformaciones**: Aplicación de pushMatrix() y popMatrix() para mantener transformaciones locales.

### Código relevante

#### Python

##### Matrices de transformación homogéneas
```python
def traslacion(puntos, tx, ty):
    T = np.array([[1, 0, tx],
                  [0, 1, ty],
                  [0, 0, 1]])
    puntos_h = np.hstack([puntos, np.ones((puntos.shape[0], 1))])
    return (T @ puntos_h.T).T[:, :2]

def rotacion_centro(puntos, theta):
    c = np.mean(puntos[:-1], axis=0)  # Centroide
    puntos_shift = puntos[:, :2] - c
    R = np.array([[np.cos(theta), -np.sin(theta)],
                  [np.sin(theta),  np.cos(theta)]])
    puntos_rot = (R @ puntos_shift.T).T
    return np.vstack([puntos_rot + c, puntos_rot[0] + c])
```
#### Unity

```csharp
using UnityEngine;

public class MovimientoOscilante : MonoBehaviour
{
    public float intervaloMovimiento = 2f;   // segundos entre movimientos
    public float cantidadMovimiento = 1f;    // distancia de traslación
    public float velocidadRotacion = 90f;    // grados por segundo
    public float amplitudEscalado = 0.5f;    // amplitud de oscilación

    private float temporizador = 0f;

    void Update()
    {
        temporizador += Time.deltaTime;

        // Traslación aleatoria en X o Y cada ciertos segundos
        if (temporizador >= intervaloMovimiento)
        {
            temporizador = 0f;
            Vector3 direccion = (Random.value > 0.5f) ? Vector3.right : Vector3.up;
            transform.Translate(direccion * cantidadMovimiento, Space.World);
        }

        // Rotación constante dependiente de deltaTime
        transform.Rotate(Vector3.up, velocidadRotacion * Time.deltaTime);

        // Escalado oscilante con Mathf.Sin(Time.time)
        float escala = 1f + Mathf.Sin(Time.time) * amplitudEscalado;
        transform.localScale = new Vector3(escala, escala, escala);
    }
}
```
#### Three.js con React Three Fiber

```jsx
function AnimatedSphere() {
  const groupRef = useRef()
  const clock = useThree((state) => state.clock)

  useFrame(() => {
    const t = clock.getElapsedTime()
    groupRef.current.position.x = Math.cos(t) * 2
    groupRef.current.position.z = Math.sin(t) * 2
    groupRef.current.rotation.y += 0.01
    const scale = 1 + 0.3 * Math.sin(t)
    groupRef.current.scale.set(scale, scale, scale)
  })

  return (
    <group ref={groupRef}>
      <HalfColoredSphere />
    </group>
  )
}

export default function App() {
  return (
    <>
      <div style={{ padding: 10, background: '#222', color: 'white', fontFamily: 'sans-serif' }}>
        <h2>Instrucciones para navegar la escena</h2>
        <ul>
          <li><b>Rotar:</b> clic izquierdo y arrastrar el mouse</li>
          <li><b>Zoom:</b> usar la rueda del mouse</li>
          <li><b>Mover lateralmente:</b> clic derecho y arrastrar o Shift + clic izquierdo y arrastrar</li>
          <li><b>Touchpad:</b> usar gestos equivalentes de arrastre y zoom</li>
        </ul>
      </div>
      <Canvas style={{ height: 400 }} camera={{ position: [0, 2, 5], fov: 60 }}>
        <color attach="background" args={['black']} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} />
        <AnimatedSphere />
        <OrbitControls />
      </Canvas>
    </>
  )
}
```
#### Processing 

```java
// Movimiento ondulado usando funciones trigonométricas
float tx = 100 * sin(millis() / 1000.0);
float ty = 100 * cos(millis() / 1000.0);
translate(tx, ty, 0);

// Rotación continua en múltiples ejes
rotateY(radians(frameCount));
rotateX(radians(frameCount / 2));

// Escala cíclica
float s = 1 + 0.3 * sin(millis() / 500.0);
scale(s);
```

---

## Resultados Visuales

### Python :

![deteccion](./2025-09-07_taller1_transformaciones/resultados/escalado_python.gif )

![deteccion](./2025-09-07_taller1_transformaciones/resultados/rotacion_python.gif )

### Unity 

![deteccion](./2025-09-07_taller1_transformaciones/resultados/escalado_rotacion_translacion_aleatoria_unity.gif )

### Three.js con React Three Fiber

![deteccion](./2025-09-07_taller1_transformaciones/resultados/navegar_escena_esfera.gif )

### Processing
![cubo_animado_transformaciones_3d](./resultados/rotacion_escalado_translacion_ciclicamente_processing.gif)

---


## Reflexión Final

Descubrí cómo mover y girar objetos en un espacio 3D usando matrices para transformar sus posiciones. También entendí que con funciones matemáticas como seno y coseno se pueden hacer movimientos circulares y ondulados. Aprendí la diferencia entre animaciones basadas en el tiempo real y en el conteo de cuadros.

Lo más difícil fue lograr que un objeto gire alrededor de su centro en movimiento mientras se traslada. También tuve que aprender a sincronizar las animaciones con la interacción del usuario sin que se vuelva lento. Me pareció fascinante cómo las matemáticas crean movimientos que se ven naturales.

En próximos proyectos usaré herramientas interactivas para controlar mejor las animaciones, aplicaré transformaciones más complejas con matrices 4x4, y combinaré varias figuras geométricas. Además, quiero conectar las animaciones con datos en vivo desde Python para hacer visualizaciones 3D realmente interactivas.

---

## Checklist de Entrega

- [x] Carpeta `2025-04-15_taller1_transformaciones`
- [x] Código limpio y funcional
- [x] GIF incluido con nombre descriptivo (si el taller lo requiere)
- [x] Visualizaciones o métricas exportadas
- [x] README completo y claro
- [x] Commits descriptivos en inglés

---