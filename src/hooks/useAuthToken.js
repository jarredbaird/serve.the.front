import { useState, useCallback } from "react";

/** Keeps the sign-in token in state and in browser storage (CU-1k5vxj9f92a).
 *
 * "Remember me" picks where the token lives:
 * - remembered: localStorage, so it survives closing the browser
 * - not remembered: sessionStorage, so it's gone when the tab or browser closes
 *
 *   const [token, setToken] = useAuthToken("serve-token");
 *   setToken(newToken, { remember: true });
 *   setToken(null); // signs out: clears both stores
 */
function readStoredToken(key) {
  return localStorage.getItem(key) ?? sessionStorage.getItem(key);
}

function useAuthToken(key) {
  const [token, setTokenState] = useState(() => readStoredToken(key));

  const setToken = useCallback(
    (value, { remember = true } = {}) => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
      if (value) (remember ? localStorage : sessionStorage).setItem(key, value);
      setTokenState(value || null);
    },
    [key]
  );

  return [token, setToken];
}

export default useAuthToken;
