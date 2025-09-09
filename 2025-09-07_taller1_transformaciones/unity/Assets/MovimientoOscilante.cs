using UnityEngine;

public class MovimientoOscilante : MonoBehaviour
{
    public float intervaloMovimiento = 2f;   // segundos entre cada movimiento aleatorio
    public float cantidadMovimiento = 1f;    // distancia de traslación
    public float velocidadRotacion = 90f;    // grados por segundo para rotación constante
    public float amplitudEscalado = 0.5f;    // amplitud de la oscilación en el escalado

    private float temporizador = 0f;

    void Update()
    {
        temporizador += Time.deltaTime;

        // Cada cierto tiempo, se traslada aleatoriamente en el eje X o Y
        if (temporizador >= intervaloMovimiento)
        {
            temporizador = 0f;

            // Escoger aleatoriamente el eje X o Y para traslación
            Vector3 direccion = (Random.value > 0.5f) ? Vector3.right : Vector3.up;

            // Aplicar traslación con transform.Translate()
            transform.Translate(direccion * cantidadMovimiento, Space.World);
        }

        // Rotación constante según deltaTime
        transform.Rotate(Vector3.up, velocidadRotacion * Time.deltaTime);

        // Escalado oscilante en función de Mathf.Sin(Time.time)
        float escala = 1f + Mathf.Sin(Time.time) * amplitudEscalado;
        transform.localScale = new Vector3(escala, escala, escala);
    }
}

