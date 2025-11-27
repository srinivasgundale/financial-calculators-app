"use client";
import { useState, useEffect } from 'react';

export default function PPFCalculator() {
  const [amount, setAmount] = useState(10000); // Yearly or Monthly
  const [frequency, setFrequency] = useState('yearly'); // yearly or monthly
  const [rate, setRate] = useState(7.1); // Current PPF rate
  const [years, setYears] = useState(15);
  const [result, setResult] = useState(null);

  const calculatePPF = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate);
    const t = parseFloat(years);

    if (P === 0 || R === 0 || t === 0) return;

    let balance = 0;
    let totalInvested = 0;

    for (let i = 0; i < t; i++) {
        let interestForYear = 0;
        
        if (frequency === 'monthly') {
            // Monthly deposits
            // Interest is calculated on the lowest balance between 5th and end of month
            // Assuming deposit on 1st, so full amount is eligible
            
            for (let m = 0; m < 12; m++) {
                balance += P;
                totalInvested += P;
                // Interest for this month
                interestForYear += (balance * R) / 1200;
            }
        } else {
            // Yearly deposit
            // Assuming deposit on 1st April
            balance += P;
            totalInvested += P;
            interestForYear = (balance * R) / 100;
        }
        
        // Interest is credited at end of financial year
        balance += interestForYear;
    }

    const maturityAmount = balance;
    const interestEarned = maturityAmount - totalInvested;

    setResult({
      maturityAmount: Math.round(maturityAmount),
      totalInvested: Math.round(totalInvested),
      interestEarned: Math.round(interestEarned)
    });
  };

  useEffect(() => {
    calculatePPF();
  }, [amount, frequency, rate, years]);

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title">PPF Calculator</h1>
        <p className="subtitle">Calculate returns for Public Provident Fund.</p>

        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          {/* Inputs */}
          <div>
            <div className="input-group">
              <label className="label">
                Investment Frequency
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  className="btn" 
                  style={{ 
                    background: frequency === 'monthly' ? 'var(--primary)' : 'var(--background)',
                    color: frequency === 'monthly' ? 'white' : 'var(--foreground)',
                    border: '1px solid var(--border)',
                    width: '100%'
                  }}
                  onClick={() => setFrequency('monthly')}
                >
                  Monthly
                </button>
                <button 
                  className="btn" 
                  style={{ 
                    background: frequency === 'yearly' ? 'var(--primary)' : 'var(--background)',
                    color: frequency === 'yearly' ? 'white' : 'var(--foreground)',
                    border: '1px solid var(--border)',
                    width: '100%'
                  }}
                  onClick={() => setFrequency('yearly')}
                >
                  Yearly
                </button>
              </div>
            </div>

            <div className="input-group">
              <label className="label">
                {frequency === 'monthly' ? 'Monthly' : 'Yearly'} Investment (₹)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The amount you deposit. Max 1.5L per year.</span>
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
                max={frequency === 'monthly' ? 12500 : 150000} 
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
                  <span className="tooltip-text">Current PPF rate is around 7.1%.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={rate} 
                onChange={(e) => setRate(e.target.value)} 
              />
            </div>

            <div className="input-group">
              <label className="label">
                Time Period (Years)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">Minimum 15 years.</span>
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
                min="15" 
                max="50" 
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
            PPF interest is compounded annually.
            <br/><br/>
            <strong>Note:</strong> Interest is calculated on the lowest balance between the close of the 5th day and the end of the month.
          </p>
        </div>
      </div>
    </div>
  );
}
