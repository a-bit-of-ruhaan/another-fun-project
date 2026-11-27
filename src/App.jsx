import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import Avatar from "./components/Avatar.jsx";
import Cake from "./components/Cake.jsx";
import Letter from "./components/Letter.jsx";

const BG_MUSIC_URL = "PLACEHOLDER_BIRTHDAY_MUSIC.mp3";
const SWOOSH_SFX_URL = "PLACEHOLDER_SWOOSH_SOUND.mp3";
const PRE_LIGHT_MESSAGES = [
  "Someone special has a candle to light…",
  "Go on, make a little magic happen!",
  "The birthday wish is waiting for you!",
  "One tiny tap until the sparkle begins.",
  "Ready when you are, birthday girl!",
];
const POST_LIGHT_MESSAGES = [
  "Close your eyes and dream big ✨",
  "Make a wish from the heart!",
  "This little flame is all yours.",
  "Take your time… the magic is listening.",
  "The best wishes start with a little hope.",
];
const GROUP_SHOUT_MESSAGE = "Happy Birthday!";
const FINAL_LETTER_MESSAGE = "May Lord Krishna make all your wishes come true.";
const FRIENDS = [
  { name: "Ashish" },
  { name: "Ruhaan" },
  { name: "Vansh" },
  { name: "Tarun" },
  { name: "Samridhi" },
];
const BALLOONS = [
  { color: "coral", left: "7%", delay: 0, duration: 12, size: 37 },
  { color: "blue", left: "19%", delay: 2.4, duration: 14, size: 31 },
  { color: "gold", left: "32%", delay: 1.2, duration: 11, size: 34 },
  { color: "pink", left: "48%", delay: 3.6, duration: 13, size: 29 },
  { color: "blue", left: "63%", delay: 0.8, duration: 15, size: 36 },
  { color: "coral", left: "78%", delay: 2.8, duration: 12, size: 30 },
  { color: "gold", left: "91%", delay: 1.8, duration: 14, size: 35 },
];

function FloatingBalloons() {
  return (
    <div className="balloon-field" aria-hidden="true">
      {BALLOONS.map((balloon, index) => (
        <motion.div
          key={index}
          className={`balloon balloon-${balloon.color}`}
          style={{ left: balloon.left, "--balloon-size": `${balloon.size}px` }}
          initial={{ y: "112vh", opacity: 0, rotate: -8 }}
          animate={{ y: "-24vh", opacity: [0, 0.9, 0.9, 0], rotate: [-8, 7, -5, 6] }}
          transition={{ duration: balloon.duration, delay: balloon.delay, repeat: Infinity, ease: "linear" }}
        >
          <span />
        </motion.div>
      ))}
    </div>
  );
}

