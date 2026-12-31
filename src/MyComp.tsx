import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
} from "remotion";

// 🎨 پالت رنگ روشن
const bgLight1 = "#fef3c7";
const bgLight2 = "#fdf2f8";
const purple = "#9333ea";
const cyan = "#0891b2";
const pink = "#ec4899";
const orange = "#f97316";
const textDark = "#1e293b";
const white = "#ffffff";
const fontFamily = "Vazirmatn, sans-serif";

/* ========== آیکون‌ها ========== */
const TargetIcon = ({ size = 180, color = purple, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 6px 20px ${color}80)`, transform: `rotate(${rotation}deg)` }}>
    <circle cx="50" cy="50" r="38" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="50" r="24" stroke={color} strokeWidth="3" opacity="0.7" />
    <circle cx="50" cy="50" r="10" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="50" r="4" fill={color} />
  </svg>
);

const ArrowIcon = ({ size = 80, color = pink, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 6px 20px ${color}80)`, transform: `rotate(${rotation}deg)` }}>
    <line x1="20" y1="50" x2="70" y2="50" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <polygon points="85,50 68,38 68,62" fill={color} />
    <line x1="30" y1="38" x2="30" y2="62" stroke={color} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const GrowthIcon = ({ size = 160, color = cyan }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 6px 20px ${color}80)` }}>
    <rect x="15" y="65" width="15" height="25" rx="3" fill={color} opacity="0.6" />
    <rect x="35" y="50" width="15" height="40" rx="3" fill={color} opacity="0.75" />
    <rect x="55" y="35" width="15" height="55" rx="3" fill={color} opacity="0.9" />
    <rect x="75" y="20" width="15" height="70" rx="3" fill={color} />
  </svg>
);

const BrainIcon = ({ size = 160, color = purple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 6px 20px ${color}80)` }}>
    <path d="M50 15 C35 15 25 25 25 38 C25 45 28 50 32 53 C28 58 26 63 27 68 C28 75 34 80 42 82 C46 83 50 83 50 83" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M50 15 C65 15 75 25 75 38 C75 45 72 50 68 53 C72 58 74 63 73 68 C72 75 66 80 58 82 C54 83 50 83 50 83" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M38 35 Q42 40 38 45" stroke={color} strokeWidth="2" fill="none" />
    <path d="M62 35 Q58 40 62 45" stroke={color} strokeWidth="2" fill="none" />
    <circle cx="50" cy="45" r="4" fill={color} />
  </svg>
);

const TrophyIcon = ({ size = 180, color = orange, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 6px 20px ${color}80)`, transform: `rotate(${rotation}deg)` }}>
    <path d="M30 20 H70 V45 C70 60 60 70 50 70 C40 70 30 60 30 45 Z" stroke={color} strokeWidth="3" fill="none" />
    <path d="M30 25 H15 C15 40 22 50 30 50" stroke={color} strokeWidth="3" fill="none" />
    <path d="M70 25 H85 C85 40 78 50 70 50" stroke={color} strokeWidth="3" fill="none" />
    <line x1="50" y1="70" x2="50" y2="85" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <rect x="35" y="85" width="30" height="5" rx="2" fill={color} />
    <path d="M50 28 L53 36 L62 36 L55 42 L58 50 L50 45 L42 50 L45 42 L38 36 L47 36 Z" fill={color} />
  </svg>
);

/* ========== ذرات انفجار ========== */
const BurstParticles = ({ x, y, frame }: { x: number; y: number; frame: number }) => {
  const particles = Array.from({ length: 20 }).map((_, i) => {
    const angle = (i / 20) * Math.PI * 2;
    const speed = 3 + (i % 3) * 2;
    const distance = frame * speed;
    const px = x + Math.cos(angle) * distance;
    const py = y + Math.sin(angle) * distance;
    const opacity = interpolate(frame, [0, 40], [1, 0], { extrapolateRight: "clamp" });
    const size = 4 + (i % 3) * 3;
    const color = i % 3 === 0 ? purple : i % 3 === 1 ? cyan : pink;
    return { px, py, opacity, size, color };
  });

  return (
    <>
      {particles.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: p.px, top: p.py, width: p.size, height: p.size, borderRadius: "50%", backgroundColor: p.color, opacity: p.opacity, boxShadow: `0 0 12px ${p.color}` }} />
      ))}
    </>
  );
};

/* ========== کامپوننت اصلی ========== */
export const MyComp = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: bgLight1, direction: "ltr", fontFamily }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, ${bgLight1} 0%, ${bgLight2} 70%)` }} />

      <Sequence from={0} durationInFrames={150}><Scene1 /></Sequence>
      <Sequence from={150} durationInFrames={150}><Scene2 /></Sequence>
      <Sequence from={300} durationInFrames={150}><Scene3 /></Sequence>
      <Sequence from={450} durationInFrames={150}><Scene4 /></Sequence>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۱: ظهور هدف + حرکت فلش (۰-۵ ثانیه) ========== */
const Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // هدف از دور ظاهر می‌شه
  const targetScale = spring({ frame: frame - 0, fps, config: { damping: 14 } });
  const targetOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  // فلش از کنار حرکت می‌کنه
  const arrowX = interpolate(frame, [30, 130], [100, 870], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const arrowOpacity = interpolate(frame, [25, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowRotate = interpolate(frame, [30, 130], [0, -5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      {/* هدف در مرکز */}
      <div style={{ position: "absolute", left: 750, top: 420, transform: `scale(${targetScale})`, opacity: targetOpacity }}>
        <TargetIcon size={280} color={purple} rotation={frame * 0.5} />
      </div>

      {/* فلش که به سمت هدف می‌ره */}
      <div style={{ position: "absolute", left: arrowX, top: 520, opacity: arrowOpacity, transform: `rotate(${arrowRotate}deg)` }}>
        <ArrowIcon size={100} color={pink} />
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۲: برخورد + انفجار (۵-۱۰ ثانیه) ========== */
const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const targetScale = spring({ frame: frame - 0, fps, config: { damping: 10 } });
  const pulse = 1 + 0.15 * Math.sin(frame * 0.3) * Math.exp(-frame * 0.02);
  const burstFrame = frame;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      {/* هدف در مرکز */}
      <div style={{ position: "absolute", left: 750, top: 420, transform: `scale(${targetScale * pulse})` }}>
        <TargetIcon size={280} color={purple} />
      </div>

      {/* انفجار ذرات از مرکز هدف */}
      <BurstParticles x={890} y={560} frame={burstFrame} />

      {/* متن کوتاه */}
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", opacity: interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ fontSize: 72, fontWeight: "bold", color: textDark }}>Hit the bullseye</div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۳: رشد از نقطه برخورد (۱۰-۱۵ ثانیه) ========== */
const Scene3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14 } });

  const bars = [
    { label: "Day 1", width: 120, delay: 10, color: purple },
    { label: "Month 1", width: 240, delay: 30, color: cyan },
    { label: "Month 6", width: 380, delay: 50, color: pink },
    { label: "Year 1", width: 520, delay: 70, color: orange },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80 }}>
      <div style={{ textAlign: "center", width: "100%" }}>
        <div style={{ fontSize: 60, fontWeight: "bold", color: textDark, marginBottom: 50, opacity: enter }}>Watch it grow</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
          {bars.map((bar, i) => {
            const w = interpolate(frame, [bar.delay, bar.delay + 35], [0, bar.width], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
            const barOpacity = interpolate(frame, [bar.delay, bar.delay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, opacity: barOpacity }}>
                <span style={{ color: textDark, fontSize: 32, width: 120 }}>{bar.label}</span>
                <div style={{ width: w, height: 30, backgroundColor: bar.color, borderRadius: 15, boxShadow: `0 4px 15px ${bar.color}60` }} />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۴: اتصال + پیروزی (۱۵-۲۰ ثانیه) ========== */
const Scene4 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 80 } });
  const lineProgress = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const pulse = 1 + 0.05 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      {/* آیکون مغز سمت چپ */}
      <div style={{ position: "absolute", left: 200, top: 400, transform: `scale(${enter})`, opacity: enter }}>
        <BrainIcon size={180} color={purple} />
      </div>

      {/* آیکون رشد وسط */}
      <div style={{ position: "absolute", left: 870, top: 400, transform: `scale(${enter})`, opacity: enter }}>
        <GrowthIcon size={180} color={cyan} />
      </div>

      {/* آیکون جام سمت راست */}
      <div style={{ position: "absolute", left: 1540, top: 400, transform: `scale(${enter * pulse})`, opacity: enter }}>
        <TrophyIcon size={180} color={orange} rotation={Math.sin(frame * 0.1) * 10} />
      </div>

      {/* خط اتصال مغز به رشد */}
      <div style={{ position: "absolute", left: 380, top: 490, width: 490 * lineProgress, height: 4, background: `linear-gradient(to right, ${purple}, ${cyan})`, borderRadius: 2, boxShadow: `0 0 15px ${purple}` }} />

      {/* خط اتصال رشد به جام */}
      <div style={{ position: "absolute", left: 1050, top: 490, width: 490 * lineProgress, height: 4, background: `linear-gradient(to right, ${cyan}, ${orange})`, borderRadius: 2, boxShadow: `0 0 15px ${cyan}` }} />

      {/* متن پایانی */}
      <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center", opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ fontSize: 80, fontWeight: "bold", color: textDark }}>Your journey</div>
        <div style={{ fontSize: 80, fontWeight: "bold", color: cyan, marginTop: 10 }}>starts now</div>
      </div>
    </AbsoluteFill>
  );
};