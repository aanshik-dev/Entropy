import React, { useState, useEffect } from "react";

export default function AnimatedText({ texts, intervalTime = 4000, animDuration = 400 }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState("in");

  useEffect(() => {
    if (!texts || texts.length <= 1) return;

    let fadeOutTimer;
    let switchTimer;

    const cycle = () => {
      setPhase("in");
      fadeOutTimer = setTimeout(() => {
        setPhase("out");
      }, Math.max(800, intervalTime - animDuration));

      switchTimer = setTimeout(() => {
        setIndex((prev) => (prev + 1) % texts.length);
      }, intervalTime);
    };

    cycle();

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(switchTimer);
    };
  }, [index, texts, intervalTime, animDuration]);

  const style = {
    opacity: phase === "in" ? 1 : 0,
    transform: phase === "in" ? "translateY(0)" : "translateY(-10px)",
    transition: `opacity ${animDuration}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${animDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
    willChange: "opacity, transform",
  };

  return <div style={style}>{texts[index]}</div>;
}
