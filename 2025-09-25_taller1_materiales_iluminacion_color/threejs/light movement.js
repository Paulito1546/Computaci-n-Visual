let direction = 1;

function update(event) {
  // Déplacer la lumière sur l'axe Z
  this.position.z += 0.05 * direction;

  // Inverser la direction entre -10 et 10 (plus profond et moins profond)
  if (this.position.z > 15) direction = -1;
  if (this.position.z < -10) direction = 1;
}
