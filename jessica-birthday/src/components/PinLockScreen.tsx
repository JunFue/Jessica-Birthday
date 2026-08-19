"use client";

import { useState, useRef, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, KeyRound, Loader2, ShieldAlert, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { verifyPin } from "@/app/actions/greetings";

interface PinLockScreenProps {
  onUnlocked: () => void;
}

export default function PinLockScreen({ onUnlocked }: PinLockScreenProps) {
  const [digits, setDigits] = useState<string[]>(["", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [shake, setShake] = useState(false);

  function handleDigitChange(index: number, value: string) {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);
    setError(null);

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all digits filled
    if (newDigits.every((d) => d) && index === 3) {
      const pin = newDigits.join("");
      startTransition(async () => {
        const result = await verifyPin(pin);
        if (result.success) {
          onUnlocked();
        } else {
          setError(result.error || "Incorrect PIN");
          setShake(true);
          setTimeout(() => setShake(false), 600);
          setDigits(["", "", "", ""]);
          inputRefs.current[0]?.focus();
        }
      });
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (pasted.length === 4) {
      const newDigits = pasted.split("");
      setDigits(newDigits);
      inputRefs.current[3]?.focus();

      startTransition(async () => {
        const result = await verifyPin(pasted);
        if (result.success) {
          onUnlocked();
        } else {
          setError(result.error || "Incorrect PIN");
          setShake(true);
          setTimeout(() => setShake(false), 600);
          setDigits(["", "", "", ""]);
          inputRefs.current[0]?.focus();
        }
      });
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors mb-8 text-sm"
        >
          <ArrowLeft size={16} />
          Back to Celebration
        </Link>

        <div className="glass-strong rounded-3xl p-10 text-center">
          {/* Lock icon */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-rose-primary/20 to-rose-dark/20 flex items-center justify-center"
          >
            <Lock size={36} className="text-rose-primary" />
          </motion.div>

          <h1 className="font-serif text-3xl font-bold text-white mb-2">
            Jessica&apos;s Vault
          </h1>
          <p className="text-white/40 text-sm mb-10">
            Enter your 4-digit PIN to unlock your private messages
          </p>

          {/* PIN inputs */}
          <motion.div
            animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={(el) => { inputRefs.current[i] = el; }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleDigitChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={i === 0 ? handlePaste : undefined}
                disabled={isPending}
                className="pin-digit"
                aria-label={`PIN digit ${i + 1}`}
              />
            ))}
          </motion.div>

          {/* Loading indicator */}
          {isPending && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center gap-2 text-white/50 mb-4"
            >
              <Loader2 size={18} className="animate-spin text-rose-primary" />
              <span className="text-sm">Verifying...</span>
            </motion.div>
          )}

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-2 text-red-400 text-sm mb-4"
              >
                <ShieldAlert size={16} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hint */}
          <div className="flex items-center justify-center gap-2 text-white/15 text-xs">
            <KeyRound size={12} />
            <span>Only Jessica knows the PIN</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
