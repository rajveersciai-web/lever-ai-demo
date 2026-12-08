import React, { useState } from 'react';
import { TrendingUp, Shield, DollarSign } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for Aerospace ACV & Margin Simulator
  const [newSpaceCustomers, setNewSpaceCustomers] = useState<number>(18);
  const [defensePrimes, setDefensePrimes] = useState<number>(4);
  const [avgAcvK, setAvgAcvK] = useState<number>(120); // $50k to $300k
  const [engHeadcount, setEngHeadcount] = useState<number>(8); // 1 to 25

  // Calculations for Aerospace Simulator
  const totalCustomers = newSpaceCustomers + defensePrimes;
  const projectedARR_M = (totalCustomers * avgAcvK) / 1000;
  const grossMarginPct = Math.min(92, Math.max(70, 94 - engHeadcount * 0.8));
  const estimatedValuation_M = projectedARR_M * 18.5;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> Lever Enterprise ARR, Competitive Matrix & ACV Simulator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Deterministic growth trajectories, market benchmarking against Legacy MBSE & Spreadsheets, and interactive aerospace ACV economics.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: Lever ARR Growth Trajectory ($0.4M in 2026 → $25.6M–$88M by 2031) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} color="#c084fc" /> Lever ARR Growth Trajectory ($0.4M → $88M)
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              68.4% CAGR
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Projected ARR scaling from $0.4M in 2026 to $25.6M baseline ($88M stretch) by 2031 across NewSpace satellite builders and defense primes.
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { year: '2026', arr: 0.4 },
              { year: '2027', arr: 2.1 },
              { year: '2028', arr: 7.8 },
              { year: '2029', arr: 18.4 },
              { year: '2030', arr: 42.0 },
              { year: '2031', arr: 88.0 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '140px' }}>
                  <div
                    title={`ARR: $${d.arr}M`}
                    style={{
                      width: '22px',
                      height: `${(d.arr / 95) * 100}%`,
                      background: 'linear-gradient(180deg, #c084fc, #7e22ce)',
                      borderRadius: '6px 6px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.year}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#c084fc' }}>
            <span>● Lever Projected ARR ($M)</span>
          </div>
        </div>

        {/* Chart 2: Lever vs. Legacy MBSE & Spreadsheets & Traditional CAD Workflows */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} color="#22d3ee" /> Competitive Funding & Deterministic Depth
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Market Matrix
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Comparing total capital raised and deterministic physics constraint kernel depth across aerospace engineering software peers.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
            {[
              { name: 'Boeing $161M', funding: 161.0, color: '#f43f5e' },
              { name: 'Istari Digital $81M', funding: 81.0, color: '#34d399' },
              { name: 'Flow Engineering $62.7M', funding: 62.7, color: '#22d3ee' },
              { name: 'Valispace/Altium $15.6M', funding: 15.6, color: '#c084fc' },
              { name: 'Violet Labs $14M', funding: 14.0, color: '#fbbf24' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700 }}>
                    ${item.funding}M raised
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min(100, (item.funding / 175) * 100)}%`, height: '100%', background: item.color, borderRadius: '5px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Interactive Aerospace ACV & Margin Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> Interactive Aerospace ACV & Margin Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Live Revenue Model
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Simulate annual contract value (ACV) and gross margins across NewSpace customers and defense primes.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>NewSpace Customers</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{newSpaceCustomers} customers</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={newSpaceCustomers}
                onChange={(e) => setNewSpaceCustomers(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Defense Primes</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>{defensePrimes} primes</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={defensePrimes}
                onChange={(e) => setDefensePrimes(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Average ACV ($k)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>${avgAcvK}k / yr</span>
              </div>
              <input
                type="range"
                min="50"
                max="300"
                step="10"
                value={avgAcvK}
                onChange={(e) => setAvgAcvK(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Engineering Headcount</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fbbf24' }}>{engHeadcount} FTEs</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                step="1"
                value={engHeadcount}
                onChange={(e) => setEngHeadcount(parseInt(e.target.value))}
                style={{ accentColor: '#fbbf24' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>PROJECTED ARR</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${projectedARR_M.toFixed(2)}M</div>
            </div>
            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>GROSS MARGIN</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{grossMarginPct.toFixed(1)}%</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>EST. VALUATION (18.5x)</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${estimatedValuation_M.toFixed(1)}M</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
