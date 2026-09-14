"use client";
// libs
import { useEffect, useState } from "react";
// hooks
import useDebounce from "./useDebounce";
import useQueryParam from "./useQueryParam";

const useSearchQueryParam = (key: string = "q", delay: number = 400) => {
  const [param, setParam] = useQueryParam<string>(key, "");
  const [query, setQuery] = useState<string>(param);
  const debouncedQuery = useDebounce(query, delay);

  useEffect(() => {
    const next = debouncedQuery.trim();
    if (next !== param.trim()) setParam(next);
  }, [debouncedQuery, param, setParam]);

  return { query, setQuery, debouncedQuery };
};

export default useSearchQueryParam;
