import React, { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadBasic } from "@tsparticles/basic";

const Background = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadBasic(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="absolute top-0 left-0 -z-10" 
      options={{
        background: {
          color: "#000000",
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
          },
          modes: {
            repulse: { distance: 100, duration: 0.4 },
          },
        },
        particles: {
          color: { value: "#00ffcc" },
          links: { enable: true, color: "#00ffcc" },
          move: { enable: true, speed: 2 },
          number: { value: 50 },
          size: { value: { min: 1, max: 5 } },
        },
      }}
    />
  );
};

export default Background;