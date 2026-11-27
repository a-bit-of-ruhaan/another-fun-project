import { motion } from "framer-motion";

function Candle({ x, lit, smoke, delay, index }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="0" y="23" width="9" height="32" rx="4" fill={index % 2 ? "#f8d879" : "#f7b7c8"} />
      <path d="M4.5 26v25" stroke="#fff5da" strokeOpacity=".65" strokeWidth="2" />
      <path d="M4.5 22v-5" stroke="#45352c" strokeWidth="1.5" strokeLinecap="round" />
      {lit ? (
        <>
          <motion.ellipse
            cx="4.5"
            cy="12"
            rx="8"
            ry="12"
            fill="#fbbf24"
            opacity=".23"
            animate={{ opacity: [0.14, 0.36, 0.2], scale: [0.9, 1.15, 0.95] }}
            transition={{ duration: 1.1 + delay, repeat: Infinity, ease: "easeInOut", delay }}
          />
          <motion.path
            d="M4.5 18C-5 9 4.5 1 4.5 0c0 3 12 9 0 18Z"
            fill="#ffb02e"
            animate={{ scaleY: [1, 0.83, 1.08, 1], scaleX: [1, 1.1, 0.92, 1] }}
            transition={{ duration: 0.8 + delay, repeat: Infinity, ease: "easeInOut", delay }}
            style={{ transformOrigin: "4.5px 18px" }}
          />
          <path d="M4.5 15c-4-5 2-9 2-9 0 3 4 6-2 9Z" fill="#fff3bd" />
        </>
      ) : (
        <circle cx="4.5" cy="17" r="1.4" fill="#786251" />
      )}
      {smoke && (
        <motion.path
          d="M4 13c-5-5 5-7 1-12"
          fill="none"
          stroke="#d9e3ed"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 0.65, 0], y: [0, -9, -17], x: [0, 2, -2] }}
          transition={{ duration: 1.8, delay: delay * 0.2, ease: "easeOut" }}
        />
      )}
    </g>
  );
}

export default function Cake({ lit, smoking }) {
  return (
    <motion.div className="cake-wrap" animate={lit ? { scale: [1, 1.025, 1] } : { scale: 1 }} transition={{ duration: 2.6, repeat: lit ? Infinity : 0 }}>
      <svg
        className="cake-art"
        viewBox="0 0 240 220"
        role="img"
        aria-label={
          lit
            ? "Birthday cake with glowing candles"
            : smoking
              ? "Birthday cake with just-extinguished candles releasing wisps of smoke"
              : "Birthday cake with unlit candles"
        }
      >
        <ellipse cx="120" cy="203" rx="104" ry="10" fill="#02040a" opacity=".34" />
        <ellipse cx="120" cy="188" rx="105" ry="17" fill="#b9c9e8" />
        <ellipse cx="120" cy="184" rx="96" ry="13" fill="#f8e9d8" />
        <rect x="29" y="141" width="182" height="43" rx="14" fill="#7194d4" />
        <ellipse cx="120" cy="142" rx="91" ry="17" fill="#92acd9" />
        <path d="M31 153q14 11 28 0t28 0 28 0 28 0 28 0 40 0v19q-14 8-28 0t-28 0-28 0-28 0-28 0-40 0z" fill="#dbe8ff" />
        <circle cx="58" cy="163" r="3" fill="#e7a6bf" /><circle cx="92" cy="168" r="3" fill="#f8d879" />
        <circle cx="151" cy="168" r="3" fill="#e7a6bf" /><circle cx="184" cy="161" r="3" fill="#f8d879" />
        <rect x="47" y="99" width="146" height="42" rx="13" fill="#f0a8bf" />
        <ellipse cx="120" cy="100" rx="73" ry="15" fill="#ffd7dc" />
        <path d="M48 109q12 11 24 0t24 0 24 0 24 0 24 0 25 0v18q-12 8-24 0t-24 0-24 0-24 0-24 0-25 0z" fill="#fff0e8" />
        <circle cx="79" cy="121" r="2.5" fill="#9db3ec" /><circle cx="119" cy="126" r="2.5" fill="#f4c968" />
        <circle cx="162" cy="120" r="2.5" fill="#9db3ec" />
        <rect x="64" y="65" width="112" height="34" rx="12" fill="#f7d888" />
        <ellipse cx="120" cy="66" rx="56" ry="13" fill="#fff0be" />
        <path d="M66 74q11 10 22 0t22 0 22 0 22 0 20 0v12q-11 7-22 0t-22 0-22 0-22 0-20 0z" fill="#fff9e8" />
        <circle cx="91" cy="87" r="2.5" fill="#ef9cb3" /><circle cx="148" cy="87" r="2.5" fill="#8ca9df" />
        <Candle x={92} lit={lit} smoke={smoking} delay={0} index={0} />
        <Candle x={116} lit={lit} smoke={smoking} delay={0.25} index={1} />
        <Candle x={140} lit={lit} smoke={smoking} delay={0.5} index={2} />
        <path d="M18 188h204" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}
