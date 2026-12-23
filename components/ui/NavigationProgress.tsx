"use client";

import { useEffect, useState } from "react";

// Lightweight pub/sub store for active link navigations so any PendingLink
// can drive the top progress bar without wrapping the whole app in Context.
const activeNavigations = new Set<string>();
const listeners = new Set<(active: boolean) => void>();

export function setLinkPending(id: string, pending: boolean) {
  const prevSize = activeNavigations.size;
  if (pending) {
    activeNavigations.add(id);
  } else {
    activeNavigations.delete(id);
  }
  const nextActive = activeNavigations.size > 0;
  const prevActive = prevSize > 0;
  if (nextActive !== prevActive) {
    listeners.forEach((fn) => fn(nextActive));
  }
}

export function NavigationProgressBar() {
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onStatusChange = (isActive: boolean) => {
      setActive(isActive);
    };
    listeners.add(onStatusChange);
    return () => {
      listeners.delete(onStatusChange);
    };
  }, []);

  useEffect(() => {
    if (active) {
      setVisible(true);
      setProgress(18);
      const t1 = setTimeout(() => setProgress(55), 120);
      const t2 = setTimeout(() => setProgress(82), 450);
      const t3 = setTimeout(() => setProgress(92), 1100);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    } else if (visible) {
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 240);
      return () => clearTimeout(t);
    }
  }, [active, visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[100] h-[3px] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#ffeb20] via-[#ED3E00] to-[#ffeb20] shadow-[0_0_10px_rgba(255,235,32,0.7)] transition-all duration-300 ease-out"
        style={{
          width: `${progress}%`,
          opacity: progress === 100 ? 0 : 1,
        }}
      />
    </div>
  );
}
