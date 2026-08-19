"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, ChevronRight } from "lucide-react";
import Image from "next/image";

interface HeroSectionProps {
  onNavigate?: (slideIndex: number) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt="Celebration background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-deep/80 via-slate-deep/60 to-slate-deep/95" />
      </div>

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 left-10 text-rose-primary/20"
        animate={{ y: [-10, 10, -10], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart size={48} fill="currentColor" />
      </motion.div>

      <motion.div
        className="absolute top-32 right-16 text-champagne/20"
        animate={{ y: [10, -15, 10], rotate: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Sparkles size={40} />
      </motion.div>

      <motion.div
        className="absolute bottom-40 left-20 text-rose-light/15"
        animate={{ y: [-5, 15, -5], rotate: [0, 15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <Heart size={32} fill="currentColor" />
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-24 text-champagne-light/15"
        animate={{ y: [8, -12, 8], rotate: [0, -12, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <Sparkles size={36} />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Pre-title sparkle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <Sparkles className="text-champagne" size={20} />
          <span className="text-champagne/80 text-sm font-medium tracking-[0.3em] uppercase">
            August 20, 2026
          </span>
          <Sparkles className="text-champagne" size={20} />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="block bg-gradient-to-r from-rose-light via-rose-primary to-champagne bg-clip-text text-transparent animate-gradient-shift">
            Happy 23rd
          </span>
          <span className="block bg-gradient-to-r from-champagne via-rose-light to-rose-primary bg-clip-text text-transparent animate-gradient-shift mt-2">
            Birthday
          </span>
        </motion.h1>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-8"
        >
          <span className="font-serif text-3xl sm:text-4xl md:text-5xl text-white/90 font-medium">
            Jessica
          </span>
          <span className="font-serif text-3xl sm:text-4xl md:text-5xl text-champagne font-medium ml-3">
            Painagan
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="text-white/50 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
        >
          A celebration of your incredible journey, cherished memories,
          and the beautiful soul you are. ✨
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => onNavigate?.(2)}
            className="btn-cta px-8 py-4 rounded-full text-white font-semibold text-lg flex items-center gap-2 animate-pulse-glow"
          >
            <Heart size={20} fill="currentColor" />
            Leave a Secret Note
          </button>
          <button
            onClick={() => onNavigate?.(1)}
            className="px-8 py-4 rounded-full font-semibold text-lg text-white/70 hover:text-white glass hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
          >
            <Sparkles size={20} />
            View Gallery
          </button>
        </motion.div>

        {/* Swipe hint instead of scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/20 text-xs"
        >
          <span>Swipe or use arrows</span>
          <motion.div
            animate={{ x: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronRight size={14} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
