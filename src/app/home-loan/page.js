"use client";
import { useState, useEffect } from 'react';

export default function HomeLoanCalculator() {
  const [amount, setAmount] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20); // Years
  const [result, setResult] = useState(null);

  const calculateEMI = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseFloat(tenure) * 12;

    if (P === 0 || R === 0 || N === 0) return;

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalAmount = emi * N;
    const totalInterest = totalAmount - P;

    setResult({
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalAmount: Math.round(totalAmount)
    });
  };

  useEffect(() => {
    calculateEMI();
  }, [amount, rate, tenure]);

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title">Home Loan EMI Calculator</h1>
        <p className="subtitle">Estimate your monthly EMI and total interest payable.</p>

        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          {/* Inputs */}
          <div>
            <div className="input-group">
              <label className="label">
                Loan Amount (₹)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The total amount of loan you wish to take.</span>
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
                min="100000" 
                max="100000000" 
                step="100000" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>

            <div className="input-group">
              <label className="label">
                Interest Rate (p.a) %
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The annual interest rate charged by the bank.</span>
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
                max="20" 
                step="0.1" 
                value={rate} 
                onChange={(e) => setRate(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>

            <div className="input-group">
              <label className="label">
                Loan Tenure (Years)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The duration for which you want to take the loan.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={tenure} 
                onChange={(e) => setTenure(e.target.value)} 
              />
              <input 
                type="range" 
                min="1" 
                max="30" 
                step="1" 
                value={tenure} 
                onChange={(e) => setTenure(e.target.value)}
                style={{ width: '100%', marginTop: '10px' }}
              />
            </div>
          </div>

          {/* Results */}
          <div style={{ background: 'var(--background)', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">Monthly EMI</span>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>₹ {result ? result.emi.toLocaleString('en-IN') : 0}</div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">Principal Amount</span>
              <div style={{ fontSize: '20px', fontWeight: 600 }}>₹ {parseInt(amount).toLocaleString('en-IN')}</div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">Total Interest</span>
              <div style={{ fontSize: '20px', fontWeight: 600 }}>₹ {result ? result.totalInterest.toLocaleString('en-IN') : 0}</div>
            </div>
            <div>
              <span className="label">Total Amount Payable</span>
              <div style={{ fontSize: '20px', fontWeight: 600 }}>₹ {result ? result.totalAmount.toLocaleString('en-IN') : 0}</div>
            </div>
          </div>

        </div>

        <div className="card" style={{ marginTop: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>How it works</h3>
          <p style={{ color: 'var(--secondary)', lineHeight: 1.6 }}>
            The Home Loan EMI calculator uses the standard EMI formula.
            <br/><br/>
            <strong>Formula:</strong> E = [P x R x (1+R)^N] / [(1+R)^N-1]
            <br/>
            Where:
            <br/>
            E = EMI<br/>
            P = Principal Loan Amount<br/>
            R = Monthly Interest Rate (Annual Rate / 12 / 100)<br/>
            N = Loan Tenure in Months
          </p>
        </div>
      </div>
    </div>
  );
}
