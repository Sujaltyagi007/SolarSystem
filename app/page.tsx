"use client";
import React from "react";
import { useState, Suspense, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { Loader } from "@react-three/drei";
import SolarSystem from "@/components/solar-system/SolarSystem";
import InfoPanel from "@/components/solar-system/InfoPanel";
import ControlsUI from "@/components/solar-system/ControlsUI";
import LoadingScreen from "@/components/solar-system/LoadingScreen";
import { PlanetData } from "@/data/planetsData";

type Props = {};

const page = (props: Props) => {
  const [isPaused, setIsPaused] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [hoveredPlanet, setHoveredPlanet] = useState<PlanetData | null>(null);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const handlePlanetHover = useCallback((planet: PlanetData | null) => {
    setHoveredPlanet(planet);
  }, []);
  const handlePlanetClick = useCallback((planet: PlanetData) => {
    setSelectedPlanet(planet);
    setShowInfoPanel(true);
  }, []);
  const handleResetView = useCallback(() => {
    window.location.reload();
  }, []);
  const displayPlanet = hoveredPlanet || selectedPlanet;
  return (
    <div className="w-full h-full bg-background overflow-hidden">
      <ControlsUI
        isPaused={isPaused}
        speedMultiplier={speedMultiplier}
        showInfoPanel={showInfoPanel}
        onTogglePause={() => setIsPaused(!isPaused)}
        onSpeedChange={setSpeedMultiplier}
        onResetView={handleResetView}
        onToggleInfoPanel={() => setShowInfoPanel(!showInfoPanel)}
      />

      <InfoPanel
        planet={displayPlanet}
        showSun={!displayPlanet}
        isOpen={showInfoPanel}
        onClose={() => setShowInfoPanel(false)}
      />

      <Canvas
        camera={{
          position: [30, 20, 40],
          fov: 60,
          near: 0.1,
          far: 500,
        }}
        dpr={[1, 2]} // Responsive pixel ratio
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        
      >
        {/* 
          Suspense boundary for async texture loading
          Shows LoadingScreen while textures download
        */}
        <Suspense fallback={null}>
          <SolarSystem
            isPaused={isPaused}
            speedMultiplier={speedMultiplier}
            onPlanetHover={handlePlanetHover}
            onPlanetClick={handlePlanetClick}
            selectedPlanet={selectedPlanet}
          />
        </Suspense>
      </Canvas>

      {/* drei's Loader component for progress bar */}
      <Loader
        containerStyles={{
          background: "hsl(240 20% 3%)",
        }}
        innerStyles={{
          background: "hsl(var(--primary))",
        }}
        barStyles={{
          background: "hsl(var(--primary))",
        }}
        dataStyles={{
          color: "hsl(var(--foreground))",
          fontFamily: "Space Grotesk, sans-serif",
        }}
        dataInterpolation={(p) => `Loading textures... ${p.toFixed(0)}%`}
      />

      {/* Attribution */}
      <div className="fixed bottom-4 left-4 z-10">
        <p className="text-xs text-muted-foreground/50">
          Textures:{" "}
          <a
            href="https://www.solarsystemscope.com/textures/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Solar System Scope
          </a>{" "}
          (CC BY 4.0)
        </p>
      </div>

      {/* Instructions hint */}
      <div className="fixed bottom-4 right-4 z-10 hidden md:block">
        <p className="text-xs text-muted-foreground/50">
          Drag to rotate • Scroll to zoom • Click planets for info
        </p>
      </div>
    </div>
  );
};

export default page;
