void setup() {
  // Configura el tamaño de la ventana a 400x400 píxeles y activa modo 3D
  size(400, 400, P3D);
  
  // Hace que los rectángulos (y otros shapes) se dibujen desde su centro
  rectMode(CENTER);
}

void draw() {
  background(200);  
  lights();
  
  // Traslada el origen de coordenadas al centro de la pantalla (width/2, height/2)
  translate(width/2, height/2, 0);
  
  // Guarda el estado actual de transformaciones para aislar los cambios siguientes
  pushMatrix();
  
  // Calcula el desplazamiento en X usando una función seno oscilatoria en función del tiempo
  float tx = 100 * sin(millis() / 1000.0);
  // Calcula el desplazamiento en Y usando una función coseno complementaria para movimiento circular
  float ty = 100 * cos(millis() / 1000.0);
  
  // Aplica la traslación con los valores calculados para el movimiento ondulado
  translate(tx, ty, 0);
  
  // Rota el cubo continuamente alrededor del eje Y, con frameCount convertido a radianes
  rotateY(radians(frameCount));
  // Rota el cubo alrededor del eje X a la mitad de velocidad (frameCount/2)
  rotateX(radians(frameCount / 2));
  
  // Calcula un factor de escala variable cíclico con función seno para agrandar y encoger el cubo
  float s = 1 + 0.3 * sin(millis() / 500.0);
  // Aplica la escala calculada al cubo
  scale(s);
  
  box(100);
  
  // Restaura las transformaciones previas para que no afecten el resto del dibujo
  popMatrix();
  
  // Color, texto
  fill(0);
  textSize(16);  
  textAlign(CENTER, CENTER);  
  text("Cubo animado con transformaciones", width/2, height - 30);
}
