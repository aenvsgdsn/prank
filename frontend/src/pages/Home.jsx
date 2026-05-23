import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now(),
        left: Math.random() * 100,
        duration: 6 + Math.random() * 5,
        size: 0.9 + Math.random() * 1.5,
        delay: Math.random() * 2,
      };
      setHearts((prev) => [...prev.slice(-15), newHeart]);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}rem`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            textShadow: "0 0 10px rgba(255,42,117,0.5)"
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [step, setStep] = useState(0);

  const handleStart = () => {
    if (step === 0) return setStep(1);
    if (!name.trim()) return;
    localStorage.setItem("soulmateUser", name.trim());
    navigate("/scan");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "1rem" }}>
      <FloatingHearts />

      {/* Glow Orbs */}
      <div style={{ position: "fixed", top: "0%", left: "0%", width: "50vw", height: "50vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,42,117,0.15) 0%, transparent 60%)", pointerEvents: "none", filter: "blur(40px)" }} />
      <div style={{ position: "fixed", bottom: "0%", right: "0%", width: "50vw", height: "50vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,87,154,0.1) 0%, transparent 60%)", pointerEvents: "none", filter: "blur(40px)" }} />

      <div className="glass-card" style={{ maxWidth: 500, width: "100%", textAlign: "center", zIndex: 1, position: "relative" }}>

        {/* Logo */}
        <div style={{ position: "relative", display: "inline-block", marginBottom: "2rem" }}>
          <div style={{ fontSize: "4.5rem", lineHeight: 1, filter: "drop-shadow(0 0 20px rgba(255,42,117,0.6))" }}>💘</div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="pulse-ring" style={{ width: 100, height: 100, top: "50%", left: "50%", transform: "translate(-50%,-50%)", animationDelay: `${i * 0.6}s` }} />
          ))}
        </div>

        <div className="step-badge">AI Powered — 99.9% Accurate</div>

        <h1 style={{ fontFamily: "'Dancing Script', cursive", fontSize: "clamp(2.8rem, 8vw, 3.5rem)", marginBottom: "0.5rem", lineHeight: 1.1, textShadow: "0 4px 20px rgba(255,42,117,0.3)" }}>
          <span className="gradient-text">Soulmate Scanner</span>
        </h1>

        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "clamp(0.9rem, 3.5vw, 1rem)", marginBottom: "2rem", lineHeight: 1.6, fontWeight: 300 }}>
          Duniya ka pehla <strong style={{ color: "#ff579a", fontWeight: 600 }}>Desi AI</strong> jo tumhara soulmate dhundh sakta hai.
        </p>

        {step === 0 ? (
          <>
            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
              {["Face Scan", "Hand Tracking", "Desi AI"].map((feat) => (
                <span key={feat} style={{ background: "rgba(255,42,117,0.1)", border: "1px solid rgba(255,42,117,0.3)", borderRadius: 99, padding: "0.3rem 1rem", fontSize: "0.8rem", color: "#ffb6d8", fontWeight: 500 }}>
                  {feat}
                </span>
              ))}
            </div>
            <button className="btn-primary" onClick={handleStart} style={{ width: "100%", padding: "1rem" }}>
              Start Scan
            </button>
            <p style={{ marginTop: "1rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>
              Results 100% accurate. Bilkul nahi.
            </p>
          </>
        ) : (
          <>
            <p style={{ marginBottom: "1rem", fontSize: "1rem", color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>
              Pehle apna naam batao
            </p>
            <input
              className="romantic-input"
              placeholder="Apna naam likhein..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleStart()}
              autoFocus
              style={{ marginBottom: "1.2rem" }}
            />
            <button className="btn-primary" onClick={handleStart} style={{ width: "100%", padding: "1rem", opacity: name.trim() ? 1 : 0.5, transition: "all 0.3s" }}>
              Scan Shuru Karo
            </button>
          </>
        )}
      </div>

      <div style={{ position: "fixed", bottom: "1.5rem", left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,0.2)", fontSize: "0.8rem", fontWeight: 300, letterSpacing: 1 }}>
        Made with love & biryani
      </div>
    </div>
  );
}
