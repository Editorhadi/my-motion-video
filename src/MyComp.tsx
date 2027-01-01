import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

const purple = "#9333ea";
const cyan = "#0891b2";
const pink = "#ec4899";
const orange = "#f97316";
const textDark = "#1e293b";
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

const ArrowIcon = ({ size = 100, color = pink, rotation = 0 }: { size?: number; color?: string; rotation?: number }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" style={{ filter: `drop-shadow(0 6px 20px ${color}80)`, transform: `rotate(${rotation}deg)` }}>
    <line x1="15" y1="50" x2="65" y2="50" stroke={color} strokeWidth="6" strokeLinecap="round" />
    <polygon points="85,50 65,35 65,65" fill={color} />
    <line x1="25" y1="36" x2="25" y2="64" stroke={color} strokeWidth="4" strokeLinecap="round" />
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

/* ========== کامپوننت اصلی — حرکت دوربین ========== */
export const MyComp = () => {
  const frame = useCurrentFrame();

  // ===== حرکت دوربین: از صحنه ۱ به ۲ به ۳ به ۴ =====
  // هر صحنه ۱۹۲۰ پیکسل عرض داره، کل بوم ۴×۱۹۲۰ = ۷۶۸۰ پیکسل
  // دوربین از ۰ به -۱۹۲۰ به -۳۸۴۰ به -۵۷۶۰ حرکت می‌کنه
  const cameraX = interpolate(
    frame,
    [0, 150, 180, 300, 330, 450, 480, 600],
    [0, 0, -1920, -1920, -3840, -3840, -5760, -5760],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
  );

  // ===== پس‌زمینه متغیر نرم =====
  const bgColor = interpolateColors(
    frame,
    [0, 150, 180, 300, 330, 450, 480, 600],
    ["#fef3c7", "#fef3c7", "#dbeafe", "#dbeafe", "#ede9fe", "#ede9fe", "#ffedd5", "#ffedd5"]
  );

  // ===== انیمیشن‌های هر صحنه (بر اساس فریم مطلق) =====
  // صحنه ۱: ۰-۱۵۰
  const targetScale = spring({ frame, fps: 30, config: { damping: 10, stiffness: 200 } });
  const arrowX = interpolate(frame, [30, 90], [0, 700], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const arrowOpacity = interpolate(frame, [25, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowFadeOut = interpolate(frame, [100, 120], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // صحنه ۲: ۱۵۰-۳۰۰ (نمودار)
  const bar1 = interpolate(frame, [160, 180], [0, 150], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const bar2 = interpolate(frame, [180, 200], [0, 280], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const bar3 = interpolate(frame, [200, 220], [0, 420], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const bar4 = interpolate(frame, [220, 240], [0, 560], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  // صحنه ۳: ۳۰۰-۴۵۰ (مغز + خط)
  const lineProgress = interpolate(frame, [320, 360], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const brainScale = spring({ frame: frame - 360, fps: 30, config: { damping: 10, stiffness: 200 } });

  // صحنه ۴: ۴۵۰-۶۰۰ (جام)
  const trophyScale = spring({ frame: frame - 480, fps: 30, config: { damping: 10, stiffness: 180 } });
  const trophyRotate = Math.sin(frame * 0.15) * 10;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, direction: "ltr", fontFamily, overflow: "hidden" }}>
      {/* گرادیانت ملایم */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, transparent 0%, ${bgColor} 70%)`, opacity: 0.5 }} />

      {/* ===== بوم بزرگ که دوربین روش حرکت می‌کنه ===== */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 7680, height: 1080, transform: `translateX(${cameraX}px)` }}>

        {/* ===== صحنه ۱: هدف + فلش (۰ تا ۱۹۲۰) ===== */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
          <div style={{ position: "absolute", left: 760, top: 380, transform: `scale(${targetScale})` }}>
            <TargetIcon size={300} color={purple} rotation={frame * 0.5} />
          </div>
          <div style={{ position: "absolute", left: 150 + arrowX, top: 500, opacity: arrowOpacity * arrowFadeOut }}>
            <ArrowIcon size={120} color={pink} />
          </div>
          <div style={{ position: "absolute", bottom: 100, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontSize: 64, fontWeight: "bold", color: textDark }}>Aim for the target</div>
          </div>
        </div>

        {/* ===== صحنه ۲: نمودار رشد (۱۹۲۰ تا ۳۸۴۰) ===== */}
        <div style={{ position: "absolute", left: 1920, top: 0, width: 1920, height: 1080 }}>
          <div style={{ position: "absolute", top: 180, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontSize: 72, fontWeight: "bold", color: textDark }}>Watch it grow</div>
          </div>
          <div style={{ position: "absolute", top: 350, left: 600, display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ color: textDark, fontSize: 32, width: 140, textAlign: "right" }}>Day 1</span>
              <div style={{ width: bar1, height: 30, backgroundColor: purple, borderRadius: 15, boxShadow: `0 4px 15px ${purple}60` }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ color: textDark, fontSize: 32, width: 140, textAlign: "right" }}>Month 1</span>
              <div style={{ width: bar2, height: 30, backgroundColor: cyan, borderRadius: 15, boxShadow: `0 4px 15px ${cyan}60` }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ color: textDark, fontSize: 32, width: 140, textAlign: "right" }}>Month 6</span>
              <div style={{ width: bar3, height: 30, backgroundColor: pink, borderRadius: 15, boxShadow: `0 4px 15px ${pink}60` }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ color: textDark, fontSize: 32, width: 140, textAlign: "right" }}>Year 1</span>
              <div style={{ width: bar4, height: 30, backgroundColor: orange, borderRadius: 15, boxShadow: `0 4px 15px ${orange}60` }} />
            </div>
          </div>
        </div>

        {/* ===== صحنه ۳: مغز + خط (۳۸۴۰ تا ۵۷۶۰) ===== */}
        <div style={{ position: "absolute", left: 3840, top: 0, width: 1920, height: 1080 }}>
          <div style={{ position: "absolute", left: 400, top: 530, width: 600 * lineProgress, height: 5, background: `linear-gradient(to right, ${cyan}, ${purple})`, borderRadius: 3, boxShadow: `0 0 20px ${cyan}` }} />
          <div style={{ position: "absolute", left: 380, top: 520, width: 25, height: 25, borderRadius: "50%", backgroundColor: cyan, opacity: lineProgress > 0 ? 1 : 0, boxShadow: `0 0 20px ${cyan}` }} />
          <div style={{ position: "absolute", left: 1000, top: 400, transform: `scale(${brainScale})` }}>
            <BrainIcon size={240} color={purple} />
          </div>
          <div style={{ position: "absolute", bottom: 100, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontSize: 64, fontWeight: "bold", color: textDark }}>Train your mind</div>
          </div>
        </div>

        {/* ===== صحنه ۴: جام (۵۷۶۰ تا ۷۶۸۰) ===== */}
        <div style={{ position: "absolute", left: 5760, top: 0, width: 1920, height: 1080 }}>
          <div style={{ position: "absolute", top: 350, left: 760, transform: `scale(${trophyScale}) rotate(${trophyRotate}deg)` }}>
            <TrophyIcon size={300} color={orange} />
          </div>
          <div style={{ position: "absolute", bottom: 150, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontSize: 72, fontWeight: "bold", color: textDark }}>Your journey starts now</div>
          </div>
        </div>

      </div>
    </AbsoluteFill>
  );
};