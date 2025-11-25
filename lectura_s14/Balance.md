# Portada

**Actividad de Profundización: Algoritmos Modernos de Visión por Computador**

**Autor:** Entrega Académica  
**Fecha:** Noviembre de 2025  
**Institución:** UNAL (Universidad Nacional de Colombia)

**Fuentes Primarias Utilizadas:**

1. *SIFT: El ADN Visual de la Percepción Artificial* — Cómo algoritmos como SIFT permiten a las máquinas comprender y navegar nuestra realidad
2. *SLAM: El Motor Oculto de la Percepción Espacial* — De píxeles a mundos 3D con SLAM y Python
3. *SLAM: Enseñando a una Máquina a Navegar* — Una deconstrucción del proceso que permite la autonomía, desde los sensores hasta el mapa global
4. *ORB: Real Time Vision Unleashed* — El algoritmo que dio 'visión' en tiempo real a la robótica y la realidad aumentada

---

# Resumen Ejecutivo

La **visión por computadora** permite a máquinas, robots y dispositivos móviles entender el mundo visual que las rodea. Este documento presenta tres algoritmos fundamentales que transformaron esta capacidad: **SIFT**, **SLAM** y **ORB**.

**SIFT** (Scale-Invariant Feature Transform) revolucionó el reconocimiento de características al crear una "huella dactilar visual" que permanece estable incluso cuando los objetos cambian de tamaño, rotación o iluminación. Es el estándar de oro de la precisión.

**SLAM** (Simultaneous Localization and Mapping) resolvió el dilema circular de la autonomía: permite que un robot construya un mapa mientras descubre dónde se encuentra, simultáneamente. Combina teoría de geometría epipolar con optimización global para crear representaciones 3D coherentes de entornos desconocidos.

**ORB** (Oriented FAST and Rotated BRIEF) sintetizó dos algoritmos rápidos para crear la alternativa de código abierto a SIFT. Es el motor detrás de aplicaciones de realidad aumentada y robótica en dispositivos con recursos limitados.

Estos tres algoritmos representan la evolución de la percepción artificial: de la robustez teórica (SIFT) a la aplicabilidad práctica (ORB), pasando por la localización espacial (SLAM).

---

# Introducción

Desde que una cámara captura el primer fotograma hasta que un robot navega de forma autónoma por una habitación desconocida, existe un abismo conceptual. ¿Cómo transforma una máquina millones de píxeles en comprensión espacial?

La respuesta yace en tres pilares de la visión por computadora moderna:

1. **Extracción de características**: Identificar puntos únicos y memorables en imágenes.
2. **Emparejamiento de características**: Conectar esos puntos entre fotogramas consecutivos.
3. **Reconstrucción espacial**: Transformar correspondencias 2D en modelos 3D coherentes.

Este documento explora cómo SIFT, SLAM y ORB implementan estos principios, desde la teoría matemática hasta aplicaciones prácticas en robótica, realidad aumentada y navegación autónoma.

---

# Algoritmo 1 — SIFT

## ¿Qué Problema Resuelve SIFT?

Imaginemos que buscas identificar un rostro en una foto, pero la imagen está rotada, más iluminada o más lejana. Los algoritmos tradicionales fallarían: comparaban píxel a píxel, sin adaptarse a cambios.

**SIFT resuelve el problema de la invarianza**: crear una descripción de características visuales que permanezca idéntica incluso cuando el objeto sufre transformaciones de escala, rotación, iluminación o cambios de perspectiva menor.

En lugar de comparar imágenes completas, SIFT busca puntos de interés (esquinas, texturas) y los describe de forma robusta. Estos descriptores son la "huella dactilar visual" del objeto.

## Pipeline de SIFT: Paso a Paso

1. **Construcción de Pirámide Gaussiana**  
   Se crea una serie de imágenes borrosas progresivamente. Cada imagen se obtiene aplicando un filtro Gaussiano. Esto simula ver la escena en diferentes niveles de detalle.

2. **Cálculo de Diferencia de Gaussianas (DoG)**  
   Se restan imágenes Gaussianas adyacentes para resaltar características locales. Los puntos donde ocurren cambios abruptos (máximos y mínimos locales en DoG) son candidatos a características.

3. **Detección de Extremos en el Espacio de Escalas**  
   Se identifican píxeles que son extremos locales (máximos o mínimos) en su vecindario 3D: espacial (sus píxeles vecinos) y de escala (la escala anterior y siguiente). Estos son los **keypoints candidatos**.

