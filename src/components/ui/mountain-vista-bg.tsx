import React, { useMemo } from 'react';

// Data Configuration
const layersData = [
  { className: 'layer-6', speed: '120s', size: '222px', zIndex: 1, image: '6' },
  { className: 'layer-5', speed: '95s',  size: '311px', zIndex: 1, image: '5' },
  { className: 'layer-4', speed: '75s',  size: '468px', zIndex: 1, image: '4' },
  { className: 'bike-1',  speed: '10s',  size: '75px',  zIndex: 2, image: 'bike', animation: 'parallax_bike', bottom: '100px', noRepeat: true },
  { className: 'bike-2',  speed: '15s',  size: '75px',  zIndex: 2, image: 'bike', animation: 'parallax_bike', bottom: '100px', noRepeat: true },
  { className: 'layer-3', speed: '55s',  size: '158px', zIndex: 3, image: '3' },
  { className: 'layer-2', speed: '30s',  size: '145px', zIndex: 4, image: '2' },
  { className: 'layer-1', speed: '20s',  size: '136px', zIndex: 5, image: '1' },
];

export const MountainVistaParallax = ({ children }: { children?: React.ReactNode }) => {
  // Generate dynamic CSS for each layer
  const dynamicStyles = useMemo(() => {
    return layersData
      .map(layer => {
        const url = `https://s3-us-west-2.amazonaws.com/s.cdpn.io/24650/${layer.image}.png`;
        return `
          .${layer.className} {
            background-image: url(${url});
            animation-duration: ${layer.speed};
            background-size: auto ${layer.size};
            z-index: ${layer.zIndex};
            ${layer.animation ? `animation-name: ${layer.animation};` : 'animation-name: parallax_fg;'}
            ${layer.bottom ? `bottom: ${layer.bottom};` : ''}
            ${layer.noRepeat ? 'background-repeat: no-repeat;' : ''}
          }
        `;
      })
      .join('\n');
  }, []);

  return (
    <section
      className="relative w-full h-[350px] md:h-[450px] overflow-hidden bg-background"
      aria-label="An animated parallax landscape of mountains and cyclists."
    >
      {/* Inject dynamic layer styles */}
      <style>{dynamicStyles}</style>

      {/* Top Fade - extended for seamless blend with content above */}
      <div 
        className="absolute top-0 inset-x-0 h-[50%] z-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, var(--background), transparent)' }}
      />

      {/* Render each parallax layer with cyberpunk/terminal styling */}
      <div 
        className="absolute inset-0 opacity-25 mix-blend-screen"
        style={{ filter: "brightness(0) invert(1) sepia(1) hue-rotate(130deg) saturate(500%) brightness(0.6)" }}
      >
        {layersData.map(layer => (
          <div
            key={layer.className}
            className={`absolute bottom-0 left-0 w-full h-full bg-repeat-x parallax-layer ${layer.className}`}
            style={{
              animationIterationCount: 'infinite',
              animationTimingFunction: 'linear'
            }}
          />
        ))}
      </div>

      {/* Cyberpunk Grid Overlay */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(100, 255, 218, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(100, 255, 218, 0.08) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* CRT Scanline Overlay */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-15 mix-blend-overlay"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0) 50%, rgba(0,0,0,1) 50%, rgba(0,0,0,1))',
          backgroundSize: '100% 4px'
        }}
      />

      {/* Footer Content overlaid with bottom fade */}
      <div 
        className="absolute inset-0 z-30 flex flex-col items-center justify-end pb-8"
        style={{ background: 'linear-gradient(to top, var(--background) 5%, rgba(6,13,26,0.7) 40%, transparent 100%)' }}
      >
        <div className="w-full max-w-6xl mx-auto flex flex-col items-center relative z-40">
          {children}
        </div>
      </div>
    </section>
  );
};

export default React.memo(MountainVistaParallax);
