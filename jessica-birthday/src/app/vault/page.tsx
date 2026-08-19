"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import PinLockScreen from "@/components/PinLockScreen";
import MessageFeed from "@/components/MessageFeed";
import { checkVaultAccess } from "@/app/actions/greetings";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

const FloatingParticles = dynamic(
  () => import("@/components/FloatingParticles"),
  { ssr: false }
);

export default function VaultPage() {
  const [isUnlocked, setIsUnlocked] = useState<boolean | null>(null);

  useEffect(() => {
    async function check() {
      try {
        const unlocked = await checkVaultAccess();
        setIsUnlocked(unlocked);
      } catch {
        setIsUnlocked(false);
      }
    }
    check();
  }, []);

  // Loading state
  if (isUnlocked === null) {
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

  return (
    <main className="relative">
      <FloatingParticles />
      {isUnlocked ? (
        <MessageFeed />
      ) : (
        <PinLockScreen onUnlocked={() => setIsUnlocked(true)} />
      )}
    </main>
  );
}
