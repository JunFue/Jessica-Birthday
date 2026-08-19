"use client";

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

export default function ConfettiExplosion() {
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const duration = 4000;
    const end = Date.now() + duration;

    const colors = ["#f43f5e", "#fbbf24", "#fda4af", "#fde68a", "#ffffff"];

    // Initial big burst
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.35 },
      colors,
      startVelocity: 45,
      gravity: 0.8,
      ticks: 300,
    });

    // Continuous shower
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }

      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
        startVelocity: 30,
        gravity: 0.6,
      });

      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
        startVelocity: 30,
        gravity: 0.6,
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return null;
}
