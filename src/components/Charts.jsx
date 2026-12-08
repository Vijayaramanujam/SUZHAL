import React, { useState } from 'react';

export function FundingMixDonut({ schemes, totalLakhs }) {
  const [hovered, setHovered] = useState(null);
  const size = 210;
  const stroke = 32;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePct = 0;
  const segments = schemes.map((s) => {
    const pct = s.sharePct || 0;
    const dash = (pct / 100) * circumference;
    const offset = -((cumulativePct / 100) * circumference);
    cumulativePct += pct;
    return { ...s, dash, offset };
  });

  const activeItem = hovered || schemes[0];

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap' }}>
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={stroke}
          />
          {segments.map((seg) => (
            <circle
              key={seg.id}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth={hovered?.id === seg.id ? stroke + 5 : stroke}
              strokeDasharray={`${seg.dash} ${circumference - seg.dash}`}
              strokeDashoffset={seg.offset}
              style={{ transition: 'all 0.25s ease', cursor: 'pointer' }}
              onMouseEnter={() => setHovered(seg)}
              onMouseLeave={() => setHovered(null)}
            />
          ))}
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            pointerEvents: 'none',
            padding: 20,
          }}
        >
          <span style={{ fontSize: 10.5, color: '#9bb8ae', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {hovered ? activeItem?.name : 'Converged Pool'}
          </span>
          <span style={{ fontSize: 22, fontWeight: 800, color: '#f1f7f5', marginTop: 2 }}>
            ₹{hovered ? activeItem?.amountLakhs?.toFixed(1) : totalLakhs.toFixed(1)}L
          </span>
          <span style={{ fontSize: 11, color: '#34d399', fontWeight: 600 }}>
            {hovered ? `${activeItem?.sharePct}% share` : '0 Double Funding'}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minWidth: 190 }}>
        {schemes.map((s) => (
          <div
            key={s.id}
            onMouseEnter={() => setHovered(s)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '6px 10px',
              borderRadius: 8,
              background: hovered?.id === s.id ? 'rgba(16,185,129,0.12)' : 'rgba(255,255,255,0.03)',
              border: hovered?.id === s.id ? `1px solid ${s.color}` : '1px solid transparent',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, fontWeight: 600 }}>{s.name}</span>
            </div>
            <div className="font-mono-code" style={{ fontSize: 12, color: '#cbd5e1' }}>
              {s.sharePct}% • ₹{s.amountLakhs.toFixed(1)}L
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SchemeScoreBars({ schemes }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
      {schemes.map((s, idx) => (
        <div key={s.id} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="font-mono-code" style={{ color: '#658379', fontSize: 11 }}>
                #{idx + 1}
              </span>
              <span style={{ fontWeight: 700, color: '#f1f7f5' }}>{s.name}</span>
              <span style={{ fontSize: 11, color: '#9bb8ae' }}>({s.tier})</span>
            </div>
            <span className="font-mono-code" style={{ fontWeight: 700, color: s.color }}>
              {s.computedScore ? s.computedScore.toFixed(1) : s.score.toFixed(1)}
            </span>
          </div>
          <div
            style={{
              height: 10,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.06)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.min(100, s.computedScore || s.score)}%`,
                height: '100%',
                borderRadius: 999,
                background: `linear-gradient(90deg, ${s.color}, #34d399)`,
                transition: 'width 0.35s ease',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
