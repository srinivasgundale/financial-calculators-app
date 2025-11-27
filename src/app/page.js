import Link from 'next/link';

export default function Home() {
  const calculators = [
    {
      title: "Fixed Deposit (FD)",
      description: "Calculate returns on your fixed deposits with interest compounding.",
      link: "/fd",
      icon: "💰"
    },
    {
      title: "Home Loan EMI",
      description: "Estimate your monthly EMI and total interest payable for home loans.",
      link: "/home-loan",
      icon: "🏠"
    },
    {
      title: "SIP Calculator",
      description: "Plan your wealth creation with Systematic Investment Plans.",
      link: "/sip",
      icon: "📈"
    },
    {
      title: "GST Calculator",
      description: "Calculate Goods and Services Tax for inclusive/exclusive amounts.",
      link: "/gst",
      icon: "🧾"
    },
    {
      title: "RD Calculator",
      description: "Calculate maturity amount for Recurring Deposits.",
      link: "/rd",
      icon: "🔄"
    },
    {
      title: "PPF Calculator",
      description: "Calculate returns for Public Provident Fund scheme.",
      link: "/ppf",
      icon: "🛡️"
    }
  ];

  return (
    <div>
      <section style={{ textAlign: 'center', padding: '60px 0' }}>
        <h1 className="title">Financial Tools for Everyone.</h1>
        <p className="subtitle">Simple, powerful calculators to help you make better financial decisions.</p>
      </section>

      <section id="calculators">
        <div className="grid">
          {calculators.map((calc, index) => (
            <Link href={calc.link} key={index}>
              <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '40px', marginBottom: '20px' }}>{calc.icon}</div>
                  <h3 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '10px' }}>{calc.title}</h3>
                  <p style={{ color: 'var(--secondary)', fontSize: '17px', lineHeight: 1.5 }}>{calc.description}</p>
                </div>
                <div style={{ marginTop: '20px', color: 'var(--primary)', fontWeight: 500 }}>
                  Open Calculator &rarr;
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
