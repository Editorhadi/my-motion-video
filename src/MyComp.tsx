import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from "remotion";

const bgDark = "#0a0620";
const bgPurple = "#1a0b3d";
const purple = "#8b5cf6";
const lightPurple = "#c4b5fd";
const white = "#f8fafc";
const cyan = "#22d3ee";
const fontFamily = "Vazirmatn, sans-serif";

/* ========== آیکون‌های SVG ========== */
const TargetIcon = ({ size = 140, color = purple, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})`, transform: `rotate(${rotation}deg)` }}>
    <circle cx="50" cy="50" r="35" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="50" r="22" stroke={color} strokeWidth="3" opacity="0.7" />
    <circle cx="50" cy="50" r="10" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="50" r="4" fill={color} />
    <line x1="50" y1="50" x2="85" y2="15" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <polygon points="85,15 75,18 82,25" fill={color} />
  </svg>
);

const GrowthIcon = ({ size = 140, color = cyan }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})` }}>
    <rect x="15" y="65" width="15" height="25" rx="3" fill={color} opacity="0.6" />
    <rect x="35" y="50" width="15" height="40" rx="3" fill={color} opacity="0.75" />
    <rect x="55" y="35" width="15" height="55" rx="3" fill={color} opacity="0.9" />
    <rect x="75" y="20" width="15" height="70" rx="3" fill={color} />
    <path d="M15 55 L35 40 L55 25 L75 10" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
    <polygon points="75,10 65,12 72,20" fill={color} />
  </svg>
);

const StrengthIcon = ({ size = 140, color = purple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})` }}>
    <circle cx="50" cy="25" r="12" stroke={color} strokeWidth="3" />
    <path d="M35 45 Q50 55 65 45" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M30 45 L20 75 L35 75 L45 55" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M70 45 L80 75 L65 75 L55 55" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="50" y1="55" x2="50" y2="85" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const TrophyIcon = ({ size = 140, color = cyan, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})`, transform: `rotate(${rotation}deg)` }}>
    <path d="M30 20 H70 V45 C70 60 60 70 50 70 C40 70 30 60 30 45 Z" stroke={color} strokeWidth="3" fill="none" />
    <path d="M30 25 H15 C15 40 22 50 30 50" stroke={color} strokeWidth="3" fill="none" />
    <path d="M70 25 H85 C85 40 78 50 70 50" stroke={color} strokeWidth="3" fill="none" />
    <line x1="50" y1="70" x2="50" y2="85" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <rect x="35" y="85" width="30" height="5" rx="2" fill={color} />
    <path d="M50 28 L53 36 L62 36 L55 42 L58 50 L50 45 L42 50 L45 42 L38 36 L47 36 Z" fill={color} />
  </svg>
);

const BrainIcon = ({ size = 140, color = purple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})` }}>
    <path d="M50 15 C35 15 25 25 25 38 C25 45 28 50 32 53 C28 58 26 63 27 68 C28 75 34 80 42 82 C46 83 50 83 50 83" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M50 15 C65 15 75 25 75 38 C75 45 72 50 68 53 C72 58 74 63 73 68 C72 75 66 80 58 82 C54 83 50 83 50 83" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M38 35 Q42 40 38 45" stroke={color} strokeWidth="2" fill="none" />
    <path d="M62 35 Q58 40 62 45" stroke={color} strokeWidth="2" fill="none" />
    <path d="M45 55 Q50 50 55 55" stroke={color} strokeWidth="2" fill="none" />
    <circle cx="50" cy="45" r="4" fill={color} />
  </svg>
);

const CodeIcon = ({ size = 140, color = cyan }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})` }}>
    <rect x="10" y="20" width="80" height="60" rx="8" stroke={color} strokeWidth="3" />
    <path d="M30 40 L20 50 L30 60" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M70 40 L80 50 L70 60" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="55" y1="35" x2="45" y2="65" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const GearIcon = ({ size = 140, color = purple, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})`, transform: `rotate(${rotation}deg)` }}>
    <circle cx="50" cy="50" r="15" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="50" r="5" fill={color} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <rect key={angle} x="46" y="18" width="8" height="14" rx="2" fill={color} transform={`rotate(${angle} 50 50)`} />
    ))}
  </svg>
);

