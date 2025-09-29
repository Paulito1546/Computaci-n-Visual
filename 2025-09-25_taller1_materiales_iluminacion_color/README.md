# Proyecto Visualización 3D

## Breve explicación del mundo creado (concepto, idea principal).

He elegido crear una escena inspirada en el juego Silksong, un universo que aprecio especialmente. El juego se desarrolla en gran medida en entornos oscuros y con una atmósfera misteriosa.

En mi escena presento al personaje Hornet frente a un nuevo elemento central: una espada. Mi objetivo es destacar este momento clave manteniendo la atmósfera oscura y enigmática propia del universo del juego.

![Escena](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image1.png)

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

![Preset Día](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image2_preset_day.png)

### Preset Atardecer

- **Key light:** color naranja cálido (RGB 211, 140, 60), intensidad media para simular la luz del sol poniente.

- **Fill light:** color rojizo suave (RGB 202, 165, 165), intensidad baja-media para un ambiente cálido y relajado.

- **Rim light:** luz roja/marron más intensa (RGB 125, 74, 76) para enfatizar la silueta en la oscuridad.

- **Ambient light:** luz suave blanca (RGB 200, 200, 200) para aportar luz ambiental discreta y mantener el realismo.
---
![Preset Atardecer](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image2_preset_night.png)

Estas configuraciones buscan crear una atmósfera coherente con el universo oscuro de Silksong, jugando con fuertes contrastes y colores adecuados para distintas horas del día, destacando texturas y detalles del modelo.

## Materiales y texturas

El vestido utiliza un material PBR con los siguientes parámetros:

- **Rugosidad (roughness):** 1
  Este valor permite simular una superficie textil ligeramente mate, con reflejos suaves que corresponden a una tela no brillante.

![Vestido sin rugosidad](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_without_rugosity.png)  
![Vestido con rugosidad](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_with_rugosity.png)  

- **Metallicidad (metalness):** 0.5
 La incorporación de un aspecto metálico en la ropa permite resaltar detalles específicos, como adornos o hilos brillantes, que interactúan de manera diferente con la luz, aportando profundidad y realismo al material. Este toque metálico añade contraste y variaciones en los reflejos, enriqueciendo la apariencia general sin perder la esencia textil del tejido.
![Vestido sin metallica](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_without_metallic.png)  
![Vestido con metallica](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_with_metallic.png)  

- **Mapa normal (normal map):** se usa para aportar relieve y detalle a la superficie sin aumentar la complejidad geométrica, lo que mejora el realismo en la interacción con la luz.

![Vestido sin mapa](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_with_metallic.png)  
![Vestido con mapa](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_with_Map.png)  

Estas elecciones ofrecen un balance entre realismo visual y rendimiento, enfocándose en representar fielmente una tela clásica con detalles finos aportados por el normal map.

### Variaciones de iluminación

Aquí se presentan algunas capturas que muestran el vestido bajo diferentes configuraciones de luz.

![Vestido iluminado con preset de día](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_all_preset_day)

*Vestido iluminado con la configuración de día, mostrando los detalles y textura del material.*

![Vestido iluminado con preset de atardecer](/computacion-visual-gitlab/2025-09-25_taller1_materiales_iluminacion_color/renders/Image3_Dress_with_Map.png))

*Vestido iluminado con la configuración de atardecer, resaltando tonos cálidos y ambiente suave.*

Estas imágenes ilustran la importancia de la iluminación y cómo afecta la apariencia de los materiales PBR utilizados.*