4. **Filtrado de Puntos de Bajo Contraste**  
   Se descartan puntos sensibles al ruido. Si la intensidad es muy débil, la característica será poco confiable.

5. **Eliminación de Respuestas en Bordes**  
   Se usan técnicas similares al detector de esquinas Harris. Los puntos en bordes rectos son ambiguos (la característica es débil en una dirección). SIFT los elimina.

6. **Asignación de Orientación Canónica**  
   Para cada keypoint remanente, se calcula un histograma de orientaciones de gradientes en su región circundante. El pico de este histograma define la orientación principal del punto. Esto logra la **invarianza a la rotación**.

7. **Generación del Descriptor SIFT**  
   Se toma una región de 16×16 píxeles alrededor del keypoint, rotada según su orientación. Esta región se divide en una cuadrícula de 4×4 subregiones. En cada subregión, se crea un histograma de 8 orientaciones de gradientes. El resultado es un **vector de 128 dimensiones** que es altamente distintivo.

8. **Emparejamiento de Descriptores**  
   Los descriptores SIFT de dos imágenes se comparan. Dos descriptores son similares si la distancia euclidiana entre ellos es pequeña. Los emparejamientos se usan para reconocimiento de objetos, reconstrucción 3D o localización.

## Diagrama de Flujo — SIFT

```mermaid
graph TD
    A["Imagen Original"] --> B["Pirámide Gaussiana<br/>múltiples escalas"]
    B --> C["Diferencia de Gaussianas<br/>resaltar características"]
    C --> D["Detección de Extremos<br/>en espacio 3D"]
    D --> E["Filtrado: bajo contraste<br/>y bordes"]
    E --> F["Asignación de Orientación<br/>histograma de gradientes"]
    F --> G["Generación de Descriptor<br/>vector 128-dimensional"]
    G --> H["Emparejamiento con<br/>otras imágenes"]
    H --> I["Salida: Correspondencias<br/>2D-2D de características"]
```

## Ventajas de SIFT frente a Técnicas Tradicionales

**Ventaja 1: Invarianza a Escala**  
Los métodos clásicos (como template matching) fracasan si el objeto es más grande o pequeño. SIFT busca características en múltiples escalas (pirámide Gaussiana), por lo que reconoce objetos independientemente del tamaño. Esto es crítico en aplicaciones donde la cámara se acerca o aleja del objeto.

**Ventaja 2: Robustez a Rotación e Iluminación**  
SIFT asigna una orientación canónica a cada keypoint y normaliza los gradientes respecto a esa orientación. Incluso si la imagen se rota 90°, el descriptor permanece idéntico. Además, el descriptor se basa en direcciones de gradientes relativas, no valores de intensidad absolutos, lo que lo hace resistente a cambios de iluminación drásticos.

**Ventaja 3: Descriptores Distintivos y Únicos**  
El vector de 128 dimensiones captura la textura local de forma detallada. Dos objetos distintos muy raramente compartirán descriptores SIFT similares. Esto permite distinguir entre matches fiables (distancia baja) y ruido, usando umbrales de distancia.

## Definiciones de Términos Técnicos — SIFT

- **Keypoint (Punto clave)**: Un píxel o ubicación en la imagen que representa una característica visual distintiva (esquina, blob o textura). En SIFT, un keypoint es un máximo o mínimo local en el espacio DoG.

- **Descriptor**: Una representación numérica compacta de una región de la imagen alrededor de un keypoint. El descriptor SIFT es un vector de 128 números (típicamente, valores entre 0 y 255).

- **Pirámide Gaussiana**: Un conjunto de imágenes progresivamente borrosas derivadas de la original. Cada nivel simula una escala diferente. Permite detectar características que son estables en múltiples resoluciones.

- **Diferencia de Gaussianas (DoG)**: La imagen resultante de restar dos Gaussianas borrosas adyacentes. Los extremos locales en DoG corresponden a características salientes.

- **Gradiente**: El vector que apunta en la dirección de máximo cambio de intensidad en la imagen. Su magnitud mide qué tan rápido cambia la intensidad; su orientación indica hacia dónde cambia.

- **Histograma de Orientaciones**: Un gráfico que muestra cuántos píxeles en una región tienen gradientes apuntando en cada dirección (ej., 0°, 45°, 90°, …, 315°). El pico define la orientación dominante.

- **Invarianza**: La propiedad de un algoritmo de producir el mismo resultado incluso cuando la entrada sufre ciertas transformaciones (escala, rotación, cambios de iluminación).