const VideoIcon = ({ size = 140, color = lightPurple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 25px ${color})` }}>
    <rect x="10" y="25" width="55" height="50" rx="6" stroke={color} strokeWidth="3" />
    <polygon points="65,40 90,28 90,72 65,60" fill={color} opacity="0.5" />
    <polygon points="25,42 25,58 40,50" fill={color} />
  </svg>
);

/* ========== ذرات ========== */
const Particles = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = Array.from({ length: 40 }).map((_, i) => {
    const seed = i * 137;
    const x = (seed * 97) % width;
    const baseY = (seed * 53) % height;
    const speed = 0.2 + (i % 5) * 0.2;
    const y = (baseY - frame * speed + height * 2) % height;
    const size = 2 + (i % 4) * 2;
    const opacity = 0.1 + (i % 3) * 0.1;
    const twinkle = 0.5 + 0.5 * Math.sin(frame * 0.1 + i);
    return { x, y, size, opacity: opacity * twinkle };
  });

  return (
    <AbsoluteFill>
      {particles.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: p.size, height: p.size, borderRadius: "50%", backgroundColor: lightPurple, opacity: p.opacity, boxShadow: `0 0 12px ${lightPurple}` }} />
      ))}
    </AbsoluteFill>
  );
};

/* ========== گوشه‌های تزئینی ========== */
const CornerDecor = () => {
  const frame = useCurrentFrame();
  const size = interpolate(frame, [0, 40], [0, 70], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  const corners = [
    { top: 25, left: 25, borderTop: true, borderLeft: true },
    { top: 25, right: 25, borderTop: true, borderRight: true },
    { bottom: 25, left: 25, borderBottom: true, borderLeft: true },
    { bottom: 25, right: 25, borderBottom: true, borderRight: true },
  ];

  return (
    <>
      {corners.map((c, i) => (
        <div key={i} style={{ position: "absolute", ...(c.top !== undefined && { top: c.top }), ...(c.bottom !== undefined && { bottom: c.bottom }), ...(c.left !== undefined && { left: c.left }), ...(c.right !== undefined && { right: c.right }), width: c.borderTop || c.borderBottom ? size : 3, height: c.borderLeft || c.borderRight ? size : 3, borderTop: c.borderTop ? `3px solid ${purple}` : "none", borderBottom: c.borderBottom ? `3px solid ${purple}` : "none", borderLeft: c.borderLeft ? `3px solid ${purple}` : "none", borderRight: c.borderRight ? `3px solid ${purple}` : "none", opacity, boxShadow: `0 0 15px ${purple}60` }} />
      ))}
    </>
  );
};

/* ========== کامپوننت اصلی ========== */
export const MyComp = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: bgDark, direction: "ltr", fontFamily }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, ${bgPurple} 0%, ${bgDark} 70%)` }} />
      <Particles />
      <CornerDecor />

      <Sequence from={0} durationInFrames={135}><Scene1 /></Sequence>
      <Sequence from={135} durationInFrames={135}><Scene2 /></Sequence>
      <Sequence from={270} durationInFrames={135}><Scene3 /></Sequence>
      <Sequence from={405} durationInFrames={135}><Scene4 /></Sequence>
      <Sequence from={540} durationInFrames={135}><Scene5 /></Sequence>
      <Sequence from={675} durationInFrames={135}><Scene6 /></Sequence>
      <Sequence from={810} durationInFrames={135}><Scene7 /></Sequence>
      <Sequence from={945} durationInFrames={135}><Scene8 /></Sequence>
      <Sequence from={1080} durationInFrames={135}><Scene9 /></Sequence>
      <Sequence from={1215} durationInFrames={135}><Scene10 /></Sequence>

      <Transitions />
    </AbsoluteFill>
  );
};

