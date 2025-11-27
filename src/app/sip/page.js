"use client";
import { useState, useEffect } from 'react';

export default function SIPCalculator() {
  const [investment, setInvestment] = useState(5000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);
  const [result, setResult] = useState(null);

  const calculateSIP = () => {
    const P = parseFloat(investment);
    const i = parseFloat(rate) / 12 / 100;
    const n = parseFloat(years) * 12;

    if (P === 0 || i === 0 || n === 0) return;

    const maturityAmount = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const totalInvested = P * n;
    const wealthGained = maturityAmount - totalInvested;

    setResult({
      maturityAmount: Math.round(maturityAmount),
      totalInvested: Math.round(totalInvested),
      wealthGained: Math.round(wealthGained)
    });
  };

  useEffect(() => {
    calculateSIP();
  }, [investment, rate, years]);

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title">SIP Calculator</h1>
        <p className="subtitle">Plan your wealth creation with Systematic Investment Plans.</p>

        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          {/* Inputs */}
          <div>
            <div className="input-group">
              <label className="label">
                Monthly Investment (₹)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The amount you want to invest every month.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={investment} 
                onChange={(e) => setInvestment(e.target.value)} 
              />
              <input 
                type="range" 
                min="500" 
                max="100000" 
                step="500" 
                value={investment} 
                onChange={(e) => setInvestment(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>

            <div className="input-group">
              <label className="label">
                Expected Return Rate (p.a) %
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The annual return you expect from your investment.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={rate} 
                onChange={(e) => setRate(e.target.value)} 
              />
              <input 
                type="range" 
                min="1" 
                max="30" 
                step="0.1" 
                value={rate} 
                onChange={(e) => setRate(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>

            <div className="input-group">
              <label className="label">
                Time Period (Years)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The duration for which you want to keep investing.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={years} 
                onChange={(e) => setYears(e.target.value)} 
              />
              <input 
                type="range" 
                min="1" 
                max="40" 
                step="1" 
                value={years} 
                onChange={(e) => setYears(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>
          </div>

          {/* Results */}
          <div style={{ background: 'var(--background)', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">Invested Amount</span>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>₹ {result ? result.totalInvested.toLocaleString('en-IN') : 0}</div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">Est. Returns</span>
              <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary)' }}>₹ {result ? result.wealthGained.toLocaleString('en-IN') : 0}</div>
            </div>
            <div>
              <span className="label">Total Value</span>
              <div style={{ fontSize: '32px', fontWeight: 700 }}>₹ {result ? result.maturityAmount.toLocaleString('en-IN') : 0}</div>
            </div>
          </div>

        </div>

        <div className="card" style={{ marginTop: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>How it works</h3>
          <p style={{ color: 'var(--secondary)', lineHeight: 1.6 }}>
            The SIP calculator uses the future value of annuity formula.
            <br/><br/>
            <strong>Formula:</strong> M = P × ({'{'}[1 + i]^n - 1{'}'} / i) × (1 + i)
            <br/>
            Where:
            <br/>
            M = Maturity Amount<br/>
            P = Monthly Investment Amount<br/>
            i = Periodic Interest Rate (Annual Rate / 12 / 100)<br/>
            n = Number of months
          </p>
        </div>
      </div>
    </div>
  );
}
