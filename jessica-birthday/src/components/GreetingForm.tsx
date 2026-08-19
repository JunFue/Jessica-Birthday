"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Heart, User, MessageCircle, BookOpen, X, Check, Loader2, Lock } from "lucide-react";
import confetti from "canvas-confetti";
import Link from "next/link";
import { submitGreeting } from "@/app/actions/greetings";

export default function GreetingForm() {
  const [isPending, startTransition] = useTransition();
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);

  function handleSubmit(formData: FormData) {
    setError(null);
    startTransition(async () => {
      const result = await submitGreeting(formData);
      if (result.success) {
        setShowSuccess(true);

        // Heart particle explosion
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#f43f5e", "#fbbf24", "#fda4af", "#ec4899"],
          shapes: ["circle"],
          startVelocity: 25,
          gravity: 0.5,
        });

        // Reset form after delay
        setTimeout(() => setShowSuccess(false), 4000);

        // Reset form fields
        const form = document.getElementById("greeting-form-element") as HTMLFormElement;
        form?.reset();
        setCharCount(0);
      } else {
        setError(result.error || "Something went wrong.");
      }
    });
  }

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 py-8 pb-16">
      <div className="max-w-xl mx-auto w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-4"
        >
          <div className="flex items-center justify-center gap-2 mb-1">
            <MessageCircle className="text-rose-primary" size={20} />
            <span className="text-rose-primary/60 text-xs tracking-[0.2em] uppercase font-medium">
              Secret Messages
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-2">
            Leave a Birthday Note
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            Write a heartfelt message for Jessica. It will be kept secret
            until she unlocks her private vault. 💌
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form
            id="greeting-form-element"
            action={handleSubmit}
            className="glass-strong rounded-2xl p-5 sm:p-6 space-y-3"
          >
            {/* Name field */}
            <div className="space-y-1.5">
              <label
                htmlFor="sender_name"
                className="flex items-center gap-2 text-white/70 text-xs font-medium"
              >
                <User size={14} className="text-rose-primary" />
                Your Name
              </label>
              <input
                id="sender_name"
                name="sender_name"
                type="text"
                required
                maxLength={100}
                placeholder="Enter your name..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-rose-primary/40 focus:border-rose-primary/50 text-sm transition-all duration-300"
              />
            </div>

            {/* Message field */}
            <div className="space-y-1.5">
              <label
                htmlFor="message"
                className="flex items-center gap-2 text-white/70 text-xs font-medium"
              >
                <Heart size={14} className="text-rose-primary" />
                Secret Birthday Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={2000}
                rows={2}
                placeholder="Write your heartfelt birthday message for Jessica..."
                onChange={(e) => setCharCount(e.target.value.length)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-rose-primary/40 focus:border-rose-primary/50 text-sm transition-all duration-300 resize-none"
              />
              <div className="text-right text-white/20 text-[10px]">
                {charCount}/2000
              </div>
            </div>

            {/* Favorite memory (optional) */}
            <div className="space-y-1.5">
              <label
                htmlFor="favorite_memory"
                className="flex items-center gap-2 text-white/70 text-xs font-medium"
              >
                <BookOpen size={14} className="text-champagne" />
                Favorite Memory with Jessica{" "}
                <span className="text-white/30">(optional)</span>
              </label>
              <textarea
                id="favorite_memory"
                name="favorite_memory"
                maxLength={1000}
                rows={2}
                placeholder="Share a special memory you have with Jessica..."
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-champagne/30 focus:border-champagne/40 text-sm transition-all duration-300 resize-none"
              />
            </div>

            {/* Error message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs"
                >
                  <X size={14} />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isPending}
              className="btn-cta w-full py-3 rounded-xl text-white font-semibold text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Secret Note
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Success Toast */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="fixed bottom-8 right-8 z-50 glass-strong rounded-2xl p-5 max-w-sm shadow-2xl shadow-rose-primary/10"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Check size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">
                    Note Sent Successfully! 💌
                  </p>
                  <p className="text-white/50 text-sm">
                    Your secret message has been safely stored for Jessica.
                    She&apos;ll love it!
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer info at bottom of slide */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <Link
            href="/vault"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass text-white/30 hover:text-rose-primary hover:bg-rose-primary/5 transition-all duration-300 text-xs"
          >
            <Lock size={12} />
            Jessica&apos;s Private Vault
          </Link>
          <div className="flex items-center justify-center gap-2 text-white/15 text-xs">
            <span>Made with</span>
            <Heart size={10} className="text-rose-primary/50" fill="currentColor" />
            <span>for Jessica</span>
          </div>
        </div>
      </div>
    </section>
  );
}
