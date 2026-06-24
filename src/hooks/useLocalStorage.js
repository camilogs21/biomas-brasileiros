import { useState, useCallback } from 'react';

const PREFIX = 'biomas_';

// Hook seguro para localStorage
// Avisa se dados foram perdidos (perfil compartilhado de Chromebook)
export function useLocalStorage(key, initialValue) {
  const fullKey = PREFIX + key;

  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(fullKey);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(fullKey, JSON.stringify(valueToStore));
    } catch {
      // localStorage indisponível (Chromebook perfil compartilhado)
      setStoredValue(value instanceof Function ? value(storedValue) : value);
    }
  }, [fullKey, storedValue]);

  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(fullKey);
    } catch { /* silencioso */ }
    setStoredValue(initialValue);
  }, [fullKey, initialValue]);

  return [storedValue, setValue, removeValue];
}

// Verifica se localStorage está disponível
export function isStorageAvailable() {
  try {
    const test = '__biomas_test__';
    window.localStorage.setItem(test, '1');
    window.localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