- **Emparejamiento (Matching)**: El proceso de comparar descriptores de dos imágenes para encontrar pares que corresponden al mismo punto físico en el mundo 3D.

## Ejemplo Ilustrativo — SIFT

**Escenario**: Una cámara toma dos fotos de la misma casa: una de frente y otra rotada 45°.

**Paso 1**: SIFT detecta esquinas de las ventanas como keypoints en ambas imágenes.

**Paso 2**: Para la imagen original, asigna orientaciones (ej., 0° para una esquina vertical). Para la imagen rotada, detecta las mismas esquinas pero con orientaciones ajustadas (ej., 45°).

**Paso 3**: El descriptor captura el patrón de gradientes alrededor de cada esquina, normalizado a su orientación canónica.

**Paso 4**: Compara descriptores: aunque las orientaciones "brutas" difieran, después de la normalización, los descriptores son idénticos.

**Resultado**: SIFT identifica correctamente que la misma esquina aparece en ambas fotos, incluso rotada.

---

# Algoritmo 2 — SLAM

## ¿Qué Problema Resuelve SLAM?

Un robot entra en una casa vacía. No tiene un mapa. No conoce su posición inicial. Sus únicos sensores son una cámara y un acelerómetro.

**SLAM resuelve el dilema circular de la autonomía**: permite al robot construir un mapa mientras simultáneamente averigua dónde está dentro de ese mapa.

Sin SLAM, el robot estaría atrapado: necesitaría un mapa para localizar-se, pero necesitaría saber dónde está para construir el mapa. SLAM rompe este círculo separando el problema en dos componentes que trabajan en paralelo: localización rápida (Front-End) y mapeo global consistente (Back-End).

## Pipeline de SLAM Visual Monocular: Paso a Paso

1. **Captura de Fotogramas**  
   La cámara captura una secuencia de imágenes a una velocidad conocida (ej., 30 fotogramas por segundo).

2. **Front-End: Extracción de Características**  
   Para cada fotograma, se extraen puntos clave usando algoritmos como SIFT u ORB. Se crean descriptores para cada punto. Estos puntos actúan como "anclas" memorables en el fotograma.

3. **Front-End: Emparejamiento de Características**  
   Los descriptores del fotograma actual se comparan con los del fotograma anterior. Se identifican pares de puntos que corresponden a la misma ubicación 3D en el mundo, pero vistos desde dos posiciones de cámara diferentes.

4. **Front-End: Estimación de Pose Relativa (Geometría Epipolar)**  
   Dadas las correspondencias 2D entre dos fotogramas, se estima el movimiento de la cámara (rotación R y traslación t) usando la Matriz Esencial. La geometría epipolar restringe dónde puede estar un punto 3D dados sus proyectos 2D en dos imágenes.

5. **Front-End: Triangulación**  
   Con el movimiento de la cámara conocido y las correspondencias 2D identificadas, se calcula la posición 3D de cada punto mediante triangulación. Se proyectan rayos desde los dos centros de cámaras a través de los puntos 2D; su intersección es la posición 3D.

6. **Mapeo Local**  
   Los puntos 3D recién triangulados se añaden a un **mapa local** (una nube de puntos dispersa). Este mapa crece incrementalmente, fotograma a fotograma.

7. **Detección de Cierre de Bucles (Loop Closure)**  
   A medida que la cámara se mueve, acumula pequeños errores (deriva). Si la cámara retorna a un lugar que visitó anteriormente, el sistema lo detecta comparando descriptores actuales con un diccionario visual global (Bag-of-Words). Esta detección de bucle es el "¡ajá!" del SLAM.

8. **Back-End: Optimización del Grafo de Poses**  
   Cuando se detecta un bucle cerrado, el sistema reformula el problema como un **grafo**: cada nodo es una pose de cámara; cada arista es una restricción (correspondencias 2D o cierre de bucle). Se optimiza el grafo para minimizar el error global, redistribuyendo la deriva acumulada.

9. **Back-End: Bundle Adjustment (Refinamiento Final)**  
   Se refinan simultáneamente las poses de cámara y las posiciones de puntos 3D para minimizar el error de reproyección. El resultado es un mapa y una trayectoria globalmente consistentes.

10. **Salida Final**  
    Se produce un mapa 3D coherente (nube de puntos o malla) y la trayectoria exacta de la cámara a lo largo del tiempo.

