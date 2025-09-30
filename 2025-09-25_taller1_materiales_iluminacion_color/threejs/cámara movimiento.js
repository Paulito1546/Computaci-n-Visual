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
