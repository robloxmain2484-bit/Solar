import React, { useRef, useEffect, useState, useCallback } from 'react';
import { planets, PlanetData } from './data/planets';

// ─── Star field background ────────────────────────────────────────────────────
function drawStarField(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#000011';
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 450; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const size = Math.random() * 1.5;
    const opacity = Math.random() * 0.8 + 0.2;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${opacity})`;
    ctx.fill();
  }
  const colors = ['#aaccff', '#ffddaa', '#ffaaaa', '#aaffcc'];
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.beginPath();
    ctx.arc(x, y, Math.random() * 1.2, 0, Math.PI * 2);
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.fill();
  }
}

// ─── Sun ──────────────────────────────────────────────────────────────────────
function drawSun(ctx: CanvasRenderingContext2D, cx: number, cy: number, zoom: number, time: number) {
  const r = 30 * zoom;

  // Outer glow
  const g1 = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 3);
  g1.addColorStop(0, 'rgba(255,200,50,0.3)');
  g1.addColorStop(0.5, 'rgba(255,150,0,0.1)');
  g1.addColorStop(1, 'rgba(255,100,0,0)');
  ctx.beginPath();
  ctx.arc(cx, cy, r * 3, 0, Math.PI * 2);
  ctx.fillStyle = g1;
  ctx.fill();

  // Corona
  const g2 = ctx.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.8);
  g2.addColorStop(0, 'rgba(255,220,100,0.6)');
  g2.addColorStop(0.5, 'rgba(255,180,50,0.2)');
  g2.addColorStop(1, 'rgba(255,150,0,0)');
  ctx.beginPath();
  ctx.arc(cx, cy, r * 1.8, 0, Math.PI * 2);
  ctx.fillStyle = g2;
  ctx.fill();

  // Body
  const g3 = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, 0, cx, cy, r);
  g3.addColorStop(0, '#fff8e0');
  g3.addColorStop(0.3, '#ffdd44');
  g3.addColorStop(0.7, '#ffaa00');
  g3.addColorStop(1, '#ff6600');
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = g3;
  ctx.fill();

  // Surface detail
  ctx.save();
  ctx.globalAlpha = 0.15;
  for (let i = 0; i < 5; i++) {
    const angle = (time * 0.001 + i * 1.2) % (Math.PI * 2);
    const dist = r * 0.4;
    const sx = cx + Math.cos(angle) * dist;
    const sy = cy + Math.sin(angle) * dist;
    const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 0.3);
    sg.addColorStop(0, 'rgba(255,100,0,0.5)');
    sg.addColorStop(1, 'rgba(255,200,0,0)');
    ctx.beginPath();
    ctx.arc(sx, sy, r * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = sg;
    ctx.fill();
  }
  ctx.restore();
}

// ─── Planet rendering ─────────────────────────────────────────────────────────
function drawPlanet(
  ctx: CanvasRenderingContext2D,
  planet: PlanetData,
  cx: number,
  cy: number,
  zoom: number,
  time: number,
  isHovered: boolean,
  isSelected: boolean,
  showLabels: boolean
) {
  const angle = (time * planet.speed * 0.002) % (Math.PI * 2);
  const orbitR = planet.orbitRadius * zoom;
  const x = cx + Math.cos(angle) * orbitR;
  const y = cy + Math.sin(angle) * orbitR;
  const r = planet.radius * zoom;

  planet.currentX = x;
  planet.currentY = y;
  planet.currentRadius = r;

  // Glow
  const glow = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 2.5);
  glow.addColorStop(0, planet.color + '40');
  glow.addColorStop(1, planet.color + '00');
  ctx.beginPath();
  ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  // Body
  const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
  grad.addColorStop(0, planet.gradient[0]);
  grad.addColorStop(1, planet.gradient[1]);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Saturn rings
  if (planet.name === 'Saturn') {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, r * 2.2, r * 0.5, -0.3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(210,190,140,0.6)';
    ctx.lineWidth = r * 0.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.7, r * 0.38, -0.3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(190,170,120,0.4)';
    ctx.lineWidth = r * 0.15;
    ctx.stroke();
    ctx.restore();
  }

  // Earth's moon
  if (planet.name === 'Earth') {
    const moonAngle = (time * 0.02) % (Math.PI * 2);
    const moonDist = r * 2.5;
    const mx = x + Math.cos(moonAngle) * moonDist;
    const my = y + Math.sin(moonAngle) * moonDist;
    ctx.beginPath();
    ctx.arc(mx, my, r * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = '#ccc';
    ctx.fill();
  }

  // Hover ring
  if (isHovered) {
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Selection ring
  if (isSelected) {
    ctx.beginPath();
    ctx.arc(x, y, r + 6, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(77,166,255,0.7)';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Label
  if (showLabels) {
    ctx.font = `${Math.max(11 * zoom, 9)}px 'Segoe UI', sans-serif`;
    ctx.fillStyle = 'rgba(200,220,255,0.7)';
    ctx.textAlign = 'center';
    ctx.fillText(planet.name, x, y - r - 10);
  }
}

// ─── Info Panel ───────────────────────────────────────────────────────────────
interface InfoPanelProps {
  planet: PlanetData | null;
  visible: boolean;
  onClose: () => void;
}

function InfoPanel({ planet, visible, onClose }: InfoPanelProps) {
  if (!planet) return null;

  return (
    <div
      className={`fixed top-20 right-6 w-80 rounded-2xl glass-panel-strong p-7 z-20
        ${visible ? 'info-slide-in' : 'info-slide-out pointer-events-none'}`}
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 w-7 h-7 rounded-full border border-white/10 bg-white/5 text-gray-400 flex items-center justify-center text-sm hover:bg-red-500/20 hover:border-red-400/30 hover:text-red-400 transition-all"
      >
        ✕
      </button>

      {/* Planet icon */}
      <div
        className="w-14 h-14 rounded-full mb-4 shadow-lg"
        style={{ background: `radial-gradient(circle at 35% 35%, ${planet.gradient[0]}, ${planet.gradient[1]})` }}
      />

      {/* Name & type */}
      <div className="text-2xl font-bold mb-1" style={{ color: planet.color }}>{planet.name}</div>
      <div className="text-xs text-gray-400 uppercase tracking-widest mb-5">{planet.type}</div>

      {/* Info grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
          <div className="text-[0.6rem] text-gray-500 uppercase tracking-wider mb-1">Diameter</div>
          <div className="text-sm font-semibold text-blue-100">{planet.diameter.toLocaleString()}</div>
          <div className="text-[0.65rem] text-gray-500 mt-0.5">kilometers</div>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
          <div className="text-[0.6rem] text-gray-500 uppercase tracking-wider mb-1">Distance</div>
          <div className="text-sm font-semibold text-blue-100">{planet.distanceFromSun.toLocaleString()}</div>
          <div className="text-[0.65rem] text-gray-500 mt-0.5">million km</div>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
          <div className="text-[0.6rem] text-gray-500 uppercase tracking-wider mb-1">Orbital Period</div>
          <div className="text-sm font-semibold text-blue-100">{planet.orbitalPeriod.toLocaleString()}</div>
          <div className="text-[0.65rem] text-gray-500 mt-0.5">Earth days</div>
        </div>
        <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3">
          <div className="text-[0.6rem] text-gray-500 uppercase tracking-wider mb-1">Moons</div>
          <div className="text-sm font-semibold text-blue-100">{planet.moons}</div>
          <div className="text-[0.65rem] text-gray-500 mt-0.5">known</div>
        </div>
      </div>

      {/* Fun fact */}
      <div className="mt-5 p-3 rounded-xl bg-blue-500/5 border border-blue-500/10 text-xs text-blue-200/80 leading-relaxed">
        💡 {planet.fact}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsCanvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1.0);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{ name: string; x: number; y: number } | null>(null);
  const [panelVisible, setPanelVisible] = useState(false);

  // Refs for values used in animation loop (avoid stale closures)
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speed);
  const showOrbitsRef = useRef(showOrbits);
  const showLabelsRef = useRef(showLabels);
  const zoomRef = useRef(zoom);
  const hoveredIdxRef = useRef(hoveredIdx);
  const selectedIdxRef = useRef(selectedIdx);

  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { speedRef.current = speed; }, [speed]);
  useEffect(() => { showOrbitsRef.current = showOrbits; }, [showOrbits]);
  useEffect(() => { showLabelsRef.current = showLabels; }, [showLabels]);
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);
  useEffect(() => { hoveredIdxRef.current = hoveredIdx; }, [hoveredIdx]);
  useEffect(() => { selectedIdxRef.current = selectedIdx; }, [selectedIdx]);

  // Draw stars once
  const drawStars = useCallback(() => {
    const sc = starsCanvasRef.current;
    if (!sc) return;
    const sctx = sc.getContext('2d');
    if (!sctx) return;
    drawStarField(sctx, sc.width, sc.height);
  }, []);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvasRef.current) {
        canvasRef.current.width = w;
        canvasRef.current.height = h;
      }
      if (starsCanvasRef.current) {
        starsCanvasRef.current.width = w;
        starsCanvasRef.current.height = h;
      }
      drawStars();
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawStars]);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const z = zoomRef.current;

      ctx.clearRect(0, 0, w, h);

      // Orbits
      if (showOrbitsRef.current) {
        planets.forEach(p => {
          const r = p.orbitRadius * z;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(100,150,255,0.08)';
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      }

      // Sun
      drawSun(ctx, cx, cy, z, timeRef.current);

      // Planets
      planets.forEach((p, i) => {
        drawPlanet(
          ctx, p, cx, cy, z, timeRef.current,
          hoveredIdxRef.current === i,
          selectedIdxRef.current === i,
          showLabelsRef.current
        );
      });

      // Advance time
      if (isPlayingRef.current) {
        timeRef.current += speedRef.current;
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  // Mouse move — hover detection
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    let found = false;

    for (let i = planets.length - 1; i >= 0; i--) {
      const p = planets[i];
      if (p.currentX === undefined || p.currentY === undefined) continue;
      const dx = mx - p.currentX;
      const dy = my - p.currentY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const hitR = Math.max((p.currentRadius ?? 0) + 8, 15);
      if (dist < hitR) {
        setHoveredIdx(i);
        setTooltip({ name: p.name, x: e.clientX + 15, y: e.clientY - 10 });
        canvasRef.current!.style.cursor = 'pointer';
        found = true;
        break;
      }
    }

    if (!found) {
      setHoveredIdx(null);
      setTooltip(null);
      if (canvasRef.current) canvasRef.current.style.cursor = 'default';
    }
  }, []);

  // Click — select planet
  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    for (let i = planets.length - 1; i >= 0; i--) {
      const p = planets[i];
      if (p.currentX === undefined || p.currentY === undefined) continue;
      const dx = mx - p.currentX;
      const dy = my - p.currentY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const hitR = Math.max((p.currentRadius ?? 0) + 8, 15);
      if (dist < hitR) {
        setSelectedIdx(i);
        setPanelVisible(true);
        return;
      }
    }
  }, []);

  // Zoom
  const handleWheel = useCallback((e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.95 : 1.05;
    setZoom(prev => Math.max(0.3, Math.min(3, prev * delta)));
  }, []);

  // Controls
  const handleReset = () => {
    timeRef.current = 0;
    setSelectedIdx(null);
    setPanelVisible(false);
  };

  const handleClosePanel = () => {
    setPanelVisible(false);
    setTimeout(() => setSelectedIdx(null), 300);
  };

  const selectedPlanet = selectedIdx !== null ? planets[selectedIdx] : null;

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Stars background */}
      <canvas ref={starsCanvasRef} className="absolute inset-0 z-0" />

      {/* Main canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-[1]"
        onMouseMove={handleMouseMove}
        onClick={handleClick}
        onWheel={handleWheel}
      />

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 px-6 py-4 z-10"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,17,0.9) 0%, transparent 100%)' }}>
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold"
            style={{ background: 'linear-gradient(135deg, #FFD700, #FFA500)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            ☀️ Solar System Explorer
          </h1>
          <span className="text-xs text-gray-500 ml-2">Click any planet to learn more</span>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-30 px-3 py-1.5 rounded-lg glass-panel text-xs text-blue-100 pointer-events-none whitespace-nowrap"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          {tooltip.name}
        </div>
      )}

      {/* Info Panel */}
      <InfoPanel planet={selectedPlanet} visible={panelVisible} onClose={handleClosePanel} />

      {/* Bottom instructions */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-5 text-xs text-gray-600 text-center">
        Click on a planet to view details • Scroll to zoom
      </div>

      {/* Controls bar */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-4 glass-panel rounded-full px-7 py-3">
        {/* Reset */}
        <button className="btn-control" onClick={handleReset} title="Reset">↺</button>

        {/* Play / Pause */}
        <button
          className={`btn-control ${isPlaying ? 'active' : ''}`}
          onClick={() => setIsPlaying(p => !p)}
          title={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>

        {/* Speed */}
        <div className="flex items-center gap-2.5">
          <span className="text-[0.7rem] text-gray-400 uppercase tracking-wide">Speed</span>
          <input
            type="range"
            className="speed-slider"
            min="0.1"
            max="5"
            step="0.1"
            value={speed}
            onChange={e => setSpeed(parseFloat(e.target.value))}
          />
          <span className="text-sm text-blue-400 font-semibold w-9 text-center">{speed.toFixed(1)}x</span>
        </div>

        {/* Toggle orbits */}
        <button
          className={`btn-control ${showOrbits ? 'active' : ''}`}
          onClick={() => setShowOrbits(o => !o)}
          title="Toggle Orbits"
        >◎</button>

        {/* Toggle labels */}
        <button
          className={`btn-control ${showLabels ? 'active' : ''}`}
          onClick={() => setShowLabels(l => !l)}
          title="Toggle Labels"
        >Aa</button>
      </div>
    </div>
  );
}