## Diagrama de Flujo — SLAM

```mermaid
graph TD
    A["Captura de Fotogramas<br/>Cámara 30 Hz"] --> B["Front-End:<br/>Extracción de Características"]
    B --> C["Emparejamiento de<br/>Características"]
    C --> D["Estimación de Pose<br/>Geometría Epipolar"]
    D --> E["Triangulación<br/>Puntos 3D"]
    E --> F["Mapeo Local<br/>Nube de Puntos"]
    F --> G["Detección de<br/>Cierre de Bucles"]
    G -->|Bucle Detectado| H["Back-End:<br/>Optimización de Grafo"]
    G -->|Sin Bucle| F
    H --> I["Bundle Adjustment<br/>Refinamiento"]
    I --> J["Salida:<br/>Mapa 3D + Trayectoria"]
```

## Ventajas de SLAM frente a Técnicas Tradicionales

**Ventaja 1: Autonomía sin Mapas Preexistentes**  
Los sistemas GPS o mapas precargados requieren infraestructura externa. SLAM construye el mapa en tiempo real desde cero. Esto permite que robots operen en interiores, en plantas de manufactura sin GPS, o en entornos dinámicos donde los mapas preexistentes son obsoletos.

**Ventaja 2: Corrección Global a través de Cierre de Bucles**  
Sin cierre de bucles, la trayectoria se "desviaría" (deriva acumulada). Cuando SLAM detecta que la cámara retorna a una región visitada, ajusta globalmente toda la trayectoria para garantizar consistencia. Esto corrige errores retrospectivos sin recomputar todo desde cero.

**Ventaja 3: Escalabilidad Temporal**  
El Front-End opera en tiempo real (pocas decenas de milisegundos por fotograma). El Back-End se ejecuta periódicamente (cuando se detectan bucles). Esta separación permite que SLAM procese horas de video sin que la latencia crezca indefinidamente. Los sistemas SLAM modernos mantienen un mapa "local" activo y descartan puntos antiguos para mantener velocidad.

## Nota sobre Implementación en Python — SLAM

La biblioteca **OpenCV** proporciona todas las funciones necesarias para implementar SLAM básico:

```python
# Extracción de características con ORB
orb = cv2.ORB_create()
kp1, des1 = orb.detectAndCompute(img1, None)
kp2, des2 = orb.detectAndCompute(img2, None)

# Emparejamiento
bf = cv2.BFMatcher()
matches = bf.match(des1, des2)

# Extracción de puntos 2D
pts1 = np.float32([kp1[m.queryIdx].pt for m in matches])
pts2 = np.float32([kp2[m.trainIdx].pt for m in matches])

# Matriz Fundamental (RANSAC elimina outliers)
F, mask = cv2.findFundamentalMat(pts1, pts2, cv2.FM_RANSAC)

# Matriz Esencial y Recuperación de Pose
E = K.T @ F @ K
_, R, t, mask = cv2.recoverPose(E, pts1[mask.ravel()==1], 
                                 pts2[mask.ravel()==1], K)
```

## Sensores Comunes en SLAM

- **Cámara Monocular**: Una sola cámara. SLAM monocular requiere movimiento para triangular puntos. Es barato pero ambiguo en escala (el mapa puede estar en cualquier escala).

- **Cámara Estéreo**: Dos cámaras separadas. Proporciona profundidad directa sin necesidad de movimiento. Más robusto pero más costoso y complejo.

- **LIDAR**: Sensor de luz pulsada que mide distancias. SLAM basado en LIDAR es muy robusto a cambios de iluminación. Usado en vehículos autónomos y drones.

- **IMU (Inertial Measurement Unit)**: Acelerómetro y giróscopo. Complementa la visión: entre fotogramas rápidos, la IMU estima movimiento. Reduce la deriva.

- **Combinaciones**: Sistemas modernos (ej., ORB-SLAM 3) fusionan cámara monocular, estéreo, LIDAR e IMU simultáneamente para máxima robustez.

## Definiciones de Términos Técnicos — SLAM

- **Odometría Visual**: La estimación del movimiento de la cámara entre fotogramas consecutivos usando solo características visuales. Es local y propensa a la deriva.

- **Matriz Esencial (E)** y **Matriz Fundamental (F)**: Matrices que relacionan dos vistas de la misma escena 3D. Encapsulan la geometría epipolar. De E se pueden extraer R y t.

