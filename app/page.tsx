"use client";

import { BookingSection } from "@/components/BookingSection";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { ProcessStrip } from "@/components/ProcessStrip";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { StatsBar } from "@/components/StatsBar";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <Hero />
      <StatsBar />
      <ProcessStrip />
      <ServicesSection />
      <div className="gold-line" />
      <GallerySection />
      <div className="gold-line" />
      <ReviewsSection />
      <BookingSection />
      <SiteFooter />
    </>
  );
}
