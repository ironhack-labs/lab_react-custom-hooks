import { useEffect, useState } from 'react';
import axios from 'axios';

// Hook personalizado reutilizable para recuperar datos de cualquier URL.
export function useFetch(url) {
  // Guarda los datos que devuelve la API.
  const [data, setData] = useState(null);
  // Indica si la petición sigue cargando.
  const [loading, setLoading] = useState(true);
  // Guarda cualquier error que ocurra durante la petición.
  const [error, setError] = useState(null);

  useEffect(() => {
    // Nos ayuda a cancelar la petición si el componente se desmonta.
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        // Ponemos loading en true cada vez que empieza una petición nueva.
        setLoading(true);

        // Hacemos la petición y le pasamos la señal de cancelación.
        const response = await axios.get(url, { signal: controller.signal });

        // Guardamos los datos cuando la petición sale bien.
        setData(response.data);
        // Limpiamos errores anteriores si la nueva petición funciona.
        setError(null);
      } catch (err) {
        // Si la petición fue cancelada, la ignoramos.
        if (err.code === 'ERR_CANCELED' || axios.isCancel(err)) {
          return;
        }

        // Guardamos el error y borramos los datos anteriores.
        setError(err);
        setData(null);
      } finally {
        // Solo terminamos la carga si la petición no fue cancelada.
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    // Iniciamos la petición.
    fetchData();

    // La limpieza se ejecuta cuando el componente se desmonta o cambia la URL.
    return () => {
      controller.abort();
    };
  }, [url]);

  // Devolvemos solo los valores que necesita el componente.
  return { data, loading, error };
}
