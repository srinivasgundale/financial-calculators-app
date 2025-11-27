"use client";
import { useState, useEffect } from 'react';

export default function GSTCalculator() {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(18);
  const [type, setType] = useState('exclusive'); // exclusive or inclusive
  const [result, setResult] = useState(null);

  const calculateGST = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate);

    if (isNaN(P) || isNaN(R)) return;

    let gstAmount = 0;
    let totalAmount = 0;
    let netAmount = 0;

    if (type === 'exclusive') {
      gstAmount = (P * R) / 100;
      totalAmount = P + gstAmount;
      netAmount = P;
    } else {
      gstAmount = P - (P * (100 / (100 + R)));
      netAmount = P - gstAmount;
      totalAmount = P;
    }

    setResult({
      netAmount: netAmount.toFixed(2),
      gstAmount: gstAmount.toFixed(2),
      totalAmount: totalAmount.toFixed(2)
    });
  };

  useEffect(() => {
    calculateGST();
  }, [amount, rate, type]);

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="title">GST Calculator</h1>
        <p className="subtitle">Calculate Goods and Services Tax.</p>

        <div className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          
          {/* Inputs */}
          <div>
            <div className="input-group">
              <label className="label">
                Amount (₹)
                <span className="tooltip">ⓘ
                  <span className="tooltip-text">The base amount or total amount depending on the tax type.</span>
                </span>
              </label>
              <input 
                type="number" 
                className="input" 
                value={amount} 
                onChange={(e) => setAmount(e.target.value)} 
              />
            </div>

            <div className="input-group">
              <label className="label">GST Rate (%)</label>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {[5, 12, 18, 28].map((r) => (
                  <button 
                    key={r}
                    className="btn" 
                    style={{ 
                      background: rate === r ? 'var(--primary)' : 'var(--background)',
                      color: rate === r ? 'white' : 'var(--foreground)',
                      border: '1px solid var(--border)',
                      padding: '8px 16px',
                      fontSize: '14px'
                    }}
                    onClick={() => setRate(r)}
                  >
                    {r}%
                  </button>
                ))}
                <input 
                  type="number" 
                  className="input" 
                  style={{ width: '80px', padding: '8px' }}
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
              </div>
            </div>

            <div className="input-group">
              <label className="label">Tax Type</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  className="btn" 
                  style={{ 
                    background: type === 'exclusive' ? 'var(--primary)' : 'var(--background)',
                    color: type === 'exclusive' ? 'white' : 'var(--foreground)',
                    border: '1px solid var(--border)',
                    width: '100%'
                  }}
                  onClick={() => setType('exclusive')}
                >
                  GST Exclusive
                </button>
                <button 
                  className="btn" 
                  style={{ 
                    background: type === 'inclusive' ? 'var(--primary)' : 'var(--background)',
                    color: type === 'inclusive' ? 'white' : 'var(--foreground)',
                    border: '1px solid var(--border)',
                    width: '100%'
                  }}
                  onClick={() => setType('inclusive')}
                >
                  GST Inclusive
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div style={{ background: 'var(--background)', padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">Net Amount</span>
              <div style={{ fontSize: '24px', fontWeight: 600 }}>₹ {result ? parseFloat(result.netAmount).toLocaleString('en-IN') : 0}</div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <span className="label">GST Amount</span>
              <div style={{ fontSize: '24px', fontWeight: 600, color: 'var(--primary)' }}>₹ {result ? parseFloat(result.gstAmount).toLocaleString('en-IN') : 0}</div>
            </div>
            <div>
              <span className="label">Total Amount</span>
              <div style={{ fontSize: '32px', fontWeight: 700 }}>₹ {result ? parseFloat(result.totalAmount).toLocaleString('en-IN') : 0}</div>
            </div>
          </div>

        </div>

        <div className="card" style={{ marginTop: '40px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>How it works</h3>
          <p style={{ color: 'var(--secondary)', lineHeight: 1.6 }}>
            <strong>GST Exclusive:</strong> GST is calculated on top of the net amount.
            <br/>
            Formula: GST Amount = (Original Cost * GST Rate) / 100
            <br/><br/>
            <strong>GST Inclusive:</strong> GST is included in the total amount.
            <br/>
            Formula: GST Amount = Original Cost - [Original Cost * {'{'}100 / (100 + GST Rate){'}'}]
          </p>
        </div>
      </div>
    </div>
  );
}
