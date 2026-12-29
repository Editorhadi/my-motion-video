import {
  AbsoluteFill,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Easing,
} from "remotion";

const fontFamily = "Vazirmatn, sans-serif";
const white = "#f8fafc";
const purple = "#8b5cf6";
const lightPurple = "#c4b5fd";
const cyan = "#22d3ee";

/* ========== آیکون‌ها ========== */
const BrainIcon = ({ size = 110, color = purple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 20px ${color})` }}>
    <path d="M50 15 C35 15 25 25 25 38 C25 45 28 50 32 53 C28 58 26 63 27 68 C28 75 34 80 42 82 C46 83 50 83 50 83" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M50 15 C65 15 75 25 75 38 C75 45 72 50 68 53 C72 58 74 63 73 68 C72 75 66 80 58 82 C54 83 50 83 50 83" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M38 35 Q42 40 38 45" stroke={color} strokeWidth="2" fill="none" />
    <path d="M62 35 Q58 40 62 45" stroke={color} strokeWidth="2" fill="none" />
    <path d="M45 55 Q50 50 55 55" stroke={color} strokeWidth="2" fill="none" />
    <circle cx="50" cy="45" r="4" fill={color} />
  </svg>
);

const CodeIcon = ({ size = 110, color = cyan }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 20px ${color})` }}>
    <rect x="10" y="20" width="80" height="60" rx="8" stroke={color} strokeWidth="3" />
    <path d="M30 40 L20 50 L30 60" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M70 40 L80 50 L70 60" stroke={color} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="55" y1="35" x2="45" y2="65" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const GearIcon = ({ size = 110, color = purple, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 20px ${color})`, transform: `rotate(${rotation}deg)` }}>
    <circle cx="50" cy="50" r="15" stroke={color} strokeWidth="3" />
    <circle cx="50" cy="50" r="5" fill={color} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
      <rect key={angle} x="46" y="18" width="8" height="14" rx="2" fill={color} transform={`rotate(${angle} 50 50)`} />
    ))}
  </svg>
);

