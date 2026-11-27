import { motion } from "framer-motion";
import RuhaanPeek from "./RuhaanPeek.jsx";

export default function Letter({ message, onReplay }) {
  return (
    <motion.div className="letter-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      <motion.article
        className="letter-card"
        initial={{ opacity: 0, y: 44, rotateX: 9, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 17, delay: 0.08 }}
        aria-labelledby="letter-title"
      >
        <button className="replay-button" type="button" onClick={onReplay} aria-label="Replay birthday celebration" title="Replay">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4" />
          </svg>
        </button>
        <div className="letter-feather" aria-hidden="true">
          <svg viewBox="0 0 90 140">
            <path d="M44 132C42 88 29 53 53 11c5-9 17-8 21 1 8 18 3 39-16 59-10 11-15 28-14 61Z" fill="#1e6c68" opacity=".18" />
            <path d="M45 134C43 94 32 59 55 18M45 122c-7-28-15-45-27-58m29 42c8-23 17-37 32-48M43 99c-5-25-4-42 2-58m4 42c10-20 21-31 34-37" fill="none" stroke="#17615f" strokeWidth="1.4" opacity=".47" />
            <ellipse cx="57" cy="32" rx="11" ry="16" transform="rotate(22 57 32)" fill="#256e68" opacity=".48" />
            <ellipse cx="58" cy="33" rx="6" ry="10" transform="rotate(22 58 33)" fill="#d2a84f" opacity=".7" />
            <ellipse cx="58" cy="33" rx="2.7" ry="5" transform="rotate(22 58 33)" fill="#253b68" opacity=".85" />
          </svg>
        </div>
        <p className="letter-eyebrow">A little note, just for you</p>
        <h2 id="letter-title">For your beautiful new year</h2>
        <div className="letter-divider"><span>✦</span></div>
        <p className="letter-message">{message}</p>
        <div className="letter-signoff">Enjoy your day</div>
      </motion.article>
      <RuhaanPeek />
    </motion.div>
  );
}
