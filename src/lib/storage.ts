import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';

export function readLocalStorage<T>(key: string, initial: T, parse?: (raw: unknown) => T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return initial;
    const parsed: unknown = JSON.parse(raw);
    return parse ? parse(parsed) : (parsed as T);
  } catch {
    return initial;
  }
}

/**
 * useState persisté dans localStorage (JSON).
 * `parse` permet de valider / compléter une valeur stockée par une ancienne version de l'app.
 */
export function useLocalStorage<T>(
  key: string,
  initial: T,
  parse?: (raw: unknown) => T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readLocalStorage(key, initial, parse));

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Stockage indisponible (navigation privée, quota…) : l'app continue de fonctionner en mémoire.
    }
  }, [key, value]);

  return [value, setValue];
}
