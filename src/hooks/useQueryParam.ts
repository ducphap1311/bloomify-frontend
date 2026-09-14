"use client";
// libs
import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const useQueryParam = <T extends string>(
  key: string,
  defaultValue: T,
  allowed?: readonly T[]
) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const raw = searchParams.get(key) as T | null;
  const value = raw && (!allowed || allowed.includes(raw)) ? raw : defaultValue;

  const setValue = useCallback(
    (next: T) => {
      const params = new URLSearchParams(searchParams.toString());

      if (!next || next === defaultValue) params.delete(key);
      else params.set(key, next);

      const queryString = params.toString();

      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false
      });
    },
    [defaultValue, key, pathname, router, searchParams]
  );

  return [value, setValue] as const;
};

export default useQueryParam;
