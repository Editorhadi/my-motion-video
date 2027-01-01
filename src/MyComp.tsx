import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

// 🎨 رنگ‌های ثابت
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

/* ========== کامپوننت اصلی ========== */
export const MyComp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ===== پس‌زمینه متغیر نرم =====
  // صحنه ۱ (۰-۱۵۰): کرم روشن
  // صحنه ۲ (۱۵۰-۳۰۰): آبی روشن
  // صحنه ۳ (۳۰۰-۴۵۰): بنفش روشن
  // صحنه ۴ (۴۵۰-۶۰۰): نارنجی روشن

  const bgColor = interpolateColors(
    frame,
    [0, 120, 150, 270, 300, 420, 450, 600],
    [
      "#fef3c7",  // کرم
      "#fef3c7",  // کرم (تا آخر صحنه ۱)
      "#dbeafe",  // آبی روشن (شروع صحنه ۲)
      "#dbeafe",  // آبی روشن (تا آخر صحنه ۲)
      "#ede9fe",  // بنفش روشن (شروع صحنه ۳)
      "#ede9fe",  // بنفش روشن (تا آخر صحنه ۳)
      "#ffedd5",  // نارنجی روشن (شروع صحنه ۴)
      "#ffedd5",  // نارنجی روشن (تا آخر)
    ]
  );

  // ===== انیمیشن‌ها =====
  const targetScale = spring({ frame, fps, config: { damping: 10, stiffness: 200 } });
  const targetOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });
  const targetPulse = 1 + 0.05 * Math.sin(frame * 0.2);

  const arrowProgress = interpolate(frame, [30, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const arrowX = interpolate(arrowProgress, [0, 1], [0, 780]);
  const arrowOpacity = interpolate(frame, [25, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowRotate = interpolate(arrowProgress, [0, 1], [0, -10]);
  const arrowFadeOut = interpolate(frame, [90, 100], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const burstFrame = Math.max(0, frame - 90);
  const burstActive = frame >= 90 && frame < 150;
  const burstOpacity = interpolate(frame, [90, 95, 140, 150], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const growthScale = spring({ frame: frame - 110, fps, config: { damping: 10, stiffness: 200 } });
  const growthOpacity = interpolate(frame, [110, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bars = [
    { label: "Day 1", width: 120, delay: 120, color: purple },
    { label: "Month 1", width: 240, delay: 140, color: cyan },
    { label: "Month 6", width: 380, delay: 160, color: pink },
    { label: "Year 1", width: 520, delay: 180, color: orange },
  ];

  const lineProgress = interpolate(frame, [240, 260], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const brainScale = spring({ frame: frame - 260, fps, config: { damping: 10, stiffness: 200 } });
  const brainOpacity = interpolate(frame, [260, 270], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const trophyScale = spring({ frame: frame - 300, fps, config: { damping: 10, stiffness: 180 } });
  const trophyOpacity = interpolate(frame, [300, 310], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const trophyRotate = Math.sin(frame * 0.15) * 12;

  const text1Opacity = interpolate(frame, [10, 20, 80, 90], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const text2Opacity = interpolate(frame, [110, 120, 230, 240], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const text3Opacity = interpolate(frame, [300, 310, 480, 500], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor, direction: "ltr", fontFamily }}>
      {/* گرادیانت ملایم روی پس‌زمینه */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, transparent 0%, ${bgColor} 70%)`, opacity: 0.5 }} />

      {/* ===== ۱. هدف ===== */}
      <div style={{ position: "absolute", left: 700, top: 400, transform: `scale(${targetScale * targetPulse})`, opacity: targetOpacity }}>
        <TargetIcon size={260} color={purple} rotation={frame * 0.5} />
      </div>

      {/* ===== ۲. فلش ===== */}
      {arrowOpacity > 0 && arrowFadeOut > 0 && (
        <div style={{ position: "absolute", left: 200 + arrowX, top: 480, opacity: arrowOpacity * arrowFadeOut, transform: `rotate(${arrowRotate}deg)` }}>
          <ArrowIcon size={100} color={pink} />
        </div>
      )}

      {/* ===== ۳. انفجار ذرات ===== */}
      {burstActive && (
        <>
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i / 24) * Math.PI * 2;
            const speed = 4 + (i % 4) * 3;
            const distance = burstFrame * speed;
            const px = 830 + Math.cos(angle) * distance;
            const py = 530 + Math.sin(angle) * distance;
            const size = 4 + (i % 3) * 3;
            const color = i % 4 === 0 ? purple : i % 4 === 1 ? cyan : i % 4 === 2 ? pink : orange;
            return (
              <div key={i} style={{ position: "absolute", left: px, top: py, width: size, height: size, borderRadius: "50%", backgroundColor: color, opacity: burstOpacity, boxShadow: `0 0 12px ${color}` }} />
            );
          })}
        </>
      )}

      {/* ===== ۴. نمودار رشد ===== */}
      {growthOpacity > 0 && (
        <div style={{ position: "absolute", left: 400, top: 380, transform: `scale(${growthScale})`, opacity: growthOpacity }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 15, alignItems: "flex-start" }}>
            {bars.map((bar, i) => {
              const w = interpolate(frame, [bar.delay, bar.delay + 15], [0, bar.width], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
              const barOpacity = interpolate(frame, [bar.delay, bar.delay + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, opacity: barOpacity }}>
                  <span style={{ color: textDark, fontSize: 24, width: 100 }}>{bar.label}</span>
                  <div style={{ width: w, height: 24, backgroundColor: bar.color, borderRadius: 12, boxShadow: `0 4px 15px ${bar.color}60` }} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===== ۵. خط اتصال ===== */}
      {lineProgress > 0 && (
        <div style={{ position: "absolute", left: 950, top: 480, width: 400 * lineProgress, height: 4, background: `linear-gradient(to right, ${cyan}, ${purple})`, borderRadius: 2, boxShadow: `0 0 15px ${cyan}` }} />
      )}

      {/* ===== ۶. مغز ===== */}
      {brainOpacity > 0 && (
        <div style={{ position: "absolute", left: 1350, top: 400, transform: `scale(${brainScale})`, opacity: brainOpacity }}>
          <BrainIcon size={220} color={purple} />
        </div>
      )}

      {/* ===== ۷. جام ===== */}
      {trophyOpacity > 0 && (
        <div style={{ position: "absolute", left: 1500, top: 400, transform: `scale(${trophyScale}) rotate(${trophyRotate}deg)`, opacity: trophyOpacity }}>
          <TrophyIcon size={220} color={orange} />
        </div>
      )}

      {/* ===== متن‌ها ===== */}
      <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center", opacity: text1Opacity }}>
        <div style={{ fontSize: 48, fontWeight: "bold", color: textDark }}>Aim for the target</div>
      </div>

      <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center", opacity: text2Opacity }}>
        <div style={{ fontSize: 48, fontWeight: "bold", color: textDark }}>Watch it grow</div>
      </div>

      <div style={{ position: "absolute", bottom: 80, left: 0, right: 0, textAlign: "center", opacity: text3Opacity }}>
        <div style={{ fontSize: 56, fontWeight: "bold", color: textDark }}>Your journey starts now</div>
      </div>

      {/* ===== ذرات پس‌زمینه ===== */}
      {Array.from({ length: 20 }).map((_, i) => {
        const seed = i * 137;
        const x = (seed * 97) % 1920;
        const baseY = (seed * 53) % 1080;
        const speed = 0.2 + (i % 3) * 0.2;
        const y = (baseY - frame * speed + 1080 * 2) % 1080;
        const size = 3 + (i % 3) * 2;
        const opacity = 0.15 + (i % 3) * 0.1;
        const color = i % 4 === 0 ? purple : i % 4 === 1 ? cyan : i % 4 === 2 ? pink : orange;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: size, height: size, borderRadius: "50%", backgroundColor: color, opacity, boxShadow: `0 0 10px ${color}` }} />
        );
      })}
    </AbsoluteFill>
  );
};