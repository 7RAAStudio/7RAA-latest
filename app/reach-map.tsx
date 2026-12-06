'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { SiteContent } from './content';

const points = [
  { id: 'colombo', label: 'colombo', point: [72.18, 52.8] },
  { id: 'americas', label: 'americas', point: [23.33, 32.2] },
  { id: 'europe', label: 'europe', point: [53.89, 23.3] },
  { id: 'asia-pacific', label: 'asiaPacific', point: [88.06, 72.6] },
] as const;

export function ReachMap({ ui, details, projectLabel }: { ui: SiteContent['ui']; details: string[]; projectLabel: string }) {
  const [selected, setSelected] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const atHome = selected === 0;
  const active = points[selected];

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;

    const surface = element;
    const drawing = context;

    function drawRoutes() {
      const { width, height } = surface.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      drawing.setTransform(ratio, 0, 0, ratio, 0, 0);

      const [homeX, homeY] = [points[0].point[0] * width / 100, points[0].point[1] * height / 100];
      drawing.lineCap = 'round';

      points.slice(1).forEach(({ point }, index) => {
        const x = point[0] * width / 100;
        const y = point[1] * height / 100;
        const isActive = selected === 0 || selected === index + 1;
        drawing.beginPath();
        drawing.moveTo(homeX, homeY);
        drawing.quadraticCurveTo((homeX + x) / 2, Math.min(homeY, y) - (index === 0 ? .26 : .15) * height, x, y);
        drawing.strokeStyle = isActive ? '#294336b8' : '#29433639';
        drawing.lineWidth = isActive ? 4 : 2;
        drawing.stroke();
        drawing.strokeStyle = isActive ? '#ffe067' : '#fff0ac80';
        drawing.lineWidth = isActive ? 2 : 1;
        drawing.stroke();
      });
    }

    drawRoutes();
    const observer = new ResizeObserver(drawRoutes);
    observer.observe(surface);
    return () => observer.disconnect();
  }, [selected]);

  return (
    <>
      <div className="reach-map" role="group" aria-label={ui.chooseRegion}>
        <Image className="reach-land" src="/assets/reach-land.webp" alt="" fill unoptimized sizes="(max-width: 760px) 100vw, 980px" />
        <canvas className="reach-routes" ref={canvas} aria-hidden="true" />
        {points.map((location, index) => (
          <button
            key={location.id}
            type="button"
            className="reach-pin"
            data-location={location.id}
            style={{ left: location.point[0] + '%', top: location.point[1] + '%' }}
            aria-label={ui[location.label]}
            aria-pressed={selected === index}
            aria-controls="reach-detail"
            onClick={() => setSelected(index)}
          >
            <span className="reach-pin-dot" aria-hidden="true" />
            <span className="reach-pin-label" aria-hidden="true">{ui[location.label]}</span>
          </button>
        ))}
      </div>
      <div className="reach-detail" id="reach-detail" aria-live="polite" aria-atomic="true">
        <p className="kicker">{ui[active.label]}</p>
        <h3>{atHome ? ui.homeTitle : ui.timezoneTitle}</h3>
        <p>{details[selected]}</p>
        <a className="line-link" href="#contact">{projectLabel} <span aria-hidden="true">↗</span></a>
      </div>
    </>
  );
}
