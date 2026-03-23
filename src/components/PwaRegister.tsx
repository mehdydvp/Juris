"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if (typeof navigator === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    // Register SW once. No UI here; offline behavior is handled inside sw.js.
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  return null;
}

