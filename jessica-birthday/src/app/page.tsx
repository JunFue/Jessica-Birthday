"use client";

import { useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import HorizontalCarousel, {
  type CarouselHandle,
} from "@/components/HorizontalCarousel";
import HeroSection from "@/components/HeroSection";
import PhotoGallery from "@/components/PhotoGallery";
import GreetingForm from "@/components/GreetingForm";

const ConfettiExplosion = dynamic(
  () => import("@/components/ConfettiExplosion"),
  { ssr: false }
);
const FloatingParticles = dynamic(
  () => import("@/components/FloatingParticles"),
  { ssr: false }
);

export default function HomePage() {
  const carouselRef = useRef<CarouselHandle>(null);

  const handleNavigate = useCallback((slideIndex: number) => {
    carouselRef.current?.goToSlide(slideIndex);
  }, []);

  const slides = [
    {
      id: "hero",
      label: "Welcome",
      content: <HeroSection onNavigate={handleNavigate} />,
    },
    {
      id: "gallery",
      label: "Gallery",
      content: <PhotoGallery />,
    },
    {
      id: "greeting",
      label: "Leave a Note",
      content: <GreetingForm />,
    },
  ];

  return (
    <main className="relative overflow-hidden">
      <ConfettiExplosion />
      <FloatingParticles />
      <HorizontalCarousel ref={carouselRef} slides={slides} />
    </main>
  );
}