/* ========== صحنه ۱: تیتر ========== */
const Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const lineWidth = interpolate(frame, [20, 55], [0, 400], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ transform: `translateY(${(1 - enter) * 80}px)`, opacity: enter, textAlign: "center" }}>
        <div style={{ fontSize: 100, fontWeight: "bold", color: white, lineHeight: 1.3 }}>Personal growth</div>
        <div style={{ fontSize: 100, fontWeight: "bold", color: purple, lineHeight: 1.3, textShadow: `0 0 40px ${purple}80` }}>is a journey</div>
        <div style={{ fontSize: 60, color: lightPurple, marginTop: 30 }}>not a destination</div>
        <div style={{ height: 4, width: lineWidth, backgroundColor: lightPurple, margin: "40px auto 0", borderRadius: 2, boxShadow: `0 0 20px ${lightPurple}` }} />
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۲: هدف ========== */
const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = 1 + 0.06 * Math.sin(frame * 0.15);
  const rotate = interpolate(frame, [0, 135], [0, 360], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ transform: `scale(${enter * pulse})`, opacity: enter, marginBottom: 40, display: "flex", justifyContent: "center" }}>
          <TargetIcon size={200} color={purple} rotation={rotate} />
        </div>
        <div style={{ fontSize: 60, fontWeight: "bold", color: white, lineHeight: 1.6, opacity: enter }}>Know your goal</div>
        <div style={{ fontSize: 44, color: lightPurple, marginTop: 20, opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Like, really know where you wanna go
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۳: رشد ========== */
const Scene3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const float = Math.sin(frame * 0.1) * 10;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ transform: `translateY(${float}px) scale(${enter})`, opacity: enter, marginBottom: 40, display: "flex", justifyContent: "center" }}>
          <GrowthIcon size={200} color={cyan} />
        </div>
        <div style={{ fontSize: 60, fontWeight: "bold", color: white, lineHeight: 1.6, opacity: enter }}>Small daily habits</div>
        <div style={{ fontSize: 44, color: lightPurple, marginTop: 20, opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          1% better every day = 37x in a year
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۴: نمودار ========== */
const Scene4 = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const bars = [
    { label: "Day 1", width: 120, delay: 15, color: lightPurple },
    { label: "Month 1", width: 240, delay: 40, color: purple },
    { label: "Month 6", width: 380, delay: 65, color: cyan },
    { label: "Year 1", width: 520, delay: 90, color: "#a78bfa" },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeIn * fadeOut }}>
      <div style={{ textAlign: "center", width: "100%" }}>
        <div style={{ fontSize: 60, fontWeight: "bold", color: white, marginBottom: 50 }}>Watch it grow</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
          {bars.map((bar, i) => {
            const w = interpolate(frame, [bar.delay, bar.delay + 40], [0, bar.width], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
            const barOpacity = interpolate(frame, [bar.delay, bar.delay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, opacity: barOpacity }}>
                <span style={{ color: lightPurple, fontSize: 32, width: 120 }}>{bar.label}</span>
                <div style={{ width: w, height: 28, backgroundColor: bar.color, borderRadius: 14, boxShadow: `0 0 20px ${bar.color}60` }} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۵: تلاش ========== */
const Scene5 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = 1 + 0.08 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ transform: `scale(${enter * pulse})`, opacity: enter, marginBottom: 40, display: "flex", justifyContent: "center" }}>
          <StrengthIcon size={200} color={purple} />
        </div>
        <div style={{ fontSize: 60, fontWeight: "bold", color: white, lineHeight: 1.6, opacity: enter }}>Failures are part of the journey</div>
        <div style={{ fontSize: 44, color: lightPurple, marginTop: 20, opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Nobody learned to walk without falling
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۶: موفقیت ========== */
const Scene6 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 80 } });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rotate = interpolate(frame, [0, 135], [-10, 10], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ transform: `scale(${enter}) rotate(${rotate}deg)`, opacity: enter, marginBottom: 40, display: "flex", justifyContent: "center" }}>
          <TrophyIcon size={200} color={cyan} rotation={rotate} />
        </div>
        <div style={{ fontSize: 60, fontWeight: "bold", color: white, lineHeight: 1.6, opacity: enter }}>Big wins come from small steps</div>
        <div style={{ fontSize: 44, color: lightPurple, marginTop: 20, opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Consistency beats intensity
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۷: مغز ========== */
const Scene7 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = 1 + 0.06 * Math.sin(frame * 0.15);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ transform: `scale(${enter * pulse})`, opacity: enter, marginBottom: 40, display: "flex", justifyContent: "center" }}>
          <BrainIcon size={200} color={purple} />
        </div>
        <div style={{ fontSize: 60, fontWeight: "bold", color: white, lineHeight: 1.6, opacity: enter }}>Train your mind</div>
        <div style={{ fontSize: 44, color: lightPurple, marginTop: 20, opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Growth starts from within
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۸: شروع ========== */
const Scene8 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center", transform: `translateY(${(1 - enter) * 60}px)`, opacity: enter }}>
        <div style={{ fontSize: 80, fontWeight: "bold", color: white, lineHeight: 1.4 }}>Start today</div>
        <div style={{ fontSize: 50, color: lightPurple, marginTop: 30, lineHeight: 1.6 }}>
          Your future depends on
          <br />
          <span style={{ color: purple }}>today's decision</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۹: پایان ========== */
const Scene9 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 80 } });
  const lineWidth = interpolate(frame, [30, 70], [0, 350], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const fadeOut = interpolate(frame, [115, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center", transform: `scale(${0.8 + enter * 0.2})`, opacity: enter }}>
        <div style={{ fontSize: 80, fontWeight: "bold", color: white, lineHeight: 1.5 }}>The world is</div>
        <div style={{ fontSize: 80, fontWeight: "bold", color: purple, lineHeight: 1.5, textShadow: `0 0 40px ${purple}80` }}>moving forward</div>
        <div style={{ fontSize: 56, color: lightPurple, marginTop: 20, lineHeight: 1.5 }}>so don't get left behind!</div>
        <div style={{ height: 4, width: lineWidth, backgroundColor: purple, margin: "40px auto 0", borderRadius: 2, boxShadow: `0 0 20px ${purple}` }} />
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۱۰: CTA ========== */
const Scene10 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80 }}>
      <div style={{ textAlign: "center", transform: `scale(${enter})`, opacity: enter }}>
        <div style={{ fontSize: 80, fontWeight: "bold", color: white, lineHeight: 1.5 }}>Your journey</div>
        <div style={{ fontSize: 80, fontWeight: "bold", color: cyan, lineHeight: 1.5, textShadow: `0 0 40px ${cyan}80` }}>starts now</div>
        <div style={{ fontSize: 50, color: lightPurple, marginTop: 30 }}>Make it count.</div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== گذارها ========== */
const Transitions = () => {
  const frame = useCurrentFrame();
  const flashes = [115, 250, 385, 520, 655, 790, 925, 1060, 1195];
  let flash = 0;
  for (const f of flashes) {
    const v = interpolate(frame, [f - 12, f, f + 12], [0, 0.3, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    flash = Math.max(flash, v);
  }
  if (flash <= 0.001) return null;
  return <AbsoluteFill style={{ backgroundColor: lightPurple, opacity: flash, pointerEvents: "none" }} />;
};