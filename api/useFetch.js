import { useEffect, useState } from "react";
import { api } from "./client";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    setData(null);
    api.get(url).then((r) => setData(r.data.data)).catch(() => setData([]));
  }, [url]);
  return data;
}
