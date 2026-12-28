import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Easing,
  Audio,
} from "remotion";

const bgDark = "#0a0620";
const bgPurple = "#1a0b3d";
const purple = "#8b5cf6";
const lightPurple = "#c4b5fd";
const white = "#f8fafc";
const cyan = "#22d3ee";
const fontFamily = "Vazirmatn, sans-serif";

const whooshUrl = "https://sfxmint.com/dl/short-video-whoosh-01.mp3";
const dingUrl = "https://sfxmint.com/dl/short-video-ding-01.mp3";
const riserUrl = "https://sfxmint.com/dl/transition-riser-01.mp3";

/* ========== آیکون‌های SVG حرفه‌ای ========== */
const BrainIcon = ({ size = 180, color = purple }: { size?: number; color?: string }) => (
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

const DataIcon = ({ size = 90, color = cyan }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 20px ${color})` }}>
    <rect x="15" y="55" width="18" height="30" rx="3" fill={color} opacity="0.7" />
    <rect x="41" y="35" width="18" height="50" rx="3" fill={color} opacity="0.85" />
    <rect x="67" y="20" width="18" height="65" rx="3" fill={color} />
  </svg>
);

const ChatIcon = ({ size = 90, color = lightPurple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 20px ${color})` }}>
    <path d="M15 20 H85 V70 H40 L25 85 V70 H15 Z" stroke={color} strokeWidth="3" fill="none" strokeLinejoin="round" />
    <circle cx="35" cy="45" r="4" fill={color} />
    <circle cx="50" cy="45" r="4" fill={color} />
    <circle cx="65" cy="45" r="4" fill={color} />
  </svg>
);

const PaintIcon = ({ size = 90, color = purple }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 0 20px ${color})` }}>
    <path d="M50 15 C30 15 18 30 18 48 C18 68 30 80 50 80 C58 80 65 75 65 67 C65 60 60 57 55 57 H48 C44 57 40 53 40 48 C40 42 45 38 52 38 H58 C62 38 65 35 65 30 C65 22 58 15 50 15 Z" stroke={color} strokeWidth="3" fill="none" />
    <circle cx="35" cy="40" r="5" fill={color} />
    <circle cx="50" cy="30" r="5" fill={color} />
    <circle cx="30" cy="58" r="5" fill={color} />
  </svg>
);

/* ========== کامپوننت اصلی ========== */
export const MyComp = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: bgDark, direction: "rtl", fontFamily }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, ${bgPurple} 0%, ${bgDark} 70%)` }} />
      <Particles />

      {/* صداها */}
      <Sequence from={10} durationInFrames={30}>
        <Audio src={dingUrl} volume={0.4} />
      </Sequence>
      <Sequence from={150} durationInFrames={30}>
        <Audio src={whooshUrl} volume={0.3} />
      </Sequence>
      <Sequence from={300} durationInFrames={30}>
        <Audio src={whooshUrl} volume={0.3} />
      </Sequence>
      <Sequence from={450} durationInFrames={30}>
        <Audio src={riserUrl} volume={0.3} />
      </Sequence>
      <Sequence from={600} durationInFrames={30}>
        <Audio src={whooshUrl} volume={0.3} />
      </Sequence>
      <Sequence from={780} durationInFrames={30}>
        <Audio src={riserUrl} volume={0.3} />
      </Sequence>
      <Sequence from={930} durationInFrames={30}>
        <Audio src={dingUrl} volume={0.4} />
      </Sequence>

      {/* صحنه‌ها */}
      <Sequence from={0} durationInFrames={150}><Scene1 /></Sequence>
      <Sequence from={150} durationInFrames={150}><Scene2 /></Sequence>
      <Sequence from={300} durationInFrames={150}><Scene3 /></Sequence>
      <Sequence from={450} durationInFrames={150}><Scene4 /></Sequence>
      <Sequence from={600} durationInFrames={180}><Scene5 /></Sequence>
      <Sequence from={780} durationInFrames={150}><Scene6 /></Sequence>
      <Sequence from={930} durationInFrames={120}><Scene7 /></Sequence>

      <Transitions />
    </AbsoluteFill>
  );
};

