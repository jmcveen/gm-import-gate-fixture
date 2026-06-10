const Index = () => {
  return (
    <div style={{ minHeight: "100vh", background: "#0f5132", color: "#ffffff", fontFamily: "Inter, sans-serif" }}>
      <header style={{ padding: "80px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: "48px", fontWeight: 800, margin: 0 }}>
          GitHub Import Gate Fixture
        </h1>
        <p style={{ fontSize: "20px", marginTop: "16px", color: "#d1fae5" }}>
          Pixel-perfect import proof — sourced from a real public GitHub repo.
        </p>
        <a href="#cta" style={{ display: "inline-block", marginTop: "32px", padding: "14px 28px", background: "#fbbf24", color: "#0f5132", borderRadius: "8px", fontWeight: 700, textDecoration: "none" }}>
          Start the Scan
        </a>
      </header>
      <section style={{ padding: "64px 24px", background: "#0a3d24", textAlign: "center" }}>
        <h2 style={{ fontSize: "32px", margin: 0 }}>Three Signals, One System</h2>
        <p style={{ maxWidth: "640px", margin: "16px auto", color: "#a7f3d0" }}>
          This fixture exists to verify the V2 compositor GitHub import path end to end.
        </p>
      </section>
    </div>
  );
};

export default Index;
