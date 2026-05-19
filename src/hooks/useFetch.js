useEffect(() => {
  const controller = new AbortController();

  const fetchData = async () => {
    try {
      const response = await axios.get(url, { signal: controller.signal });
      setData(response.data);
      setError(null);
    } catch (err) {
      if (axios.isCancel(err)) return; // Ignorar cancelaciones
      setError(err);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  fetchData();

  return () => controller.abort(); // Limpieza al desmontar
}, [url]);