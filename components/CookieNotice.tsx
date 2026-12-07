"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

// The acknowledgement is kept in localStorage, so the notice shows once per browser
// and never travels to the server with each request.
const storageKey = "airavut-cookie-notice";
const listeners = new Set<() => void>();

function readAcknowledged() {
  try {
    return window.localStorage.getItem(storageKey) !== null;
  } catch {
    return false; // Storage blocked: show the notice; OK still hides it for this page view.
  }
}

let dismissed = false;
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = () => dismissed || readAcknowledged();
// Server render and hydration assume "acknowledged", so the notice never flashes for
// returning visitors; first-time visitors see it right after hydration.
const getServerSnapshot = () => true;

function acknowledge() {
  try {
    window.localStorage.setItem(storageKey, new Date().toISOString());
  } catch {
    // Storage blocked: fall back to hiding the notice for this page view.
  }
  dismissed = true;
  listeners.forEach((listener) => listener());
}

export function CookieNotice() {
  const acknowledged = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (acknowledged) return null;

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <p>
        Airavut uses online forms, cookies and third-party technologies to enhance your browsing experience. Please read our{" "}
        <Link href="/cookie-policy">Cookie Policy</Link> and <Link href="/privacy-policy">Privacy Policy</Link> to learn more.
      </p>
      <button type="button" className="btn" onClick={acknowledge}>OK</button>
    </div>
  );
}
