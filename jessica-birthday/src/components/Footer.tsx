"use client";

import { Heart, Lock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-16 px-4 mt-12">
      <div className="section-divider max-w-xl mx-auto mb-12" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center"
      >
        {/* Vault link for Jessica */}
        <div className="mb-10">
          <Link
            href="/vault"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-white/40 hover:text-rose-primary hover:bg-rose-primary/5 transition-all duration-300 text-sm"
          >
            <Lock size={14} />
            Jessica&apos;s Private Vault
          </Link>
        </div>

        {/* Quote */}
        <p className="font-serif text-2xl text-white/30 italic mb-6 max-w-lg mx-auto leading-relaxed">
          &ldquo;Here&apos;s to another year of making beautiful memories together.&rdquo;
        </p>

        {/* Made with love */}
        <div className="flex items-center justify-center gap-2 text-white/20 text-sm">
          <span>Made with</span>
          <Heart
            size={14}
            className="text-rose-primary animate-pulse"
            fill="currentColor"
          />
          <span>for Jessica</span>
        </div>

        <p className="text-white/10 text-xs mt-4">
          © 2026 — A Special Birthday Celebration
        </p>
      </motion.div>
    </footer>
  );
}
