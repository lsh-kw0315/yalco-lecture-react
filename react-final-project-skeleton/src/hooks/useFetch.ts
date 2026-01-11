import { useEffect, useState } from "react";
import type { Book } from "../types";

const API_BASE_URL = "http://localhost:3000";

export const useFetch = (endpoint: string, options?: RequestInit) => {
  const [data, setData] = useState<Book | Book[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE_URL}${endpoint}`, options);
        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }

        const result = await res.json();
        setData(result);
      } catch (err) {
        const fetchError =
          err instanceof Error ? err : new Error("Unknown Error");
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, options]);

  return { data, loading, error };
};