- **Geometría Epipolar**: La restricción geométrica que dice: si un punto 3D P se proyecta en p1 en la imagen 1 y p2 en la imagen 2, entonces p1, p2 y los dos centros de cámara son coplanares. Esto reduce el espacio de búsqueda.

- **Triangulación**: El proceso de calcular la posición 3D de un punto dados sus proyectos 2D en dos imágenes y el movimiento relativo entre cámaras.

- **Cierre de Bucles (Loop Closure)**: La detección de que la cámara ha retornado a una ubicación visitada previamente. Desencadena correcciones globales.

- **Grafo de Poses**: Una representación donde cada nodo es una pose (posición y orientación) de la cámara, y cada arista es una restricción (correspondencias visuales o cierre de bucle). Optimizar el grafo estima poses consistentes.

- **Bundle Adjustment**: Algoritmo que minimiza el error de reproyección: la diferencia entre dónde se proyecta un punto 3D predicho en una imagen y dónde realmente aparece. Refina simultáneamente poses y posiciones de puntos.

- **Nube de Puntos**: Una colección de puntos 3D que representa el entorno mapeado. Cada punto tiene coordenadas (x, y, z) en el sistema de coordenadas global.

## Ejemplo Ilustrativo — SLAM

**Escenario**: Un robot aspirador autónomo mapea un apartamento.

**Minutos 0–2**: El robot se mueve en línea recta por la sala. Extrae características, empareja fotogramas, estima pose. Construye una nube de puntos local. Front-End opera a 30 Hz sin demora.

**Minuto 5**: El robot ha explorado toda la sala y regresa al punto de partida. Back-End detecta que características actuales coinciden (en un diccionario visual) con características del minuto 0: ¡cierre de bucle!

**Minuto 5 (Back-End)**: El sistema detecta una contradicción: según Front-End, el robot está en la posición inicial, pero según la trayectoria acumulada, debería estar desplazado 30 cm. Se optimiza el grafo: se distribuye este error a lo largo de toda la trayectoria.

**Resultado**: El mapa pasa de estar "desplazado" a ser consistente. Las paredes son rectas, las esquinas cierran perfectamente. El robot ahora tiene un modelo 3D preciso de su entorno.

---

# Algoritmo 3 — ORB

## ¿Qué Problema Resuelve ORB?

SIFT es preciso pero lento. Analizar un fotograma de video toma segundos, inaceptable para aplicaciones en tiempo real (robótica, AR en móviles, navegación de drones).

Además, SIFT estuvo patentado hasta 2020. Su uso comercial requería licencias, frenando la innovación de código abierto.

**ORB resuelve el dilema velocidad-robustez**: combina dos algoritmos rápidos (FAST y BRIEF) para crear descriptores binarios (no flotantes) que se comparan en milisegundos y son de código abierto.

## Pipeline de ORB: Paso a Paso

1. **Detección FAST (Features from Accelerated Segment Test)**  
   Se recorre cada píxel de la imagen. Para cada píxel p, se considera un círculo de 16 píxeles vecinos a su alrededor (radio 3). Se compara la intensidad de p con la de los 16 píxeles. Si al menos 9 píxeles contiguos en el círculo son todos más brillantes o todos más oscuros que p (dentro de un umbral t), entonces p es una esquina (keypoint). Este método es **increíblemente rápido** porque solo usa comparaciones de intensidad, sin cálculos de gradientes complejos.

2. **Pirámide Multi-Escala**  
   Aunque FAST detecta esquinas rápidamente, es inestable ante cambios de escala. ORB aplica FAST en múltiples niveles de una pirámide (igual que SIFT, pero más eficiente). Esto le da cierta robustez a escala sin perder velocidad.

3. **Cálculo de Orientación**  
   Para cada keypoint FAST, se calcula el momento de primer orden de la intensidad en un parche circular alrededor del keypoint. Esto proporciona una orientación "canónica", permitiendo invarianza a rotación.

4. **Aplicación de BRIEF Rotado**  
   BRIEF (Binary Robust Independent Elementary Features) crea un descriptor binario seleccionando un conjunto predefinido de pares de píxeles (ej., 256 pares) en un parche alrededor del keypoint. Para cada par (p1, p2), se compara: si Intensidad(p1) > Intensidad(p2), se añade un '1' al descriptor; si no, un '0'. El resultado es una cadena de 256 bits (32 bytes). **BRIEF es muy rápido**, pero **no es invariante a rotación**: si la imagen rota, los mismos píxeles fisicos caen en posiciones diferentes en el parche, alterando el descriptor.

