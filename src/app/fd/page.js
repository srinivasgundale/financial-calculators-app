"use client";
import { useState, useEffect } from 'react';

export default function FDCalculator() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(5);
  const [result, setResult] = useState(null);

  const calculateFD = () => {
    const P = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const n = 4; // Quarterly compounding

    const amount = P * Math.pow((1 + r / n), (n * t));
    const interest = amount - P;

    setResult({
      maturityValue: Math.round(amount),
      interestEarned: Math.round(interest)
    });
  };

  useEffect(() => {
    calculateFD();
  }, [principal, rate, years]);

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title">Fixed Deposit Calculator</h1>
        <p className="subtitle">Calculate returns on your fixed deposits.</p>

        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          {/* Inputs */}
          <div>
            <div className="input-group">
              <label className="label">
                Total Investment (₹)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The total amount of money you want to invest in the Fixed Deposit.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={principal} 
                onChange={(e) => setPrincipal(e.target.value)} 
              />
              <input 
                type="range" 
                min="5000" 
                max="10000000" 
                step="5000" 
                value={principal} 
                onChange={(e) => setPrincipal(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>

            <div className="input-group">
              <label className="label">
                Rate of Interest (p.a) %
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The annual interest rate offered by the bank.</span>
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
                max="15" 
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
                  <span className="tooltip-text">The duration for which you want to keep your money invested.</span>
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
                max="25" 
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
              <div style={{ fontSize: '24px', fontWeight: 600 }}>₹ {parseInt(principal).toLocaleString('en-IN')}</div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">Est. Returns</span>
              <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary)' }}>₹ {result ? result.interestEarned.toLocaleString('en-IN') : 0}</div>
            </div>
            <div>
              <span className="label">Total Value</span>
              <div style={{ fontSize: '32px', fontWeight: 700 }}>₹ {result ? result.maturityValue.toLocaleString('en-IN') : 0}</div>
            </div>
          </div>

        </div>

        <div className="card" style={{ marginTop: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>How it works</h3>
          <p style={{ color: 'var(--secondary)', lineHeight: 1.6 }}>
            The Fixed Deposit calculator uses the compound interest formula to calculate the maturity amount.
            <br/><br/>
            <strong>Formula:</strong> A = P * (1 + r/n)^(n*t)
            <br/>
            Where:
            <br/>
            A = Maturity Amount<br/>
            P = Principal Amount<br/>
            r = Rate of Interest (decimal)<br/>
            n = Compounding Frequency (4 for Quarterly)<br/>
            t = Time in Years
          </p>
        </div>
      </div>
    </div>
  );
}
