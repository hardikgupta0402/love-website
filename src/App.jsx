import { useState, useEffect, useRef } from "react";
import PasswordPage from "./components/PasswordPage";
import EmotionalSection from "./components/EmotionalSection";
import QuestionSection from "./components/QuestionSection";

function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [step, setStep] = useState(1);
  const [hearts, setHearts] = useState([]);
  const [unlocking, setUnlocking] = useState(false);
  const [showSurprise, setShowSurprise] = useState(false);

  const audioRef = useRef(null);
  const clickRef = useRef(null);
  const holdTimer = useRef(null);

  /* Floating Hearts */
  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        duration: 6 + Math.random() * 4
      };

      setHearts(prev => [...prev, newHeart]);

      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, newHeart.duration * 1000);

    }, 600);

    return () => clearInterval(interval);
  }, []);

  const playClick = () => {
    if (clickRef.current) {
      clickRef.current.currentTime = 0;
      clickRef.current.play();
    }
  };

  const handleUnlock = () => {
    playClick();
    setUnlocking(true);

    setTimeout(() => {
      setUnlocked(true);
      setUnlocking(false);

      if (audioRef.current) {
        audioRef.current.volume = 0.2;
        audioRef.current.play().catch(() => {});
      }
    }, 800);
  };

  const handleNext = () => {
    playClick();
    setStep(prev => prev + 1);
  };

  /* LONG HOLD ON HEART */
  const handleHoldStart = () => {
    holdTimer.current = setTimeout(() => {
      triggerSurprise();
    }, 2000);
  };

  const handleHoldEnd = () => {
    clearTimeout(holdTimer.current);
  };

  const triggerSurprise = () => {
    setShowSurprise(true);

    // Smooth music lowering
    if (audioRef.current) {
      let volume = audioRef.current.volume;
      const fade = setInterval(() => {
        if (volume > 0.05) {
          volume -= 0.02;
          audioRef.current.volume = volume;
        } else {
          clearInterval(fade);
        }
      }, 120);
    }
  };

  return (
    <div className={`app-container ${showSurprise ? "blur-background" : ""}`}>

      {/* Background Music */}
      <audio ref={audioRef} src="/music/bg.mp3" loop />

      {/* Click Sound */}
      <audio ref={clickRef} src="/music/click.mp3" />

      {/* Floating Hearts */}
      <div className="hearts">
        {hearts.map(heart => (
          <span
            key={heart.id}
            className="heart"
            style={{
              left: `${heart.left}%`,
              bottom: "-30px",
              animationDuration: `${heart.duration}s`
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {/* Main Content Wrapper (THIS gets blurred) */}
      <div className="content-wrapper">

        {unlocking && (
          <div className="fade">
            <div className="card">
              <h2>Unlocking your surprise... 💖</h2>
            </div>
          </div>
        )}

        {!unlocked && !unlocking && (
          <div className="fade">
            <PasswordPage onUnlock={handleUnlock} />
          </div>
        )}

        {unlocked && step === 1 && (
          <div className="fade">
            <EmotionalSection onNext={handleNext} />
          </div>
        )}

        {unlocked && step === 2 && (
          <div className="fade">
            <QuestionSection onFinish={handleNext} />
          </div>
        )}

        {unlocked && step === 3 && (
          <div className="fade">
            <div className="card">
              <h1>
                Miss you too{" "}
                <span
                  onMouseDown={handleHoldStart}
                  onMouseUp={handleHoldEnd}
                  onMouseLeave={handleHoldEnd}
                  onTouchStart={handleHoldStart}
                  onTouchEnd={handleHoldEnd}
                  style={{ cursor: "pointer" }}
                >
                  🤍
                </span>
              </h1>
            </div>
          </div>
        )}

      </div>

      {/* Surprise Overlay (NOT blurred) */}
      {showSurprise && (
        <div className="surprise-overlay">
         <div className="letter">
  <p>
    Only for you{" "}
    <span className="red-heart">❤️</span>
  </p>
  <span className="date">(from 13/01/2022)</span>
</div>

        </div>
      )}

    </div>
  );
}

export default App;
