import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

function StatBar({ label, value, color = "#ff2a75" }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 600);
    return () => clearTimeout(t);
  }, [value]);
  return (
    <div style={{ marginBottom: "1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: "0.9rem", color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>
        <span>{label}</span>
        <span style={{ color, fontWeight: 800 }}>{value}%</span>
      </div>
      <div className="stat-bar-bg">
        <div className="stat-bar-fill" style={{
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, ${color}dd)`,
        }} />
      </div>
    </div>
  );
}

export default function Result() {
  const navigate = useNavigate();
  const videoRef = useRef(null);
  const reactionVideoRef = useRef(null);
  const [phase, setPhase] = useState("suspense"); // suspense | stats | prank | reaction
  const [showFlash, setShowFlash] = useState(false);
  const [data, setData] = useState(null);
  const name = localStorage.getItem("soulmateUser") || "Bhai";

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("analysisData") || "{}");
      setData(saved);
    } catch { setData({}); }

    // Sequence timing
    const t1 = setTimeout(() => setPhase("stats"), 2500);
    const t2 = setTimeout(() => {
      setShowFlash(true);
      document.body.classList.add("prank-mode");
      setTimeout(() => setShowFlash(false), 1200);
      setPhase("prank");
    }, 6500); // give them more time to read the fake stats

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.classList.remove("prank-mode");
    };
  }, []);

  // When prank starts, play first video with sound unmuted
  useEffect(() => {
    if (phase === "prank" && videoRef.current) {
      videoRef.current.muted = false; // ensure sound plays
      videoRef.current.play().catch(e => console.log("Autoplay blocked, needs user interaction", e));
    }
    // When reaction starts, play the gopgop video
    if (phase === "reaction" && reactionVideoRef.current) {
      reactionVideoRef.current.muted = false;
      reactionVideoRef.current.play().catch(e => console.log("Autoplay blocked, needs user interaction", e));
    }
  }, [phase]);

  const handleActionClick = () => {
    setPhase("reaction");
  };

  const stats = data?.stats || {
    simpLevel: 100, redFlagCount: 12, deluluScore: 100,
    toxicityPercent: 51, burgerLevel: 47, painduPercent: 98,
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "1rem",
      background: (phase === "prank" || phase === "reaction")
        ? "radial-gradient(ellipse at center, #180000 0%, #050000 100%)"
        : "radial-gradient(ellipse at center, #1a0020 0%, #0d0415 100%)",
      transition: "background 1s ease",
      boxSizing: "border-box",
    }}>

      {showFlash && <div className="flash-overlay" />}

      {/* ── SUSPENSE ── */}
      {phase === "suspense" && (
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <div style={{ fontSize: "5rem", marginBottom: "1.5rem", animation: "spin 2s linear infinite", filter: "drop-shadow(0 0 20px rgba(255,42,117,0.5))" }}>💘</div>
          <h2 style={{ fontSize: "clamp(1.6rem, 5vw, 2.2rem)", fontWeight: 800 }}>
            <span className="gradient-text">Soulmate Found!</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", marginTop: "0.8rem", fontSize: "1.1rem" }}>Generating final report...</p>
          <div style={{ marginTop: "2rem" }}>
            <div className="loading-dot" style={{width: 12, height: 12}} />
            <div className="loading-dot" style={{width: 12, height: 12}} />
            <div className="loading-dot" style={{width: 12, height: 12}} />
          </div>
          <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
        </div>
      )}

      {/* ── STATS (FAKING IT) ── */}
      {phase === "stats" && (
        <div className="glass-card" style={{ maxWidth: 520, width: "100%", zIndex: 1, padding: "clamp(1.8rem, 5vw, 3rem)" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div className="step-badge">AI RESULTS — {name.toUpperCase()}</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 5vw, 2.2rem)", marginTop: "0.5rem", fontWeight: 800 }}>
              <span className="gradient-text">Love Report Card</span>
            </h2>
          </div>
          <StatBar label="Simp Level" value={stats.simpLevel} color="#ff2a75" />
          <StatBar label="Delulu Score" value={stats.deluluScore} color="#9d4edd" />
          <StatBar label="Toxicity" value={stats.toxicityPercent} color="#ff5500" />
          <StatBar label="Burger Level" value={stats.burgerLevel} color="#f5a623" />
          <StatBar label="Paindu %" value={stats.painduPercent} color="#27ae60" />
          <div style={{
            textAlign: "center", marginTop: "2rem", padding: "1.2rem",
            background: "rgba(255,42,117,0.05)",
            border: "1px dashed rgba(255,42,117,0.3)", borderRadius: 16,
          }}>
            <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.6rem", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600 }}>Red Flags</p>
            <p style={{ fontSize: "1.8rem", letterSpacing: 4, filter: "drop-shadow(0 0 8px rgba(255,42,117,0.4))" }}>{"🚩".repeat(Math.min(stats.redFlagCount, 8))}</p>
            <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.3)", marginTop: "0.5rem" }}>{stats.redFlagCount} confirmed</p>
          </div>
        </div>
      )}

      {/* ── PRANK REVEAL ── */}
      {phase === "prank" && (
        <div className="glass-card" style={{
          maxWidth: 600, width: "100%", zIndex: 1,
          border: "2px solid rgba(255,30,0,0.5)",
          boxShadow: "0 0 80px rgba(255,30,0,0.25), inset 0 0 20px rgba(255,30,0,0.1)",
          textAlign: "center",
          padding: "clamp(1.5rem, 4vw, 2.5rem)",
        }}>

          {/* Sirens */}
          <div style={{ display: "flex", justifyContent: "center", gap: "0.8rem", marginBottom: "1rem" }}>
            {["🚨", "🚨", "🚨"].map((e, i) => (
              <span key={i} style={{ fontSize: "1.8rem", animation: `siren ${0.4 + i * 0.1}s ease-in-out infinite alternate`, filter: "drop-shadow(0 0 10px rgba(255,0,0,0.8))" }}>{e}</span>
            ))}
          </div>

          <h1 style={{ fontSize: "clamp(2rem, 6vw, 2.8rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: "0.5rem" }}>
            <span className="gradient-text-prank">PRANK ALERT!</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "clamp(0.9rem, 3vw, 1.1rem)", marginBottom: "1.5rem", fontWeight: 500 }}>
            Haha {name}, sab fake tha 😂 Gotcha!
          </p>

          {/* REAL MEME VIDEO */}
          <div style={{
            borderRadius: 20, overflow: "hidden",
            marginBottom: "1.5rem",
            border: "2px solid rgba(255,85,0,0.4)",
            background: "#000",
            position: "relative",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
          }}>
            <video
              ref={videoRef}
              src="/meme.mp4"
              autoPlay
              loop
              controls={true}
              playsInline
              style={{ width: "100%", maxHeight: "50vh", objectFit: "contain", display: "block", minHeight: 200 }}
            />
          </div>

          {/* Main Verdict */}
          <div style={{
            background: "linear-gradient(135deg, rgba(255,30,0,0.1), rgba(255,85,0,0.05))",
            border: "1px solid rgba(255,85,0,0.3)",
            borderRadius: 16, padding: "1.5rem",
            marginBottom: "1.2rem",
          }}>
            <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: 2, marginBottom: "0.8rem", fontWeight: 700 }}>
              AI VERDICT
            </p>
            <p style={{ fontSize: "clamp(1.4rem, 4.5vw, 1.8rem)", fontWeight: 900, color: "#ff5500", lineHeight: 1.3, marginBottom: "0.5rem", filter: "drop-shadow(0 0 10px rgba(255,85,0,0.4))" }}>
              Mamo ka beta sa rishta failed 😭
            </p>
            <p style={{ fontSize: "clamp(0.85rem, 2.5vw, 0.95rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
              AI ne 468 face points check kiye, aur phir bhi koi soulmate nahi mila!
            </p>
          </div>

          {/* Jisna link bhaja */}
          <div style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 16, padding: "1.5rem",
            marginBottom: "2rem",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
          }}>
            <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", marginBottom: "0.5rem", fontWeight: 500 }}>Iska zimma kis ka hai?</p>
            <p style={{ fontSize: "clamp(1.1rem, 3.5vw, 1.3rem)", fontWeight: 800, color: "#fff" }}>
              <span className="gradient-text-prank">Jisna yeh link bhaja</span> — usne prank kar diya! 😂
            </p>
            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", marginTop: "1rem", flexWrap: "wrap" }}>
              <button
                onClick={handleActionClick}
                style={{
                  background: "rgba(255,42,117,0.1)", border: "1px solid rgba(255,42,117,0.5)",
                  borderRadius: 8, padding: "0.6rem 1.2rem", color: "#fff", cursor: "pointer", fontSize: "0.9rem",
                  fontFamily: "'Outfit', sans-serif", fontWeight: 600,
                  transition: "all 0.2s", flex: "1 1 auto"
                }}
                onMouseOver={(e) => e.target.style.background = "rgba(255,42,117,0.3)"}
                onMouseOut={(e) => e.target.style.background = "rgba(255,42,117,0.1)"}
              >
                🤬 Gaaliyan Do
              </button>
              <button
                onClick={handleActionClick}
                style={{
                  background: "rgba(255,30,0,0.1)", border: "1px solid rgba(255,30,0,0.5)",
                  borderRadius: 8, padding: "0.6rem 1.2rem", color: "#fff", cursor: "pointer", fontSize: "0.9rem",
                  fontFamily: "'Outfit', sans-serif", fontWeight: 600,
                  transition: "all 0.2s", flex: "1 1 auto"
                }}
                onMouseOver={(e) => e.target.style.background = "rgba(255,30,0,0.3)"}
                onMouseOut={(e) => e.target.style.background = "rgba(255,30,0,0.1)"}
              >
                🔫 Goli Mardo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── REACTION VIDEO PHASE ── */}
      {phase === "reaction" && (
        <div className="glass-card" style={{
          maxWidth: 600, width: "100%", zIndex: 1,
          border: "2px solid rgba(255,42,117,0.5)",
          boxShadow: "0 0 80px rgba(255,42,117,0.25), inset 0 0 20px rgba(255,42,117,0.1)",
          textAlign: "center",
          padding: "clamp(1.5rem, 4vw, 2.5rem)",
          animation: "fadeIn 0.5s ease-out"
        }}>
          
          <h1 style={{ fontSize: "clamp(1.5rem, 5vw, 2rem)", fontWeight: 800, marginBottom: "1.5rem" }}>
            <span className="gradient-text">Haha Bhai Control 😂</span>
          </h1>

          <div style={{
            borderRadius: 20, overflow: "hidden",
            marginBottom: "2rem",
            border: "2px solid rgba(255,42,117,0.4)",
            background: "#000",
            position: "relative",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
          }}>
            <video
              ref={reactionVideoRef}
              src="/gopgop.mp4"
              autoPlay
              loop
              controls={true}
              playsInline
              style={{ width: "100%", maxHeight: "50vh", objectFit: "contain", display: "block", minHeight: 200 }}
            />
          </div>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginTop: "1rem" }}>
            <button className="btn-primary" onClick={() => navigate("/")}
              style={{ background: "rgba(255,255,255,0.1)", padding: "1rem 2rem", fontSize: "0.95rem", boxShadow: "none", border: "1px solid rgba(255,255,255,0.3)" }}>
              🔄 Try Again
            </button>
            <button className="btn-primary" 
              onClick={() => window.open("https://wa.me/923454278647?text=Bhai%20tune%20meri%20zindagi%20kharaab%20kar%20di%20🤬😂", "_blank")}
              style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", padding: "1rem 2rem", fontSize: "0.95rem", boxShadow: "0 4px 20px rgba(37,211,102,0.4)" }}>
              💬 Aur Gaaliyan Deni Hain (WhatsApp)
            </button>
          </div>

        </div>
      )}

      <style>{`
        @keyframes siren {
          from { transform: scale(0.9) rotate(-10deg); opacity: 0.8; }
          to   { transform: scale(1.2) rotate(10deg); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
