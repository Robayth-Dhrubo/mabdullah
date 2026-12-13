import { useEffect, useState } from "react";

// Until React has attached its submit handler, a browser can submit a native
// form. Controls stay disabled during hydration, even on a slow connection.
export function useFormReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
