import "./globals.css";


export const metadata = {
  title: "Financial Calculators",
  description: "A suite of premium financial calculators.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: '20px', textAlign: 'center', borderBottom: '1px solid var(--border)', marginBottom: '40px', background: 'var(--glass-bg)', backdropFilter: 'blur(20px)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="/" style={{ fontSize: '21px', fontWeight: 600 }}>FinanceCalc</a>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="/" style={{ fontSize: '14px', color: 'var(--secondary)' }}>Home</a>
              <a href="#calculators" style={{ fontSize: '14px', color: 'var(--secondary)' }}>Calculators</a>
            </div>
          </div>
        </nav>
        <main className="container" style={{ paddingBottom: '60px' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