5. **Rotación del Patrón BRIEF (La Innovación Clave de ORB)**  
   ORB soluciona el problema rotando el patrón de pares de píxeles de BRIEF según la orientación del keypoint. En lugar de usar pares fijos, usa pares rotados. Ahora, al rotar la imagen, el descriptor permanece consistente. Esto es lo que hace a ORB diferente: BRIEF + rotación canónica.

6. **Emparejamiento**  
   Los descriptores ORB de dos imágenes se comparan usando la **distancia de Hamming** (número de bits que difieren). Esta es una operación muy rápida, optimizada a nivel de hardware (simple XOR de palabras binarias).

7. **Salida**  
   Correspondencias 2D entre imágenes, basadas en matches de descriptores ORB. Estas son usadas por SLAM o reconocimiento de objetos.

## Diagrama de Flujo — ORB

```mermaid
graph TD
    A["Imagen"] --> B["Pirámide Multi-Escala"]
    B --> C["Detección FAST<br/>círculo de 16 píxeles"]
    C --> D["Cálculo de Orientación<br/>momento de intensidad"]
    D --> E["Extracción BRIEF<br/>pares de píxeles"]
    E --> F["Rotación del Patrón BRIEF<br/>según orientación"]
    F --> G["Descriptor Binario<br/>256 bits"]
    G --> H["Emparejamiento<br/>distancia Hamming"]
    H --> I["Correspondencias<br/>2D fiables"]
```

## Ventajas de ORB frente a Técnicas Tradicionales

**Ventaja 1: Velocidad Extrema para Tiempo Real**  
SIFT requiere cálculo de gradientes complejos, pirámides Gaussianas e histogramas. FAST solo compara intensidades (9 comparaciones vs. cientos de operaciones flotantes). ORB procesa decenas de fotogramas por segundo incluso en móviles y single-board computers como Raspberry Pi. SIFT toma segundos por fotograma; ORB toma milisegundos.

**Ventaja 2: Código Abierto y Libre de Patentes**  
Desde 2020, SIFT ya no está patentado, pero durante años fue restrictivo. ORB nunca estuvo patentado. Esto permitió que comunidades académicas y de código abierto (OpenCV, ROS) lo adoptaran masivamente. La libertad legal aceleró la innovación.

**Ventaja 3: Descriptores Binarios y Memoria Compacta**  
El descriptor ORB es una cadena de 256 bits (32 bytes). El descriptor SIFT es 128 flotantes (512 bytes). Para aplicaciones con memoria limitada (drones, robótica embebida, AR en móviles), ORB es 16 veces más compacto. Además, comparar bits es más rápido que comparar flotantes en CPUs modernas.

## Limitaciones de ORB

A pesar de sus ventajas, ORB tiene restricciones:

- **Robustez a Escala Limitada**: Aunque opera en pirámides, no es tan robusto a cambios drásticos de escala como SIFT. Si un objeto se vuelve 10 veces más grande, ORB puede no detectarlo.

- **Menos Descriptores en Texturas Pobres**: En áreas planas (paredes blancas, cielos), FAST detecta pocas esquinas. SIFT sigue siendo mejor para texturas débiles.

- **Precisión Menor en Reconstrucción 3D**: Para reconstrucción offline donde máxima precisión es crítica (ej., fotogrametría arquitectónica), SIFT es preferible. ORB es para tiempo real y aplicaciones donde la velocidad es prioridad.

## Definiciones de Términos Técnicos — ORB

- **FAST (Features from Accelerated Segment Test)**: Detector rápido de esquinas basado en comparaciones de intensidad. Identifica píxeles cuyo círculo circundante contiene un arco de píxeles significativamente más brillantes u oscuros.

- **BRIEF (Binary Robust Independent Elementary Features)**: Descriptor binario que compara pares de píxeles dentro de un parche. El resultado es una cadena de bits.

- **Descriptor Binario**: Una representación compacta usando solo 0s y 1s. Ocupa menos memoria y es más rápido de comparar que descriptores de punto flotante.

- **Distancia de Hamming**: El número de posiciones en las que dos cadenas binarias difieren. Equivale a contar bits activados en el XOR de dos descriptores. Es una operación de CPU muy eficiente.

- **Invarianza a Rotación**: La propiedad de que un descriptor permanece idéntico incluso cuando la imagen rota. ORB logra esto rotando el patrón BRIEF según la orientación del keypoint.

