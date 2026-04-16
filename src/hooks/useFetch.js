import { useState, useEffect } from "react";
import axios from "axios";

export function useFetch(url) {
  const [data, setData] = useState([]);  // <- [] en vez de null
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(url, { signal: controller.signal });
        setData(response.data);      // array ya viene de la API
        setError(null);
      } catch (err) {
        if (err.name === 'CanceledError') {
          console.log("Request canceled:", err.message);
          return;
        }
        setError(err);
        setData([]);                 // mantén siempre array
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}