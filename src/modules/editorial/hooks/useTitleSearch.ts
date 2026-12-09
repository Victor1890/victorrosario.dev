import { useEffect, useRef, useState } from "react";
import { debounce } from "../libs/debounce";

/* Filters by title as the reader types. Ctrl + / focuses the search box. */
export default function useTitleSearch<T extends { title: string }>(
  items: T[],
) {
  const [results, setResults] = useState([...items]);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null!);

  const search = debounce((value: string) => {
    setQuery(value);
    setResults(
      items.filter((item) =>
        item.title.toLowerCase().includes(value.trim().toLowerCase()),
      ),
    );
  }, 300);

  useEffect(() => {
    const focusSearch = (e: KeyboardEvent) => {
      if (e.code === "Slash" && e.ctrlKey) inputRef.current?.focus();
    };
    document.addEventListener("keydown", focusSearch);
    return () => document.removeEventListener("keydown", focusSearch);
  }, []);

  return { results, query, search, inputRef };
}
