"use client";
import { useState, useEffect } from 'react';

export default function RDCalculator() {
  const [amount, setAmount] = useState(5000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(5);
  const [result, setResult] = useState(null);

  const calculateRD = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 100;
    const t = parseFloat(years);
    const months = t * 12;

    if (P === 0 || R === 0 || t === 0) return;

    // RD Calculation with Quarterly Compounding (Standard in India)
    // Formula is complex, so we simulate each deposit's maturity value
    let maturityAmount = 0;
    
    // Exact formula for RD with quarterly compounding is not a simple one-liner
    // We sum up the FV of each monthly installment
    // FV of installment i (invested for m months) = P * (1 + R/4)^(4 * m/12)
    
    for (let i = 0; i < months; i++) {
        // Remaining time in years for this installment
        const timeRemaining = (months - i) / 12;
        // Quarterly compounding
        const fv = P * Math.pow((1 + R/4), 4 * timeRemaining);
        maturityAmount += fv;
    }

    const totalInvested = P * months;
    const interestEarned = maturityAmount - totalInvested;

    setResult({
      maturityAmount: Math.round(maturityAmount),
      totalInvested: Math.round(totalInvested),
      interestEarned: Math.round(interestEarned)
    });
  };

  useEffect(() => {
    calculateRD();
  }, [amount, rate, years]);

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title">RD Calculator</h1>
        <p className="subtitle">Calculate maturity amount for Recurring Deposits.</p>

        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          {/* Inputs */}
          <div>
            <div className="input-group">
              <label className="label">
                Monthly Investment (₹)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The amount you deposit every month.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
              />
              <input 
                type="range" 
                min="500" 
                max="100000" 
                step="500" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>

            <div className="input-group">
              <label className="label">
                Interest Rate (p.a) %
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
                  <span className="tooltip-text">The duration of the RD.</span>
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
                max="10" 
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
              <span className="label">Interest Earned</span>
              <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary)' }}>₹ {result ? result.interestEarned.toLocaleString('en-IN') : 0}</div>
            </div>
            <div>
              <span className="label">Maturity Value</span>
              <div style={{ fontSize: '32px', fontWeight: 700 }}>₹ {result ? result.maturityAmount.toLocaleString('en-IN') : 0}</div>
            </div>
          </div>

        </div>

        <div className="card" style={{ marginTop: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>How it works</h3>
          <p style={{ color: 'var(--secondary)', lineHeight: 1.6 }}>
            The RD calculator sums up the compound interest for each monthly installment.
            <br/><br/>
            <strong>Method:</strong> Each monthly deposit is treated as a separate investment compounded quarterly for the remaining period.
          </p>
        </div>
      </div>
    </div>
  );
}
