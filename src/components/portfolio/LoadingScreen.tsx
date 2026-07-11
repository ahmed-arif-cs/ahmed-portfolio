"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div className={`loading-screen ${hidden ? "hidden" : ""}`}>
      <div className="flex flex-col items-center gap-6">
        <div className="loading-spinner" />
        <p className="text-gold-accent text-sm tracking-[0.3em] uppercase font-[family-name:var(--font-space-grotesk)]">
          Muhammad Ahmed
        </p>
      </div>
    </div>
  );
}