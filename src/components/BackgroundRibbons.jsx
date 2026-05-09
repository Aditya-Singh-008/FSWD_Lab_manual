import React from 'react';

/**
 * BackgroundRibbons Component
 * 
 * Renders a set of parallel waving ribbons in the background.
 * Colors are derived from the subject theme tokens.
 */
const Ribbon = ({ color, top, delay, speed }) => (
  <div 
    className="background-ribbon"
    style={{
      top: `${top}%`,
      backgroundColor: color,
      animationDelay: `${delay}s`,
      animationDuration: `${speed}s`,
      opacity: 0.15 // Keep it subtle so it doesn't distract
    }}
  />
);

export default function BackgroundRibbons() {
  const ribbons = [
    { color: 'var(--theme-html)', top: 15, delay: 0, speed: 12 },
    { color: 'var(--theme-css)', top: 35, delay: -2, speed: 15 },
    { color: 'var(--theme-js)', top: 55, delay: -4, speed: 10 },
    { color: 'var(--theme-php)', top: 75, delay: -1, speed: 18 },
    { color: 'var(--theme-react)', top: 90, delay: -3, speed: 14 },
    // Adding a few more for density
    { color: 'var(--theme-html)', top: 25, delay: -5, speed: 16 },
    { color: 'var(--theme-js)', top: 65, delay: -7, speed: 13 },
  ];

  return (
    <div className="ribbons-overlay">
      {ribbons.map((r, i) => (
        <Ribbon key={i} {...r} />
      ))}
    </div>
  );
}
