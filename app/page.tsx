"use client";
import { useState, Suspense, lazy } from "react";
import PageLoader from "@/components/sections/PageLoader";
import HomeContent from "@/components/sections/HomeContent";

const ThreeScene = lazy(() => import("@/components/three/ThreeScene"));

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <PageLoader onComplete={() => setLoaded(true)} />

      {/* Three.js — always present, renders immediately */}
      <Suspense fallback={null}>
        <ThreeScene />
      </Suspense>

      {/* Content */}
      <HomeContent loaded={loaded} />
    </>
  );
}
