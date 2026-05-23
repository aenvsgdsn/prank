import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const STEPS = [
  { icon: "🔍", text: "Analyzing face symmetry and expressions..." },
  { icon: "🧠", text: "Processing emotional depth and traits..." },
  { icon: "💘", text: "Running soulmate matching algorithm..." },
  { icon: "✅", text: "Results ready! Finalizing report..." },
];

export default function Analysis() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [dots, setDots] = useState(".");
  const name = localStorage.getItem("soulmateUser") || "Bhai";

  useEffect(() => {
    fetch("http://localhost:3001/api/analysis")
      .then((r) => r.json())
      .then((data) => localStorage.setItem("analysisData", JSON.stringify(data)))
      .catch(() => {
        const fallback = {
          roast: "Teri kismat hi kharab hai",
          stats: { simpLevel: 99, redFlagCount: 12, deluluScore: 87, toxicityPercent: 74, burgerLevel: 65, painduPercent: 90, rishtaAuntyApproval: -5, loyaltyScore: 8 },
          soulmate: "Aloo Wali Biryani",
        };
        localStorage.setItem("analysisData", JSON.stringify(fallback));
      });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((s) => {
        if (s >= STEPS.length - 1) { clearInterval(interval); return s; }
        return s + 1;
      });
      setProgress((p) => Math.min(p + 25, 100)); // 4 steps, so 25% each
    }, 1500); // slightly slower to let them read
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setDots((d) => d.length >= 3 ? "." : d + "."), 400);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (currentStep >= STEPS.length - 1) {
      setTimeout(() => navigate("/result"), 1500);
    }
  }, [currentStep]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", background: "radial-gradient(ellipse at center, #1a0020 0%, #0d0010 100%)" }}>

      <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundImage: "linear-gradient(rgba(255,45,120,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.03) 1px, transparent 1px)", backgroundSize: "50px 50px", pointerEvents: "none" }} />

      <div className="glass-card" style={{ maxWidth: 540, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>

        <div style={{ fontSize: "3.5rem", marginBottom: "1rem", filter: "drop-shadow(0 0 15px rgba(255,45,120,0.5))" }}>🤖</div>

        <div className="step-badge">Deep AI Analysis in Progress</div>
        <h2 style={{ fontSize: "1.8rem", margin: "0.5rem 0 0.3rem", fontWeight: 800 }}>
          <span className="gradient-text">{name} ka AI Analysis</span>
        </h2>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.9rem", marginBottom: "2rem" }}>
          Advanced neural networks running{dots}
        </p>

        {/* Current Step */}
        <div style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,45,120,0.3)",
          borderRadius: 16,
          padding: "1.5rem",
          marginBottom: "2rem",
          minHeight: 85,
          display: "flex",
          alignItems: "center",
          gap: "1.2rem",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2), inset 0 0 20px rgba(255,45,120,0.05)"
        }}>
          <span style={{ fontSize: "2.5rem", flexShrink: 0 }}>{STEPS[currentStep].icon}</span>
          <span style={{ color: "#fff", fontWeight: 600, fontSize: "1.05rem", textAlign: "left", letterSpacing: "0.5px" }}>
            {STEPS[currentStep].text}
          </span>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", marginBottom: "0.6rem", fontWeight: 500 }}>
            <span>Processing Data</span>
            <span style={{ color: "#ff2d78", fontWeight: 800 }}>{progress}%</span>
          </div>
          <div className="stat-bar-bg" style={{ height: 12 }}>
            <div className="stat-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Step list */}
        <div style={{ textAlign: "left", background: "rgba(0,0,0,0.2)", borderRadius: 12, padding: "1rem" }}>
          {STEPS.slice(0, currentStep + 1).map((step, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "0.8rem",
              padding: "0.5rem 0",
              borderBottom: i === STEPS.slice(0, currentStep + 1).length - 1 ? "none" : "1px solid rgba(255,255,255,0.05)",
              opacity: i === currentStep ? 1 : 0.4,
              transition: "all 0.3s ease"
            }}>
              <span style={{ fontSize: "1.1rem" }}>{step.icon}</span>
              <span style={{ fontSize: "0.85rem", color: i === currentStep ? "#ff6eb4" : "rgba(255,255,255,0.7)", flex: 1, fontWeight: i === currentStep ? 600 : 400 }}>
                {step.text}
              </span>
              {i < currentStep && (
                <span style={{ color: "#00ff88", fontSize: "0.8rem", fontWeight: 800 }}>✓</span>
              )}
              {i === currentStep && (
                <div style={{ display: "flex" }}>
                  <div className="loading-dot" style={{width: 6, height: 6}} />
                  <div className="loading-dot" style={{width: 6, height: 6}} />
                  <div className="loading-dot" style={{width: 6, height: 6}} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
