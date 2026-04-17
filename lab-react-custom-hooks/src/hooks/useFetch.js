import { useState, useEffect } from "react";
import axios from "axios";

export function useFetch(url) {
  const [responseData, setResponseData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(null);

  useEffect(() => {
    async function fetchFromApi() {
      setIsLoading(true);

      try {
        const result = await axios.get(url);

        setResponseData(result.data);
        setHasError(null);
      } catch (error) {
        console.log("Error", error);

        setHasError(error);
        setResponseData(null);
      }

      setIsLoading(false);
    }

    fetchFromApi();
  }, [url]);

  return {
    data: responseData,
    loading: isLoading,
    error: hasError,
  };
}
