"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X } from "lucide-react";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/types";

export default function PhotoGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const selectedImageObj = GALLERY_IMAGES.find((img) => img.src === selectedImage);

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 py-20 pb-32">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 flex-shrink-0"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <Camera className="text-rose-primary" size={24} />
          <span className="text-rose-primary/60 text-sm tracking-[0.25em] uppercase font-medium">
            Captured Moments
          </span>
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-3">
          A Gallery of Joy
        </h2>
        <p className="text-white/40 text-lg max-w-lg mx-auto">
          Glimpses of celebration, love, and beautiful moments
        </p>
        <div className="section-divider max-w-xs mx-auto mt-6" />
      </motion.div>

      {/* Masonry grid */}
      <div className="w-full max-w-5xl mt-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[120px] sm:auto-rows-[180px] md:auto-rows-[220px]">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              layoutId={image.src}
              key={index}
              onClick={() => setSelectedImage(image.src)}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`gallery-card cursor-pointer group ${image.span} relative rounded-xl overflow-hidden`}
            >
              <Image
                src={image.src}
                alt={image.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              <div className="overlay absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white/90 font-medium text-sm tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {image.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && selectedImageObj && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-slate-deep/95 backdrop-blur-xl"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 sm:top-8 sm:right-8 z-50 p-3 glass rounded-full text-white/50 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            <motion.div
              layoutId={selectedImage}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-square sm:aspect-[4/3] lg:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-black/50"
            >
              <Image
                src={selectedImage}
                alt={selectedImageObj.caption}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
