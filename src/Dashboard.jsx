import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

// ── data ──────────────────────────────────────────────────────────────────────

const PILLARS = [
  { name: 'Health',   score: 88 },
  { name: 'Finances', score: 79 },
  { name: 'Fitness',  score: 78 },
];

const DAY_SCORE = Math.round(
  PILLARS.reduce((sum, p) => sum + p.score, 0) / PILLARS.length
);

const RAW_SCORES = [
  72,74,73,76,78,75,77,79,76,74,73,75,77,76,78,
  77,79,76,75,77,78,76,77,75,76,78,77,76,74,75,
];

const CHART_DATA = RAW_SCORES.map((score, day) => ({ day, score }));

const X_TICK_LABELS = { 0: 'May 5', 7: 'May 12', 14: 'May 19', 21: 'May 26', 29: 'Jun 4' };

// ── icons ─────────────────────────────────────────────────────────────────────

function ChevronDown({ size = 16, color = '#888888', style }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke={color} strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"
      style={style}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ── divider ───────────────────────────────────────────────────────────────────

function Divider({ margin = '16px 20px' }) {
  return (
    <div style={{ height: '1px', backgroundColor: '#222222', margin }} />
  );
}

// ── component ─────────────────────────────────────────────────────────────────

export default function Dashboard() {
  const [trendOpen, setTrendOpen] = useState(true);

  return (
    <div
      style={{
        backgroundColor: '#000000',
        minHeight: '100vh',
        maxWidth: '390px',
        margin: '0 auto',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        overflowX: 'hidden',
      }}
    >

      {/* ── SECTION 1: HEADER ── */}
      <div style={{ position: 'relative', overflow: 'hidden', padding: '60px 20px 20px' }}>
        {/* Blob 1 — dark rust */}
        <div style={{
          position: 'absolute', top: '-40px', right: '-60px',
          width: '220px', height: '220px',
          backgroundColor: '#5C3A2E', borderRadius: '50%',
          filter: 'blur(60px)', opacity: 0.7,
          zIndex: 0, pointerEvents: 'none',
        }} />
        {/* Blob 2 — dark olive */}
        <div style={{
          position: 'absolute', top: '20px', right: '40px',
          width: '180px', height: '180px',
          backgroundColor: '#3A4A2A', borderRadius: '50%',
          filter: 'blur(50px)', opacity: 0.65,
          zIndex: 0, pointerEvents: 'none',
        }} />
        {/* Blob 3 — dark teal */}
        <div style={{
          position: 'absolute', top: '0px', right: '80px',
          width: '130px', height: '130px',
          backgroundColor: '#1E3A3A', borderRadius: '50%',
          filter: 'blur(40px)', opacity: 0.6,
          zIndex: 0, pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '14px', color: '#888888', fontWeight: 400, marginBottom: '4px' }}>
            Thursday, June 4
          </div>
          <div style={{ fontSize: '28px', color: '#FFFFFF', fontWeight: 700, letterSpacing: '-0.5px' }}>
            Hey, Brody!
          </div>
        </div>
      </div>

      {/* ── SECTION 2: DAY SCORE ── */}
      <div style={{ padding: '0 20px', marginBottom: '8px' }}>
        <div style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em', color: '#666666', marginBottom: '4px' }}>
          DAY SCORE
        </div>
        <div style={{ fontSize: '80px', fontWeight: 800, color: '#FFFFFF', lineHeight: 1, marginBottom: '8px' }}>
          {DAY_SCORE}
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', color: '#4CAF50', fontWeight: 500 }}>+6 this month</span>
          <span style={{ fontSize: '14px', color: '#666666' }}>• personal best 91</span>
        </div>
      </div>

      <Divider />

      {/* ── SECTION 3: PILLARS ── */}
      <div style={{ padding: '0 20px', marginBottom: '8px' }}>
        <div style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em', color: '#666666', marginBottom: '12px' }}>
          PILLARS
        </div>
        {PILLARS.map((p) => (
          <div
            key={p.name}
            style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}
          >
            <div style={{ minWidth: '70px', fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>
              {p.name}
            </div>
            <div style={{
              flex: 1, height: '3px',
              backgroundColor: '#222222', borderRadius: '2px', overflow: 'hidden',
            }}>
              <div style={{
                height: '100%', borderRadius: '2px',
                backgroundColor: '#FFFFFF', width: `${p.score}%`,
              }} />
            </div>
            <div style={{ minWidth: '28px', textAlign: 'right', fontSize: '15px', fontWeight: 600, color: '#FFFFFF' }}>
              {p.score}
            </div>
          </div>
        ))}
      </div>

      <Divider margin="8px 20px 16px" />

      {/* ── SECTION 4: 30-DAY TREND ── */}
      <div style={{ padding: '0 20px', marginBottom: '8px' }}>
        {/* header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <button
            onClick={() => setTrendOpen((v) => !v)}
            style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <ChevronDown
              size={16}
              color="#888888"
              style={{
                transform: trendOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.2s ease',
              }}
            />
            <span style={{ fontSize: '13px', fontWeight: 500, letterSpacing: '0.08em', color: '#FFFFFF', marginLeft: '6px' }}>
              30-DAY TREND
            </span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#666666' }}>AVG</span>
            <span style={{ fontSize: '22px', fontWeight: 700, color: '#FFFFFF', marginLeft: '4px' }}>76</span>
          </div>
        </div>

        {trendOpen && (
          <>
            <ResponsiveContainer width="100%" height={120}>
              <LineChart data={CHART_DATA} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                <XAxis
                  dataKey="day"
                  type="number"
                  domain={[0, 29]}
                  ticks={[0, 7, 14, 21, 29]}
                  tickFormatter={(v) => X_TICK_LABELS[v] ?? ''}
                  tick={{ fontSize: 10, fill: '#555555' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[50, 100]}
                  ticks={[50, 75, 100]}
                  tick={{ fontSize: 10, fill: '#555555' }}
                  tickLine={false}
                  axisLine={false}
                  width={25}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#FFFFFF"
                  strokeWidth={1.5}
                  dot={false}
                  strokeLinecap="round"
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>

            {/* collapse chip */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '12px' }}>
              <button
                onClick={() => setTrendOpen(false)}
                style={{
                  display: 'inline-flex', alignItems: 'center',
                  backgroundColor: '#1A1A1A',
                  border: '1px solid #333333',
                  borderRadius: '20px',
                  padding: '6px 14px',
                  cursor: 'pointer',
                }}
              >
                <ChevronDown size={12} color="#888888" />
                <span style={{ fontSize: '12px', color: '#AAAAAA', marginLeft: '6px' }}>DAY SCORE</span>
              </button>
            </div>
          </>
        )}
      </div>

      <Divider />

      {/* ── SECTION 5: PINNED METRICS ── */}
      <div style={{ padding: '0 20px', marginBottom: '8px' }}>
        <div style={{
          fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em',
          color: '#666666', textAlign: 'center', marginBottom: '14px',
        }}>
          PINNED METRICS
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>

          {/* Net Worth */}
          <div style={{ backgroundColor: '#141414', borderRadius: '14px', padding: '14px 16px', minHeight: '100px' }}>
            <div style={{ fontSize: '11px', color: '#666666', letterSpacing: '0.08em', marginBottom: '6px' }}>
              NET WORTH
            </div>
            <div style={{ fontSize: '26px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
              $74.4k
            </div>
            <div style={{ fontSize: '12px', color: '#4CAF50' }}>+$842 this month</div>
          </div>

          {/* Avg Sleep */}
          <div style={{ backgroundColor: '#141414', borderRadius: '14px', padding: '14px 16px', minHeight: '100px' }}>
            <div style={{ fontSize: '11px', color: '#666666', letterSpacing: '0.08em', marginBottom: '6px' }}>
              AVG SLEEP
            </div>
            <div style={{ fontSize: '26px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
              7h 12m
            </div>
            <div style={{ fontSize: '12px', color: '#E57373' }}>-34 minutes this mo.</div>
          </div>

          {/* Log Streak */}
          <div style={{ backgroundColor: '#141414', borderRadius: '14px', padding: '14px 16px', minHeight: '100px' }}>
            <div style={{ fontSize: '11px', color: '#666666', letterSpacing: '0.08em', marginBottom: '6px' }}>
              LOG STREAK
            </div>
            <div style={{ fontSize: '26px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
              17 days
            </div>
            <div style={{ fontSize: '12px', color: '#FFFFFF' }}>On fire.</div>
          </div>

          {/* Add metric */}
          <div style={{
            backgroundColor: '#141414', borderRadius: '14px', minHeight: '100px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: '28px', color: '#333333', lineHeight: 1 }}>+</span>
          </div>

        </div>
      </div>

      <Divider />

      {/* ── SECTION 6: HABITS ── */}
      <div style={{ padding: '0 20px 40px' }}>
        <div style={{
          fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em',
          color: '#666666', textAlign: 'center', marginBottom: '12px',
        }}>
          HABITS
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          backgroundColor: '#141414', borderRadius: '30px',
          padding: '14px 20px', width: '100%', boxSizing: 'border-box',
        }}>
          <span style={{ fontSize: '14px', fontWeight: 500, color: '#FFFFFF' }}>Morning Run</span>
          <span style={{ fontSize: '14px', color: '#888888' }}>5/7 this week</span>
        </div>
      </div>

    </div>
  );
}