- **Pirámide Multi-Escala**: Un conjunto de imágenes de resolución decreciente. Permite detectar características a diferentes escalas. ORB crea típicamente 8 niveles.

- **Orientación Canónica**: Una dirección de referencia asignada a un keypoint, usada para normalizar cálculos posteriores. En ORB, se calcula usando el momento de intensidad.

## Ejemplo Ilustrativo — ORB

**Escenario**: Un drone vuela sobre una ciudad y captura video a 30 Hz.

**Fotograma 1**: ORB detecta esquinas de edificios rápidamente (FAST). Calcula orientaciones. Genera descriptores binarios. Todo toma 10 ms.

**Fotograma 2** (33 ms después): Nuevas esquinas se detectan. Los descriptores se comparan con Fotograma 1 usando distancia Hamming (solo XOR de bits).

**Problema**: Una esquina en Fotograma 1 está rotada 30° en Fotograma 2 (el drone giró). Con BRIEF puro, los descriptores serían completamente diferentes. Con ORB rotado, el descriptor se rota también, manteniéndose casi idéntico.

**Resultado**: ORB empareja correctamente y SLAM estima el giro del drone. Todo ocurre a 100 FPS sin lag.

---

# Comparación Entre Los Tres Algoritmos

| Aspecto | SIFT | SLAM | ORB |
|---------|------|------|-----|
| **Problema Abordado** | Extracción y emparejamiento robusto de características independiente de escala, rotación e iluminación | Construcción simultánea de mapa 3D y localización del agente en tiempo real | Detección y emparejamiento rápido de características con invarianza a rotación, optimizado para tiempo real |
| **Complejidad Computacional** | O(n log n) — Muy alta. Requiere múltiples Gaussianas y histogramas. Segundos por fotograma. | Variable — Front-End O(n), Back-End O(m log m) donde m es el número de poses. Crece con duración de secuencia | O(n) — Muy baja. Solo comparaciones de intensidad y operaciones binarias. Milisegundos por fotograma |
| **Robustez (Escala)** | Muy alta — Invariante a cambios extremos de escala | Alta — Detecta cierres de bucle incluso tras deriva | Moderada — Funcionable hasta 5–10x cambios, menos con cambios extremos |
| **Robustez (Rotación)** | Muy alta — Histograma de orientaciones garantiza invarianza | Alta — Usa características robustas (ORB o SIFT) internamente | Alta — ORB base proporciona invarianza confiable |
| **Robustez (Iluminación)** | Muy alta — Descriptores normalizados insensibles a cambios drásticos | Alta — Características robustas proporcionan resistencia | Moderada — Comparaciones de intensidad pueden fallar bajo extremos cambios |
| **Tiempo Real** | No — Inaplicable para video en vivo a velocidad natural | Sí — Front-End garantiza latencia constante; Back-End periódico | Sí — Velocidades de centenas de fotogramas por segundo |
| **Requisitos de Hardware** | CPU con FPU (unidad flotante). Desktop o servidor. | CPU multi-core + GPU opcional. Laptop, desktop o servidor | CPU básica. Móvil, Raspberry Pi, drones embebidos |
| **Requisitos de Memoria** | Alto — 512 bytes por descriptor (128 flotantes). Pirámide completa en RAM | Alto — Mapa 3D crece. Típicamente MB a GB según tamaño entorno | Bajo — 32 bytes por descriptor (256 bits). Compacto |
| **Licencia / Patentes** | Libre desde 2020 (antes, patentado) | Libre (implementaciones OpenCV, ROS) | Libre y siempre código abierto |
| **Escenarios Ideales** | Reconocimiento de objetos offline, reconstrucción 3D de precisión (fotogrametría), benchmarking | Robótica autónoma, vehículos sin GPS, realidad aumentada robusta, exploración de entornos desconocidos | AR en móviles, SLAM en tiempo real (ORB-SLAM), robótica con recursos limitados, navegación de drones |
| **Casos de Fracaso** | Texturas repetitivas sin estructuras distintivas, cambios de iluminación extremos (noche a día), velocidad crítica | Entornos sin características visuales (paredes blancas), movimiento muy rápido (motion blur), espacios muy grandes sin cierre de bucles próximos | Texturas uniformes (cielos, paredes), cambios de escala mayor a 10x, oclusión severa, cambios drásticos de iluminación |
| **Ejemplo de Aplicación** | Google Lens, reconstrucción de monumentos históricos desde fotos turísticas | Google Tango (AR), Localización de rovers, SLAM en robots limpiadoras | Pokemon GO, ARCore en Android, ORB-SLAM en drones comerciales, navegación indoor en robótica |

