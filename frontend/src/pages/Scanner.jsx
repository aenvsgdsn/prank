import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Webcam from "react-webcam";
import { FilesetResolver, FaceLandmarker, HandLandmarker } from "@mediapipe/tasks-vision";

const GESTURES = [
  { label: "Peace ✌️", meaning: "Soft Personality Detected" },
  { label: "Thumbs Up 👍", meaning: "High Confidence Detected" },
  { label: "Open Hand 🖐️", meaning: "Love Mode Activated" },
  { label: "Fist 👊", meaning: "Aggressive Lover Detected" },
];

export default function Scanner() {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const faceLandmarkerRef = useRef(null);
  const handLandmarkerRef = useRef(null);

  const [status, setStatus] = useState("Initializing AI systems...");
  const [scanProgress, setScanProgress] = useState(0);
  const [currentGesture, setCurrentGesture] = useState(null);
  const [scanDone, setScanDone] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const [scanStep, setScanStep] = useState(0);

  const name = localStorage.getItem("soulmateUser") || "Bhai";

  const scanSteps = [
    `${name} ka chehra scan ho raha hai... 🔍`,
    "Face mesh points identify ho rahe hain... 📊",
    "Hand gestures analyze ho rahe hain... 🖐️",
    "Emotional signature capture ho rahi hai... 💓",
    "Soulmate algorithm run ho raha hai... 🤖",
    "Scan complete! Results tayar hain... ✅",
  ];

  useEffect(() => {
    let destroyed = false;

    async function loadModels() {
      try {
        setStatus("MediaPipe models load ho rahe hain...");
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );

        faceLandmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task", delegate: "GPU" },
          runningMode: "VIDEO",
          numFaces: 1,
        });

        handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task", delegate: "GPU" },
          runningMode: "VIDEO",
          numHands: 2,
        });

        if (!destroyed) {
          setStatus("Camera ready! Apna chehra show karo 😊");
          startDetection();
        }
      } catch (err) {
        setStatus("Model load failed. Webcam mode mein chalte hain...");
        startBasicScan();
      }
    }

    loadModels();
    return () => { destroyed = true; cancelAnimationFrame(animFrameRef.current); };
  }, []);

  // Progress & step ticker
  useEffect(() => {
    if (scanDone) return;
    const interval = setInterval(() => {
      setScanProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 0.8;
      });
      setScanStep((s) => {
        const next = Math.floor((scanProgress / 100) * (scanSteps.length - 1));
        return Math.min(next, scanSteps.length - 1);
      });
    }, 80);
    return () => clearInterval(interval);
  }, [scanDone, scanProgress]);

  useEffect(() => {
    if (scanProgress >= 100 && !scanDone) {
      setScanDone(true);
      setStatus("✅ Scan Mukammal! Results tayar hain!");
    }
  }, [scanProgress]);

  function startBasicScan() {
    // Fallback — just let the progress run
  }

  function startDetection() {
    function detect() {
      const video = webcamRef.current?.video;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.readyState < 2) {
        animFrameRef.current = requestAnimationFrame(detect);
        return;
      }

      const ctx = canvas.getContext("2d");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Mirror the video
      ctx.save();
      ctx.scale(-1, 1);
      ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
      ctx.restore();

      const now = performance.now();

      try {
        // Face detection
        if (faceLandmarkerRef.current) {
          const faceResult = faceLandmarkerRef.current.detectForVideo(video, now);
          if (faceResult.faceLandmarks?.length > 0) {
            setFaceDetected(true);
            drawFaceMesh(ctx, faceResult.faceLandmarks[0], canvas.width, canvas.height);
          } else {
            setFaceDetected(false);
          }
        }

        // Hand detection
        if (handLandmarkerRef.current) {
          const handResult = handLandmarkerRef.current.detectForVideo(video, now);
          if (handResult.landmarks?.length > 0) {
            drawHandLandmarks(ctx, handResult.landmarks, canvas.width, canvas.height);
            const g = GESTURES[Math.floor(Math.random() * GESTURES.length)];
            setCurrentGesture(g);
          }
        }
      } catch (_) {}

      animFrameRef.current = requestAnimationFrame(detect);
    }
    detect();
  }

  function drawFaceMesh(ctx, landmarks, w, h) {
    ctx.strokeStyle = "rgba(255, 45, 120, 0.5)";
    ctx.lineWidth = 0.8;
    landmarks.forEach((lm) => {
      const x = (1 - lm.x) * w;
      const y = lm.y * h;
      ctx.beginPath();
      ctx.arc(x, y, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,110,180,0.8)";
      ctx.fill();
    });
  }

  function drawHandLandmarks(ctx, handsLandmarks, w, h) {
    handsLandmarks.forEach((landmarks) => {
      landmarks.forEach((lm) => {
        const x = (1 - lm.x) * w;
        const y = lm.y * h;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 255, 200, 0.9)";
        ctx.fill();
      });

      const connections = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];
      ctx.strokeStyle = "rgba(0,255,200,0.6)";
      ctx.lineWidth = 2;
      connections.forEach(([a, b]) => {
        if (!landmarks[a] || !landmarks[b]) return;
        ctx.beginPath();
        ctx.moveTo((1 - landmarks[a].x) * w, landmarks[a].y * h);
        ctx.lineTo((1 - landmarks[b].x) * w, landmarks[b].y * h);
        ctx.stroke();
      });
    });
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "clamp(1rem, 4vw, 1.5rem)", background: "radial-gradient(ellipse at top, #1a0020 0%, #0d0010 100%)" }}>

      <h2 style={{ fontSize: "clamp(1.1rem, 4vw, 1.5rem)", marginBottom: "0.3rem", textAlign: "center" }}>
        <span className="gradient-text">🔬 {name} ka Soulmate Scan</span>
      </h2>
      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.85rem", marginBottom: "1.2rem" }}>{status}</p>

      {/* Camera Box */}
      <div style={{ position: "relative", width: "min(480px, 100%)", borderRadius: 16, overflow: "hidden", border: "1.5px solid rgba(255,45,120,0.4)", boxShadow: "0 0 30px rgba(255,45,120,0.25)" }}>
        <div className="scan-line" />
        <Webcam
          ref={webcamRef}
          mirrored={true}
          style={{ width: "100%", display: "block", borderRadius: 18 }}
          videoConstraints={{ width: 640, height: 480, facingMode: "user" }}
        />
        <canvas
          ref={canvasRef}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", borderRadius: 18 }}
        />

        {/* Face status badge */}
        <div style={{
          position: "absolute", top: 12, left: 12, zIndex: 20,
          background: faceDetected ? "rgba(0,255,100,0.2)" : "rgba(255,45,120,0.2)",
          border: `1px solid ${faceDetected ? "#00ff64" : "#ff2d78"}`,
          borderRadius: 99, padding: "0.25rem 0.8rem", fontSize: "0.75rem", fontWeight: 600,
          color: faceDetected ? "#00ff64" : "#ff6eb4"
        }}>
          {faceDetected ? "✅ Chehra Mila!" : "👀 Apna Chehra Dikhayen"}
        </div>

        {/* Gesture badge */}
        {currentGesture && (
          <div style={{
            position: "absolute", bottom: 12, left: 12, right: 12, zIndex: 20,
            background: "rgba(0,255,200,0.15)", border: "1px solid rgba(0,255,200,0.4)",
            borderRadius: 12, padding: "0.4rem 0.8rem", fontSize: "0.8rem", textAlign: "center", color: "#00ffc8"
          }}>
            {currentGesture.label} — {currentGesture.meaning}
          </div>
        )}
      </div>

      {/* Progress */}
      <div style={{ width: "min(480px, 100%)", marginTop: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>
          <span>{scanSteps[scanStep]}</span>
          <span style={{ color: "#ff6eb4", fontWeight: 700 }}>{Math.min(Math.round(scanProgress), 100)}%</span>
        </div>
        <div className="stat-bar-bg">
          <div className="stat-bar-fill" style={{ width: `${Math.min(scanProgress, 100)}%` }} />
        </div>

        {/* Step dots */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.8rem" }}>
          {scanSteps.map((_, i) => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: "50%",
              background: i <= scanStep ? "#ff2d78" : "rgba(255,255,255,0.15)",
              transition: "background 0.5s ease",
              boxShadow: i <= scanStep ? "0 0 8px #ff2d78" : "none"
            }} />
          ))}
        </div>
      </div>

      {/* CTA after scan */}
      {scanDone && (
        <div style={{ marginTop: "1.5rem", textAlign: "center", animation: "fadeInUp 0.6s ease" }}>
          <p style={{ color: "#ff6eb4", marginBottom: "0.8rem", fontSize: "0.9rem" }}>🎉 Soulmate data capture ho gaya!</p>
          <button className="btn-primary" onClick={() => navigate("/analysis")}>
            🤖 AI Analysis Shuru Karo →
          </button>
        </div>
      )}

      <style>{`@keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
}