const VideoIcon = ({ size = 110, color = lightPurple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 20px ${color})` }}>
    <rect x="10" y="25" width="55" height="50" rx="6" stroke={color} strokeWidth="3" />
    <polygon points="65,40 90,28 90,72 65,60" fill={color} opacity="0.5" />
    <polygon points="25,42 25,58 40,50" fill={color} />
  </svg>
);

/* ========== ذرات نورانی ========== */
const Particles = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = Array.from({ length: 20 }).map((_, i) => {
    const seed = i * 137;
    const x = (seed * 97) % width;
    const baseY = (seed * 53) % height;
    const speed = 0.3 + (i % 4) * 0.2;
    const y = (baseY - frame * speed + height * 2) % height;
    const size = 2 + (i % 3) * 2;
    const opacity = 0.15 + (i % 3) * 0.1;
    const twinkle = 0.5 + 0.5 * Math.sin(frame * 0.1 + i);
    return { x, y, size, opacity: opacity * twinkle };
  });

  return (
    <AbsoluteFill>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: lightPurple,
            opacity: p.opacity,
            boxShadow: `0 0 12px ${lightPurple}`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

/* ========== گوشه‌های تزئینی ========== */
const CornerDecor = () => {
  const frame = useCurrentFrame();
  const cornerSize = interpolate(frame, [0, 40], [0, 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  const corners = [
    { top: 30, left: 30, borderTop: true, borderLeft: true },
    { top: 30, right: 30, borderTop: true, borderRight: true },
    { bottom: 30, left: 30, borderBottom: true, borderLeft: true },
    { bottom: 30, right: 30, borderBottom: true, borderRight: true },
  ];

  return (
    <>
      {corners.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            ...(c.top !== undefined && { top: c.top }),
            ...(c.bottom !== undefined && { bottom: c.bottom }),
            ...(c.left !== undefined && { left: c.left }),
            ...(c.right !== undefined && { right: c.right }),
            width: c.borderTop || c.borderBottom ? cornerSize : 4,
            height: c.borderLeft || c.borderRight ? cornerSize : 4,
            borderTop: c.borderTop ? `4px solid ${purple}` : "none",
            borderBottom: c.borderBottom ? `4px solid ${purple}` : "none",
            borderLeft: c.borderLeft ? `4px solid ${purple}` : "none",
            borderRight: c.borderRight ? `4px solid ${purple}` : "none",
            opacity,
            boxShadow: `0 0 15px ${purple}60`,
          }}
        />
      ))}
    </>
  );
};

/* ========== زیرنویس پویا ========== */
const Subtitles = () => {
  const frame = useCurrentFrame();

  const lines = [
    { text: "هوش مصنوعی چیه؟", start: 0, end: 55 },
    { text: "یه مغز دیجیتال که از داده‌ها یاد می‌گیره", start: 55, end: 115 },
    { text: "الگوها رو پیدا می‌کنه و پیش‌بینی می‌کنه", start: 115, end: 165 },
    { text: "آینده از همین‌جا شروع می‌شه!", start: 165, end: 210 },
  ];

  const current = lines.find((l) => frame >= l.start && frame < l.end);
  if (!current) return null;

  const localFrame = frame - current.start;
  const duration = current.end - current.start;
  const fadeIn = interpolate(localFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(localFrame, [duration - 15, duration], [1, 0], { extrapolateLeft: "clamp" });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(localFrame, [0, 15], [20, 0], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 70,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          fontSize: 46,
          fontWeight: "bold",
          color: white,
          textAlign: "center",
          padding: "18px 40px",
          backgroundColor: "rgba(10,6,32,0.7)",
          borderRadius: 18,
          textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          border: `2px solid ${purple}80`,
          backdropFilter: "blur(10px)",
          direction: "rtl",
          fontFamily,
        }}
      >
        {current.text}
      </div>
    </div>
  );
};

/* ========== کامپوننت اصلی ========== */
export const MyComp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const rightEnter = spring({ frame: frame - 15, fps, config: { damping: 14, stiffness: 100 } });
  const spin = interpolate(frame, [0, 210], [0, 360], { extrapolateRight: "clamp" });
  const lineWidth = interpolate(frame, [30, 80], [0, 300], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ direction: "rtl", fontFamily }}>
      {/* لایه ۱: ویدیوی خارجی */}
      <OffthreadVideo
        src={staticFile("my-video.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* لایه ۲: گرادیانت ملایم پایین */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(to top, rgba(10,6,32,0.85) 0%, rgba(10,6,32,0.3) 35%, rgba(10,6,32,0) 65%)",
        }}
      />

      {/* لایه ۳: ذرات نورانی */}
      <Particles />

      {/* لایه ۴: گوشه‌های تزئینی */}
      <CornerDecor />

      {/* لایه ۵: آیکون‌های سمت چپ (بالا و پایین) */}
      <div
        style={{
          position: "absolute",
          left: "6%",
          top: "30%",
          transform: `translateY(-50%) scale(${leftEnter})`,
          opacity: leftEnter,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <BrainIcon size={100} color={purple} />
        <div style={{ fontSize: 22, color: lightPurple, fontWeight: "bold", textShadow: "0 2px 15px rgba(0,0,0,0.8)" }}>
          یادگیری
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: "6%",
          top: "68%",
          transform: `translateY(-50%) scale(${leftEnter})`,
          opacity: leftEnter,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <CodeIcon size={100} color={cyan} />
        <div style={{ fontSize: 22, color: cyan, fontWeight: "bold", textShadow: "0 2px 15px rgba(0,0,0,0.8)" }}>
          کد
        </div>
      </div>

      {/* لایه ۶: آیکون‌های سمت راست (بالا و پایین) */}
      <div
        style={{
          position: "absolute",
          right: "6%",
          top: "30%",
          transform: `translateY(-50%) scale(${rightEnter})`,
          opacity: rightEnter,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <GearIcon size={100} color={purple} rotation={spin} />
        <div style={{ fontSize: 22, color: lightPurple, fontWeight: "bold", textShadow: "0 2px 15px rgba(0,0,0,0.8)" }}>
          پردازش
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: "6%",
          top: "68%",
          transform: `translateY(-50%) scale(${rightEnter})`,
          opacity: rightEnter,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <VideoIcon size={100} color={lightPurple} />
        <div style={{ fontSize: 22, color: lightPurple, fontWeight: "bold", textShadow: "0 2px 15px rgba(0,0,0,0.8)" }}>
          خروجی
        </div>
      </div>

      {/* لایه ۷: خطوط اتصال افقی (از آیکون‌ها به سمت مرکز) */}
      <div
        style={{
          position: "absolute",
          left: "15%",
          top: "48%",
          width: lineWidth,
          height: 3,
          background: `linear-gradient(to right, ${purple}, transparent)`,
          boxShadow: `0 0 15px ${purple}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "15%",
          top: "48%",
          width: lineWidth,
          height: 3,
          background: `linear-gradient(to left, ${cyan}, transparent)`,
          boxShadow: `0 0 15px ${cyan}`,
        }}
      />

      {/* لایه ۸: زیرنویس پویا */}
      <Subtitles />
    </AbsoluteFill>
  );
};