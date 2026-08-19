"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  MailOpen,
  Heart,
  BookOpen,
  Clock,
  Search,
  ArrowLeft,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { fetchVaultGreetings } from "@/app/actions/greetings";
import type { Greeting } from "@/lib/types";
import { AVATAR_COLORS, type AvatarColor } from "@/lib/types";

export default function MessageFeed() {
  const [greetings, setGreetings] = useState<Greeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  const loadGreetings = useCallback(async () => {
    try {
      const data = await fetchVaultGreetings();
      setGreetings(data);
    } catch (err) {
      setError("Failed to load messages. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGreetings();
  }, [loadGreetings]);

  const filteredGreetings = greetings.filter(
    (g) =>
      g.sender_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getGradient(color: string): string {
    return AVATAR_COLORS[color as AvatarColor] || AVATAR_COLORS.rose;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Heart size={40} className="text-rose-primary" />
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button
            onClick={() => { setError(null); setLoading(true); loadGreetings(); }}
            className="px-6 py-2 rounded-xl glass text-white/70 hover:text-white transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors mb-6 text-sm"
          >
            <ArrowLeft size={16} />
            Back to Celebration
          </Link>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="text-champagne" size={22} />
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                  Your Messages
                </h1>
              </div>
              <p className="text-white/40 text-sm">
                {greetings.length} heartfelt {greetings.length === 1 ? "note" : "notes"} from your loved ones
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
              />
              <input
                type="text"
                placeholder="Search messages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-rose-primary/30 text-sm transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Empty state */}
        {filteredGreetings.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Mail size={48} className="text-white/10 mx-auto mb-4" />
            <p className="text-white/30 text-lg">
              {searchQuery
                ? "No messages match your search."
                : "No messages yet. They'll appear here when friends send their notes!"}
            </p>
          </motion.div>
        )}

        {/* Message grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredGreetings.map((greeting, index) => {
              const isOpen = openId === greeting.id;

              return (
                <motion.div
                  key={greeting.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`envelope-card glass rounded-2xl overflow-hidden ${
                    isOpen ? "sm:col-span-2" : ""
                  }`}
                  onClick={() => setOpenId(isOpen ? null : greeting.id)}
                >
                  {/* Sealed state */}
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getGradient(
                          greeting.avatar_color
                        )} flex items-center justify-center flex-shrink-0 text-white font-bold text-lg`}
                      >
                        {greeting.sender_name.charAt(0).toUpperCase()}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-white truncate">
                            {greeting.sender_name}
                          </h3>
                          {isOpen ? (
                            <MailOpen size={18} className="text-rose-primary flex-shrink-0" />
                          ) : (
                            <Mail
                              size={18}
                              className="text-white/20 flex-shrink-0 animate-envelope-glow rounded"
                            />
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 text-white/25 text-xs">
                          <Clock size={12} />
                          <span>{formatDate(greeting.created_at)}</span>
                        </div>

                        {/* Preview or full message */}
                        <AnimatePresence mode="wait">
                          {isOpen ? (
                            <motion.div
                              key="open"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.4 }}
                              className="mt-4 space-y-4"
                            >
                              {/* Message */}
                              <div className="bg-white/3 rounded-xl p-4 border border-white/5">
                                <div className="flex items-center gap-2 text-rose-primary/60 text-xs font-medium mb-2">
                                  <Heart size={12} fill="currentColor" />
                                  Birthday Message
                                </div>
                                <p className="text-white/80 text-sm leading-relaxed whitespace-pre-wrap">
                                  {greeting.message}
                                </p>
                              </div>

                              {/* Memory */}
                              {greeting.favorite_memory && (
                                <div className="bg-white/3 rounded-xl p-4 border border-white/5">
                                  <div className="flex items-center gap-2 text-champagne/60 text-xs font-medium mb-2">
                                    <BookOpen size={12} />
                                    Favorite Memory
                                  </div>
                                  <p className="text-white/70 text-sm leading-relaxed italic whitespace-pre-wrap">
                                    &ldquo;{greeting.favorite_memory}&rdquo;
                                  </p>
                                </div>
                              )}

                              <p className="text-white/15 text-xs text-center pt-2">
                                Tap to close
                              </p>
                            </motion.div>
                          ) : (
                            <motion.p
                              key="closed"
                              className="text-white/35 text-sm mt-2 line-clamp-2"
                            >
                              {greeting.message}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Bottom accent line */}
                  <div
                    className={`h-0.5 transition-all duration-500 ${
                      isOpen
                        ? "bg-gradient-to-r from-rose-primary via-champagne to-rose-primary"
                        : "bg-gradient-to-r from-transparent via-white/5 to-transparent"
                    }`}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
