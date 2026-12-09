import { useEffect, useState, useMemo } from 'react';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticleBackground = () => {
  const [init, setInit] = useState(false);
  const [count, setCount] = useState(60);

  useEffect(() => {
    const computeParticles = () => {
      const area = window.innerWidth * window.innerHeight;
      const num = Math.min(75, Math.max(28, Math.floor(area / 22000)));
      setCount(num);
    };
    computeParticles();
    window.addEventListener("resize", computeParticles);

    initParticlesEngine(async (engine) => {
      try {
        await loadSlim(engine);
        setInit(true);
      } catch (error) {
        console.error("Particles initialization failed:", error);
      }
    });

    return () => window.removeEventListener("resize", computeParticles);
  }, []);

  const options = useMemo(() => ({
    fullScreen: {
      enable: false,
      zIndex: 0
    },
    particles: {
      number: {
        value: count,
        density: {
          enable: true,
          area: 900
        },
      },
      color: {
        value: ["#c06bff", "#8c00ff", "#ff4db8", "#ffd700"]
      },
      shape: {
        type: "circle"
      },
      opacity: {
        value: { min: 0.18, max: 0.5 },
        animation: {
          enable: true,
          speed: 0.6,
          minimumValue: 0.12,
          sync: false
        }
      },
      size: {
        value: { min: 1.4, max: 3.8 },
        animation: {
          enable: true,
          speed: 1.2,
          minimumValue: 1,
          sync: false
        }
      },
      links: {
        enable: true,
        distance: 120,
        color: "#9d4edd",
        opacity: 0.22,
        width: 1
      },
      move: {
        enable: true,
        speed: 0.55,
        direction: "none",
        random: true,
        straight: false,
        outModes: {
          default: "out"
        }
      }
    },
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab"
        },
        resize: true
      },
      modes: {
        grab: {
          distance: 140,
          links: {
            opacity: 0.45
          }
        }
      }
    },
    detectRetina: true,
  }), [count]);

  if (!init) return <div />;

  return (
    <Particles
      id="tsparticles"
      options={options}
    />
  );
};

export default ParticleBackground;
