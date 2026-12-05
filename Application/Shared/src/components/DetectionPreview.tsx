import React from 'react';
import { DetectionResponse, formatWasteClass, WasteClass } from '../contracts';

const CLASS_COLORS: Record<WasteClass, string> = {
  plastic_bottle: '#38bdf8',
  plastic_wrapper_bag: '#f59e0b',
  paper_cardboard: '#a78bfa',
  glass_bottle_container: '#34d399',
  metal_can: '#f87171',
};

export function DetectionPreview({
  analysis,
  imageSrc,
  caption = 'E002 YOLO11s Supporting Evidence',
}: {
  analysis?: DetectionResponse;
  imageSrc?: string;
  caption?: string;
}) {
  if (!analysis) {
    return null;
  }

  return (
    <div className="safai-card-muted" aria-label={caption}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 10,
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <strong style={{ fontSize: '0.88rem' }}>{caption}</strong>
        <span className="safai-mono safai-muted">
          {analysis.num_detections} objects • {analysis.inference_time_ms.toFixed(1)} ms
        </span>
      </div>

      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: 10,
          overflow: 'hidden',
          background:
            'linear-gradient(145deg, rgba(16, 36, 26, 0.95), rgba(8, 18, 13, 0.98))',
          border: '1px solid var(--border-subtle)',
          marginBottom: 10,
        }}
      >
        {imageSrc ? (
          <img
            src={imageSrc}
            alt="Waste scene preview"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <svg
            viewBox="0 0 640 360"
            style={{ width: '100%', height: '100%', display: 'block' }}
            role="img"
            aria-label="Schematic AI detection frame"
          >
            <defs>
              <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="rgba(52, 211, 153, 0.08)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="640" height="360" fill="url(#grid)" />
            <text
              x="16"
              y="26"
              fill="rgba(148, 184, 163, 0.65)"
              fontSize="12"
              fontFamily="JetBrains Mono, monospace"
            >
              YOLO11s • 768px • conf=0.25 • iou=0.60
            </text>
          </svg>
        )}

        {analysis.detections.map((det, idx) => {
          const color = CLASS_COLORS[det.class_name] ?? '#10b981';
          const leftPct = `${det.box.xmin * 100}%`;
          const topPct = `${det.box.ymin * 100}%`;
          const widthPct = `${(det.box.xmax - det.box.xmin) * 100}%`;
          const heightPct = `${(det.box.ymax - det.box.ymin) * 100}%`;
          return (
            <div
              key={`${det.class_name}-${idx}`}
              style={{
                position: 'absolute',
                left: leftPct,
                top: topPct,
                width: widthPct,
                height: heightPct,
                border: `2px solid ${color}`,
                background: `${color}20`,
                borderRadius: 4,
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: -20,
                  left: -2,
                  background: color,
                  color: '#04120a',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '1px 6px',
                  borderRadius: 4,
                  whiteSpace: 'nowrap',
                }}
              >
                {formatWasteClass(det.class_name)} {Math.round(det.confidence * 100)}%
              </span>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {analysis.detections.map((det, idx) => (
          <span key={`pill-${det.class_name}-${idx}`} className="safai-badge safai-badge--neutral">
            {formatWasteClass(det.class_name)} • {(det.confidence * 100).toFixed(0)}%
          </span>
        ))}
      </div>
    </div>
  );
}

