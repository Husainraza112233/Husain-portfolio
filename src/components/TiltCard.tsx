import React, { useState, useRef, MouseEvent } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number; // max rotation degrees, default 15
  glowColor?: string; // background glow accent color
  id?: string;
}

export default function TiltCard({
  children,
  className = '',
  maxTilt = 12,
  glowColor = 'rgba(59, 130, 246, 0.15)',
  id
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glaze, setGlaze] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to the card container
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate percentage coordinates (-0.5 to 0.5)
    const xPct = x / width - 0.5;
    const yPct = y / height - 0.5;

    // Calculate rotation: mouse X moves Y-axis, mouse Y moves X-axis
    const rotX = -yPct * maxTilt;
    const rotY = xPct * maxTilt;

    // Glare position percentage (0 to 100)
    const glareX = (x / width) * 100;
    const glareY = (y / height) * 100;

    setRotate({ x: rotX, y: rotY });
    setGlaze({ x: glareX, y: glareY, opacity: 0.6 });
  };

  const handleMouseLeave = () => {
    // Reset back to zero with nice transition
    setRotate({ x: 0, y: 0 });
    setGlaze((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: rotate.x === 0 && rotate.y === 0 ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
      }}
      className={`glass-panel rounded-2xl relative overflow-hidden glass-panel-hover p-6 md:p-8 ease-out-expo ${className}`}
    >
      {/* Glare/Reflection Layer */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glaze.x}% ${glaze.y}%, ${glowColor} 0%, transparent 60%)`,
          opacity: glaze.opacity,
        }}
      />
      
      {/* Subtle border shine effect */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          border: '1px solid transparent',
          backgroundImage: `radial-gradient(circle at ${glaze.x}% ${glaze.y}%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)`,
          WebkitMaskImage: 'linear-gradient(#fff, #fff)',
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskClip: 'border-box',
          maskImage: 'linear-gradient(#fff, #fff)',
          maskRepeat: 'no-repeat',
          maskClip: 'border-box',
          opacity: glaze.opacity,
        }}
      />

      {/* Content wrapper with depth */}
      <div style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}>
        {children}
      </div>
    </div>
  );
}
