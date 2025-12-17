import React, { lazy, Suspense } from "react";
import Hero from "../components/Hero";
import ImageSlider from "../components/ImageSlider";
import PremiumAbout from "../components/PremiumAbout";
import SecondSection from "../components/SecondSection";
import Ribbon from "../components/Ribbon";

// Lazy load components below the fold for better initial load performance
const AccommodationCards = lazy(() => import("../components/AccommodationCards"));
const RoomShowcase = lazy(() => import("../components/RoomShowcase"));
const BentoBlogs = lazy(() => import("../components/BentoBlogs"));
const LocationMap = lazy(() => import("../components/LocationMap"));

// Loading placeholder component
const SectionLoader = () => (
  <div className="w-full h-[400px] bg-[#f5f3ed] animate-pulse" />
);

const Home = () => {
  return (
    <div>
      <Hero />
      <Suspense fallback={<SectionLoader />}>
        <SecondSection />
      </Suspense>
      <ImageSlider />
      <PremiumAbout />
      
      <Suspense fallback={<SectionLoader />}>
        <RoomShowcase />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <Ribbon />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <BentoBlogs />
      </Suspense>
      <Suspense fallback={<SectionLoader />}>
        <LocationMap />
      </Suspense>
    </div>
  );
};

export default React.memo(Home);