---

# Diagramas de Flujo Completos

## Diagrama 1: SIFT (Completo)

```mermaid
graph TD
    Start["🖼️ Imagen de Entrada"] --> Pyramid["🔺 Construcción de Pirámide<br/>Gaussiana múltiples escalas"]
    Pyramid --> DoG["🔍 Diferencia de Gaussianas<br/>resaltar blobs"]
    DoG --> Extrema["⭐ Detección de Extremos<br/>máximos/mínimos en 3D"]
    Extrema --> FilterContrast["❌ Eliminación<br/>bajo contraste"]
    FilterContrast --> FilterEdge["❌ Eliminación<br/>en bordes"]
    FilterEdge --> Orientation["🔄 Asignación de Orientación<br/>histograma gradientes"]
    Orientation --> Descriptor["📊 Generación de Descriptor<br/>vector 128D"]
    Descriptor --> End["✅ Salida: Keypoints + Descriptores"]
```

**Cómo dibujarlo a mano**: Dibuja 7 cajas conectadas verticalmente. En la primera, un pequeño dibujo de una imagen. En la segunda, una pirámide. Las siguientes cajas representan filtros y transformaciones, con flechas doblando a la derecha cuando hay eliminaciones (filtros). Al final, una caja mayor representando el resultado.

---

## Diagrama 2: SLAM (Completo)

```mermaid
graph TD
    Video["🎥 Flujo de Video"] --> FrontEnd["⚡ Front-End<br/>Odometría Visual"]
    FrontEnd --> Extract["🔍 Extracción ORB/SIFT"]
    Extract --> Match["🔗 Emparejamiento<br/>Características"]
    Match --> Pose["📐 Estimación Pose<br/>Geometría Epipolar"]
    Pose --> Triangulate["🎯 Triangulación<br/>Puntos 3D"]
    Triangulate --> LocalMap["🗺️ Mapeo Local<br/>Nube de Puntos"]
    LocalMap --> LoopCheck{🔄 ¿Cierre<br/>de Bucle?}
    LoopCheck -->|No| LocalMap
    LoopCheck -->|Sí| BackEnd["🧠 Back-End<br/>Optimización Global"]
    BackEnd --> GraphOpt["⚙️ Optimización<br/>Grafo de Poses"]
    GraphOpt --> Bundle["🔧 Bundle Adjustment<br/>Refinamiento"]
    Bundle --> Output["✅ Salida: Mapa 3D<br/>+ Trayectoria"]
```

**Cómo dibujarlo a mano**: Dibuja un flujo vertical de 5 cajas para Front-End. Añade un bucle de retroalimentación (flecha hacia atrás) desde "Mapeo Local" hacia sí mismo. En el lado derecho, dibuja un rombo (decisión) "¿Bucle?". Si No, flecha hacia el bucle. Si Sí, flecha hacia 3 cajas de Back-End apiladas. Al final, una caja grande "Salida".

---

## Diagrama 3: ORB (Completo)

```mermaid
graph TD
    Image["🖼️ Imagen de Entrada"] --> Pyramid["🔺 Pirámide<br/>Multi-Escala"]
    Pyramid --> FAST["⚡ FAST:<br/>Círculo 16 píxeles"]
    FAST --> Compare["🔄 Comparación Intensidad<br/>p vs círculo"]
    Compare --> Keypoints["⭐ Detección Esquinas<br/>candidatos"]
    Keypoints --> Orientation["🔄 Orientación<br/>momento intensidad"]
    Orientation --> BRIEF["🔢 BRIEF:<br/>pares de píxeles"]
    BRIEF --> Rotate["🔄 Rotación Patrón BRIEF<br/>según orientación"]
    Rotate --> Descriptor["📦 Descriptor Binario<br/>256 bits"]
    Descriptor --> Matching["🔗 Emparejamiento<br/>Hamming Distance"]
    Matching --> Output["✅ Correspondencias<br/>2D fiables"]
```

**Cómo dibujarlo a mano**: Dibuja 7 cajas en vertical para el pipeline. A mitad de camino, añade un pequeño dibujo circular (FAST) mostrando el círculo de 16 píxeles. Luego, muestra dos píxeles p1 y p2 siendo comparados. Finalmente, una cadena de bits (1 y 0s alternados) representando el descriptor.

---