function AmbientLights({ lit }) {
  return (
    <div className={`ambient-lights ${lit ? "ambient-on" : ""}`} aria-hidden="true">
      {Array.from({ length: 18 }, (_, index) => (
        <motion.i
          key={index}
          className="light-particle"
          style={{ left: `${(index * 47 + 11) % 100}%`, top: `${(index * 31 + 9) % 82}%` }}
          animate={{ y: [0, -16, 0], opacity: [0.15, 0.72, 0.15], scale: [0.8, 1.25, 0.8] }}
          transition={{ duration: 3 + (index % 4), delay: index * 0.17, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState("dark");
  const [messageVersion, setMessageVersion] = useState(0);
  const [messageTurn, setMessageTurn] = useState(0);
  const [audioReady, setAudioReady] = useState(false);
  const musicRef = useRef(null);
  const swooshRef = useRef(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setStage("gathering"), 1000);
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (stage !== "gathering" && stage !== "wish") return undefined;
    const timer = window.setInterval(() => {
      setMessageTurn((turn) => turn + 1);
      setMessageVersion((version) => version + 1);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [stage]);

  const startMusicOnGesture = useCallback(() => {
    if (!musicRef.current) {
      musicRef.current = new Audio(BG_MUSIC_URL);
      musicRef.current.loop = true;
      musicRef.current.volume = 0.38;
      swooshRef.current = new Audio(SWOOSH_SFX_URL);
      swooshRef.current.volume = 0.7;
    }
    if (!audioReady) {
      const playback = musicRef.current.play();
      if (playback) {
        playback.then(() => setAudioReady(true)).catch((error) => {
          console.warn("Birthday music could not be played. Check BG_MUSIC_URL and browser audio settings.", error);
        });
      }
    }
  }, [audioReady]);

  useEffect(() => () => {
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current.src = "";
    }
    if (swooshRef.current) swooshRef.current.src = "";
  }, []);

  const lightCandle = () => {
    startMusicOnGesture();
    setMessageTurn(0);
    setMessageVersion((version) => version + 1);
    setStage("wish");
  };

  const makeWish = () => {
    if (swooshRef.current) {
      swooshRef.current.currentTime = 0;
      const playback = swooshRef.current.play();
      if (playback) {
        playback.catch((error) => {
          console.warn("The wish sound could not be played. Check SWOOSH_SFX_URL and browser audio settings.", error);
        });
      }
    }
    setStage("celebrating");
    confetti({
      particleCount: 150,
      spread: 90,
      startVelocity: 38,
      origin: { y: 0.68 },
      colors: ["#ffd166", "#f7a8b8", "#fff1bd", "#9ab5ef", "#f28a64"],
      disableForReducedMotion: reducedMotion.current,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 120,
        startVelocity: 26,
        origin: { y: 0.72, x: 0.18 },
        colors: ["#ffd166", "#f7a8b8", "#fff1bd", "#9ab5ef"],
        disableForReducedMotion: reducedMotion.current,
      });
      confetti({
        particleCount: 70,
        spread: 120,
        startVelocity: 26,
        origin: { y: 0.72, x: 0.82 },
        colors: ["#ffd166", "#f7a8b8", "#fff1bd", "#9ab5ef"],
        disableForReducedMotion: reducedMotion.current,
      });
    }, 240);
    window.setTimeout(() => setStage("letter"), 1500);
  };

  const replay = () => {
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current.currentTime = 0;
    }
    setAudioReady(false);
    setMessageTurn(0);
    setMessageVersion((version) => version + 1);
    setStage("gathering");
  };

  const getMessage = (index) => {
    if (stage === "celebrating" || stage === "letter") return GROUP_SHOUT_MESSAGE;
    const messages = stage === "wish" ? POST_LIGHT_MESSAGES : PRE_LIGHT_MESSAGES;
    return messages[(index + messageTurn + messageVersion) % messages.length];
  };
  const celebrating = stage === "celebrating" || stage === "letter";

  return (
    <main className={`birthday-app ${stage === "dark" ? "is-dark" : ""} ${stage === "wish" || celebrating ? "is-lit" : ""}`}>
      <AmbientLights lit={stage === "wish" || celebrating || stage === "letter"} />
      <AnimatePresence>{stage !== "dark" && <FloatingBalloons key="balloons" />}</AnimatePresence>

      <header className="topline">
        <motion.h1
          className="birthday-title"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: stage === "dark" ? 0 : 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Happy Birthday Srishti
        </motion.h1>
      </header>

      <section className="birthday-scene" aria-label="Birthday celebration with friends">
        <div className="friend-stage">
          {FRIENDS.map((person, index) => (
            <Avatar
              key={person.name}
              person={person}
              index={index}
              message={getMessage(index)}
              showMessage={stage === "wish" || celebrating || (stage === "gathering" && (messageTurn + index) % FRIENDS.length === 0)}
              celebrate={celebrating}
            />
          ))}
          <div className={`cake-pedestal ${stage === "wish" || celebrating ? "cake-glow" : ""}`}>
            <Cake lit={stage === "wish"} smoking={celebrating} />
          </div>
        </div>
      </section>

      <footer className="action-area">
        {stage === "gathering" && <p className="action-hint">The night is waiting for its little spark</p>}
        {stage === "wish" && <p className="action-hint">Take a breath, and make it count</p>}
        <div className="action-slot">
          <AnimatePresence mode="wait">
            {stage === "gathering" && (
              <motion.button key="light" className="magic-button" onClick={lightCandle} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10, scale: 0.96 }} whileTap={{ scale: 0.97 }}>
                <span className="button-icon">✦</span> Light up the candle <span className="button-arrow">↗</span>
              </motion.button>
            )}
            {stage === "wish" && (
              <motion.button key="wish" className="magic-button wish-button" onClick={makeWish} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10, scale: 0.96 }} whileTap={{ scale: 0.97 }}>
                <span className="button-icon">✧</span> Make a Wish <span className="button-arrow">↗</span>
              </motion.button>
            )}
            {(stage === "celebrating" || stage === "letter") && <motion.div key="celebrate" className="celebration-caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>THE BEST IS YET TO COME <span>✦</span></motion.div>}
          </AnimatePresence>
        </div>
      </footer>

      <AnimatePresence>
        {stage === "letter" && <Letter key="letter" message={FINAL_LETTER_MESSAGE} onReplay={replay} />}
      </AnimatePresence>
    </main>
  );
}
