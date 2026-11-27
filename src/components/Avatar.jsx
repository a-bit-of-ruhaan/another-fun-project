import { motion } from "framer-motion";

const avatarLooks = {
  Ashish: { skin: "#c98662", hair: "#201713", shirt: "#f5a66b", style: "short" },
  Ruhaan: { skin: "#e5aa83", hair: "#35231d", shirt: "#8fc7bd", style: "wave" },
  Vansh: { skin: "#bd7959", hair: "#17191d", shirt: "#9da8ec", style: "curl" },
  Tarun: { skin: "#df9b76", hair: "#4b3023", shirt: "#f0d484", style: "swept" },
  Samridhi: { skin: "#e8b28e", hair: "#3d211f", shirt: "#d986a7", style: "long" },
};

export function AvatarPortrait({ name }) {
  const look = avatarLooks[name];
  const isSamridhi = name === "Samridhi";
  return (
    <svg className="avatar-art" viewBox="0 0 120 150" role="img" aria-label={`${name}, birthday friend`}>
      <ellipse cx="60" cy="142" rx="39" ry="5" fill="#03050b" opacity=".22" />
      <path d="M22 135c2-29 16-43 38-43s36 14 38 43v6H22z" fill={look.shirt} />
      <path d="M48 94l12 14 12-14-5-8H53z" fill={look.skin} />
      <path d="M44 106l16 16 16-16-5-9-11 11-11-11z" fill="#fff" opacity=".88" />
      {isSamridhi && <path d="M27 71c-3-32 8-53 34-53 24 0 35 19 31 51l-4 36-14-8-28 1-15 9z" fill={look.hair} />}
      <path d="M37 53c0-22 10-34 24-34 15 0 24 12 23 34l-2 22c-2 15-12 24-22 24-12 0-22-10-23-25z" fill={look.skin} />
      {!isSamridhi && (
        <path
          d={
            look.style === "curl"
              ? "M36 50c-3-21 7-35 24-35 15 0 27 13 24 35l-7-8-5 5-7-9-7 8-8-5-8 9z"
              : look.style === "wave"
                ? "M36 53c-3-19 6-37 23-38 17-2 29 13 26 34l-7-7-1 7-8-10-6 7-8-9-8 13z"
                : look.style === "swept"
                  ? "M36 50c0-21 8-34 25-35 15-1 24 9 23 28-8-1-12-9-15-13-7 12-19 17-33 20z"
                  : "M37 51c-2-22 7-36 24-36 16 0 26 12 23 35l-9-8-6 7-8-9-7 7-9-4z"
          }
          fill={look.hair}
        />
      )}
      {isSamridhi && <path d="M39 54c-3-17 5-34 22-35 14-1 24 10 23 28-8-3-13-11-15-17-7 11-16 17-30 24z" fill={look.hair} />}
      <path d="M44 64q5-4 10 0M67 64q5-4 10 0" fill="none" stroke="#432b24" strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="50" cy="69" r="1.8" fill="#30211e" />
      <circle cx="72" cy="69" r="1.8" fill="#30211e" />
      <path d="M56 80q5 5 10 0" fill="none" stroke="#9d514d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="77" r="4" fill="#eb8e85" opacity=".5" />
      <circle cx="80" cy="77" r="4" fill="#eb8e85" opacity=".5" />
      {isSamridhi && (
        <>
          <circle cx="83" cy="54" r="3" fill="#f3d37a" />
          <path d="M34 75c-2 18 2 36 8 42l8-20" fill={look.hair} />
        </>
      )}
      <path d="M25 136q35-9 70 0" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2" />
    </svg>
  );
}

export default function Avatar({ person, index, message, showMessage, celebrate }) {
  return (
    <>
      <div className={`friend friend-${index + 1}`}>
        <motion.div
          className="friend-idle"
          animate={{ y: [0, -5, 0], rotate: [0, index % 2 ? 1 : -1, 0] }}
          transition={{ duration: 3.2 + index * 0.3, repeat: Infinity, ease: "easeInOut", delay: index * 0.18 }}
        >
          <AvatarPortrait name={person.name} />
        </motion.div>
      </div>
      <div className={`friend-label friend-${index + 1}`}>
        <span className="friend-name">{person.name}</span>
      </div>
      <motion.div
        className={`speech-layer friend-${index + 1}`}
        initial={false}
        animate={{ opacity: showMessage ? 1 : 0, y: showMessage ? 0 : 7, scale: showMessage ? 1 : 0.92 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <span className={`speech-bubble ${showMessage ? "speech-visible" : ""} ${celebrate ? "speech-celebrate" : ""}`} aria-live="polite">
          {message}
        </span>
      </motion.div>
    </>
  );
}