/* ========== ذرات ========== */
const Particles = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = Array.from({ length: 30 }).map((_, i) => {
    const seed = i * 137;
    const x = (seed * 97) % width;
    const baseY = (seed * 53) % height;
    const speed = 0.3 + (i % 5) * 0.2;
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

/* ========== صحنه ۱: تیتر ========== */
const Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const lineWidth = interpolate(frame, [15, 45], [0, 380], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ transform: `translateY(${(1 - enter) * 80}px)`, opacity: enter, textAlign: "center" }}>
        <div style={{ fontSize: 88, fontWeight: "bold", color: white, lineHeight: 1.4 }}>آینده از همین‌جا</div>
        <div style={{ fontSize: 88, fontWeight: "bold", color: purple, lineHeight: 1.4, textShadow: `0 0 40px ${purple}80` }}>شروع می‌شه</div>
        <div style={{ height: 4, width: lineWidth, backgroundColor: lightPurple, margin: "40px auto 0", borderRadius: 2, boxShadow: `0 0 20px ${lightPurple}` }} />
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۲: هوش مصنوعی چیه ========== */
const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = 1 + 0.06 * Math.sin(frame * 0.15);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ transform: `scale(${enter * pulse})`, opacity: enter, marginBottom: 40, display: "flex", justifyContent: "center" }}>
          <BrainIcon size={200} color={purple} />
        </div>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, lineHeight: 1.7, opacity: enter }}>هوش مصنوعی چیه؟</div>
        <div style={{ fontSize: 44, color: lightPurple, lineHeight: 1.8, marginTop: 20, opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          یه مغز دیجیتال که
          <br />
          از <span style={{ color: cyan }}>داده‌ها</span> یاد می‌گیره
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۳: چطور یاد می‌گیره ========== */
const Scene3 = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const bars = [
    { label: "داده", width: 200, delay: 15, color: lightPurple },
    { label: "یادگیری", width: 330, delay: 45, color: purple },
    { label: "پیش‌بینی", width: 450, delay: 75, color: cyan },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeIn * fadeOut }}>
      <div style={{ textAlign: "center", width: "100%" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 50 }}>چطور یاد می‌گیره؟</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-end" }}>
          {bars.map((bar, i) => {
            const w = interpolate(frame, [bar.delay, bar.delay + 40], [0, bar.width], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
            const barOpacity = interpolate(frame, [bar.delay, bar.delay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, opacity: barOpacity }}>
                <span style={{ color: lightPurple, fontSize: 32 }}>{bar.label}</span>
                <div style={{ width: w, height: 26, backgroundColor: bar.color, borderRadius: 13, boxShadow: `0 0 20px ${bar.color}60` }} />
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 38, color: "#a5b4fc", marginTop: 40, opacity: interpolate(frame, [100, 125], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          هرچی داده بیشتر، یادگیری بهتر
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۴: کد → موشن ========== */
const Scene4 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spin = interpolate(frame, [0, 150], [0, 360], { extrapolateRight: "clamp" });
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeIn * fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 50, opacity: enter }}>کد بنویس، موشن بگیر!</div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 30, opacity: enter }}>
          <CodeIcon size={130} color={cyan} />
          <span style={{ fontSize: 50, color: purple }}>→</span>
          <GearIcon size={130} color={purple} rotation={spin} />
          <span style={{ fontSize: 50, color: purple }}>→</span>
          <VideoIcon size={130} color={lightPurple} />
        </div>
        <div style={{ fontSize: 40, color: lightPurple, marginTop: 50, lineHeight: 1.8, opacity: interpolate(frame, [50, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          با <span style={{ color: cyan }}>GitHub</span> و <span style={{ color: purple }}>Remotion</span>
          <br />
          کدت به ویدیو تبدیل می‌شه
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۵: کاربردها ========== */
const Scene5 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [160, 180], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const items = [
    { Icon: PaintIcon, label: "تولید محتوا", delay: 15, color: purple },
    { Icon: DataIcon, label: "تحلیل داده", delay: 45, color: cyan },
    { Icon: ChatIcon, label: "چت‌بات", delay: 75, color: lightPurple },
    { Icon: VideoIcon, label: "ساخت ویدیو", delay: 105, color: purple },
  ];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 60, opacity: fadeIn * fadeOut }}>
      <div style={{ textAlign: "center", width: "100%" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 50 }}>کاربردهای هوش مصنوعی</div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 30 }}>
          {items.map((item, i) => {
            const s = spring({ frame: frame - item.delay, fps, config: { damping: 12 } });
            const IconComponent = item.Icon;
            return (
              <div key={i} style={{ width: 340, padding: "30px 20px", backgroundColor: `${item.color}15`, border: `2px solid ${item.color}60`, borderRadius: 24, transform: `scale(${s})`, opacity: s, boxShadow: `0 0 30px ${item.color}40`, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ marginBottom: 10 }}><IconComponent size={90} color={item.color} /></div>
                <div style={{ fontSize: 32, color: white }}>{item.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۶: چرا مهمه ========== */
const Scene6 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const words = ["سرعت", "دقت", "خلاقیت"];

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 40, opacity: enter }}>چرا مهمه؟</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 25 }}>
          {words.map((w, i) => {
            const s = spring({ frame: frame - i * 25, fps, config: { damping: 12 } });
            return (
              <div key={i} style={{ fontSize: 68, fontWeight: "bold", color: i === 1 ? cyan : i === 2 ? purple : lightPurple, transform: `scale(${s})`, opacity: s, textShadow: `0 0 30px ${i === 1 ? cyan : i === 2 ? purple : lightPurple}80` }}>
                {w}
              </div>
            );
          })}
        </div>
        <div style={{ fontSize: 40, color: lightPurple, marginTop: 40, opacity: interpolate(frame, [90, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          هوش مصنوعی آینده رو می‌سازه
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۷: پایان ========== */
const Scene7 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 80 } });
  const lineWidth = interpolate(frame, [30, 70], [0, 300], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80 }}>
      <div style={{ textAlign: "center", transform: `scale(${0.8 + enter * 0.2})`, opacity: enter }}>
        <div style={{ fontSize: 78, fontWeight: "bold", color: white, lineHeight: 1.5 }}>دنیا در حال</div>
        <div style={{ fontSize: 78, fontWeight: "bold", color: purple, lineHeight: 1.5, textShadow: `0 0 40px ${purple}80` }}>پیشرفته</div>
        <div style={{ fontSize: 56, color: lightPurple, marginTop: 20, lineHeight: 1.5 }}>پس جا نمون!</div>
        <div style={{ height: 4, width: lineWidth, backgroundColor: purple, margin: "40px auto 0", borderRadius: 2, boxShadow: `0 0 20px ${purple}` }} />
      </div>
    </AbsoluteFill>
  );
};

/* ========== گذارها ========== */
const Transitions = () => {
  const frame = useCurrentFrame();
  const flashes = [130, 280, 430, 580, 760, 910];
  let flash = 0;
  for (const f of flashes) {
    const v = interpolate(frame, [f - 12, f, f + 12], [0, 0.3, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    flash = Math.max(flash, v);
  }
  if (flash <= 0.001) return null;
  return <AbsoluteFill style={{ backgroundColor: lightPurple, opacity: flash, pointerEvents: "none" }} />;
};