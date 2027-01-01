import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

const bg = "#0d0d0d";
const white = "#ffffff";
const orange = "#ff5a36";
const blue = "#00a8ff";
const gray = "#666666";
const lightGray = "#222222";
const fontMono = "'Courier New', monospace";
const fontSans = "Vazirmatn, sans-serif";

/* ========== آیکون‌ها ========== */
const TargetIcon = ({ size = 70, color = blue }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="38" stroke={color} strokeWidth="4" />
    <circle cx="50" cy="50" r="24" stroke={color} strokeWidth="4" opacity="0.6" />
    <circle cx="50" cy="50" r="10" stroke={color} strokeWidth="4" />
    <circle cx="50" cy="50" r="4" fill={color} />
  </svg>
);

const GrowthIcon = ({ size = 70, color = orange }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect x="15" y="65" width="15" height="25" rx="3" fill={color} opacity="0.5" />
    <rect x="35" y="50" width="15" height="40" rx="3" fill={color} opacity="0.7" />
    <rect x="55" y="35" width="15" height="55" rx="3" fill={color} opacity="0.85" />
    <rect x="75" y="20" width="15" height="70" rx="3" fill={color} />
  </svg>
);

const BrainIcon = ({ size = 70, color = blue }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <path d="M50 15 C35 15 25 25 25 38 C25 45 28 50 32 53 C28 58 26 63 27 68 C28 75 34 80 42 82 C46 83 50 83 50 83" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <path d="M50 15 C65 15 75 25 75 38 C75 45 72 50 68 53 C72 58 74 63 73 68 C72 75 66 80 58 82 C54 83 50 83 50 83" stroke={color} strokeWidth="4" strokeLinecap="round" />
    <path d="M38 35 Q42 40 38 45" stroke={color} strokeWidth="3" fill="none" />
    <path d="M62 35 Q58 40 62 45" stroke={color} strokeWidth="3" fill="none" />
    <circle cx="50" cy="45" r="5" fill={color} />
  </svg>
);

/* ========== نمودار خطی متحرک ========== */
const LineChart = ({ frame }: { frame: number }) => {
  const points = [
    { x: 80, y: 700 },
    { x: 180, y: 690 },
    { x: 280, y: 620 },
    { x: 380, y: 650 },
    { x: 480, y: 560 },
    { x: 580, y: 480, label: "44.6" },
    { x: 680, y: 500 },
    { x: 780, y: 420 },
    { x: 880, y: 380 },
    { x: 980, y: 350 },
    { x: 1080, y: 320 },
    { x: 1180, y: 280 },
    { x: 1280, y: 240 },
    { x: 1380, y: 180 },
    { x: 1480, y: 140 },
    { x: 1580, y: 120 },
  ];

  const progress = interpolate(frame, [120, 320], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const visiblePoints = points.filter((p) => {
    const pointProgress = (p.x - 80) / (1580 - 80);
    return pointProgress <= progress;
  });

  const pathData = visiblePoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const lastPoint = visiblePoints[visiblePoints.length - 1];
  const dotPulse = 1 + 0.3 * Math.sin(frame * 0.3);

  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {/* گرید */}
      {[200, 350, 500, 650, 800].map((y, i) => (
        <line key={i} x1={80} y1={y} x2={1840} y2={y} stroke={lightGray} strokeWidth={1} opacity={0.5} />
      ))}
      {/* خط نمودار */}
      {visiblePoints.length > 1 && (
        <path d={pathData} stroke={orange} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 12px ${orange})` }} />
      )}
      {/* نقطه‌ها */}
      {visiblePoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i === visiblePoints.length - 1 ? 8 : 5} fill={i === visiblePoints.length - 1 ? orange : white} />
      ))}
      {/* نقطه نورانی انتهایی */}
      {lastPoint && (
        <>
          <circle cx={lastPoint.x} cy={lastPoint.y} r={22 * dotPulse} fill={orange} opacity={0.3} />
          <circle cx={lastPoint.x} cy={lastPoint.y} r={10} fill={orange} />
        </>
      )}
      {/* برچسب 44.6 */}
      {progress > 0.4 && (
        <text x={580} y={460} fill={white} fontSize={24} fontFamily={fontMono} opacity={interpolate(progress, [0.4, 0.5], [0, 1], { extrapolateRight: "clamp" })}>
          44.6
        </text>
      )}
    </svg>
  );
};

/* ========== کامپوننت اصلی ========== */
export const MyComp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ===== عدد اصلی (نمره‌ی پیشرفت) =====
  const scoreValue = Math.floor(interpolate(frame, [10, 110], [0, 85], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  const scoreOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ===== عنوان =====
  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ===== برچسب STRONG =====
  const strongOpacity = interpolate(frame, [100, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ===== آیکون‌های سمت چپ =====
  const iconsOpacity = interpolate(frame, [50, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ===== پنجره‌ی کد (از فریم ۲۴۰) =====
  const codeOpacity = interpolate(frame, [240, 270, 360, 390], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const codeText = "const growth = 1.01;\nconst days = 365;\nconst result = Math.pow(growth, days);\n// result: 37.78x";

  // ===== کارت‌های شیشه‌ای (از فریم ۳۶۰) =====
  const cardsOpacity = interpolate(frame, [360, 390], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // ===== نتیجه نهایی (از فریم ۴۸۰) =====
  const resultOpacity = interpolate(frame, [480, 510], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const resultScale = spring({ frame: frame - 480, fps, config: { damping: 10, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ backgroundColor: bg, direction: "ltr" }}>
      {/* گرادیانت تیره‌ی پس‌زمینه */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 30%, #1a1a2e 0%, ${bg} 70%)` }} />

      {/* ===== هدر ترمینال ===== */}
      <div style={{ position: "absolute", top: 40, left: 50, right: 50, display: "flex", justifyContent: "space-between", opacity: titleOpacity }}>
        <div style={{ color: gray, fontSize: 20, fontFamily: fontMono, letterSpacing: 3 }}>PERSONAL GROWTH</div>
        <div style={{ color: gray, fontSize: 20, fontFamily: fontMono, letterSpacing: 3 }}>07 / GROWTH.PY</div>
      </div>
      <div style={{ position: "absolute", top: 80, left: 50, right: 50, height: 1, backgroundColor: lightGray, opacity: titleOpacity }} />

      {/* ===== عنوان: نمره‌ی پیشرفت ===== */}
      <div style={{ position: "absolute", top: 120, right: 80, opacity: titleOpacity }}>
        <div style={{ color: white, fontSize: 56, fontWeight: "bold", fontFamily: fontSans }}>نمره‌ی پیشرفت تو</div>
      </div>

      {/* ===== عدد بزرگ ===== */}
      <div style={{ position: "absolute", top: 230, left: 60, display: "flex", alignItems: "flex-start", opacity: scoreOpacity }}>
        <div style={{ color: white, fontSize: 240, fontWeight: "bold", fontFamily: fontMono, lineHeight: 1, letterSpacing: -8 }}>
          {scoreValue}
        </div>
        <div style={{ color: white, fontSize: 240, fontWeight: "bold", fontFamily: fontMono, lineHeight: 1, letterSpacing: -8 }}>
          .6
        </div>
      </div>

      {/* ===== برچسب STRONG ===== */}
      <div style={{ position: "absolute", top: 300, right: 100, display: "flex", alignItems: "center", gap: 15, opacity: strongOpacity }}>
        <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: orange, boxShadow: `0 0 15px ${orange}` }} />
        <div style={{ color: gray, fontSize: 28, fontFamily: fontMono, letterSpacing: 3 }}>STRONG</div>
      </div>

      {/* ===== آیکون‌های سمت چپ ===== */}
      <div style={{ position: "absolute", left: 50, top: 560, display: "flex", flexDirection: "column", gap: 40, opacity: iconsOpacity }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <TargetIcon size={55} color={blue} />
          <div style={{ color: white, fontSize: 26, fontFamily: fontMono }}>86</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <GrowthIcon size={55} color={orange} />
          <div style={{ color: white, fontSize: 26, fontFamily: fontMono }}>13</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <BrainIcon size={55} color={blue} />
          <div style={{ color: white, fontSize: 26, fontFamily: fontMono }}>118</div>
        </div>
      </div>

      {/* ===== نمودار خطی (از فریم ۱۲۰) ===== */}
      <div style={{ opacity: interpolate(frame, [110, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <LineChart frame={frame} />
      </div>

      {/* ===== پنجره‌ی کد (از فریم ۲۴۰) ===== */}
      {codeOpacity > 0 && (
        <div style={{ position: "absolute", top: 300, right: 150, width: 600, backgroundColor: "rgba(20, 20, 25, 0.85)", borderRadius: 16, padding: 30, border: `1px solid ${blue}40`, opacity: codeOpacity, backdropFilter: "blur(10px)", boxShadow: `0 8px 40px rgba(0, 168, 255, 0.15)` }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f56" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27c93f" }} />
          </div>
          <div style={{ color: "#a8ff60", fontSize: 22, fontFamily: fontMono, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
            {codeText.slice(0, Math.floor(interpolate(frame, [250, 320], [0, codeText.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))}
          </div>
        </div>
      )}

      {/* ===== کارت‌های شیشه‌ای (از فریم ۳۶۰) ===== */}
      {cardsOpacity > 0 && (
        <div style={{ position: "absolute", bottom: 80, left: 80, display: "flex", gap: 30, opacity: cardsOpacity }}>
          {[
            { icon: <TargetIcon size={50} color={blue} />, label: "هدف", desc: "Know your goal" },
            { icon: <GrowthIcon size={50} color={orange} />, label: "عادت", desc: "Small daily habits" },
            { icon: <BrainIcon size={50} color={blue} />, label: "تلاش", desc: "Train your mind" },
          ].map((item, i) => (
            <div key={i} style={{ backgroundColor: "rgba(25, 25, 35, 0.8)", borderRadius: 16, padding: 25, width: 220, border: `1px solid ${gray}40`, backdropFilter: "blur(10px)", boxShadow: "0 8px 30px rgba(0,0,0,0.3)" }}>
              <div style={{ marginBottom: 15 }}>{item.icon}</div>
              <div style={{ color: white, fontSize: 24, fontWeight: "bold", fontFamily: fontSans }}>{item.label}</div>
              <div style={{ color: gray, fontSize: 16, fontFamily: fontMono, marginTop: 5 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      )}

      {/* ===== نتیجه نهایی (از فریم ۴۸۰) ===== */}
      {resultOpacity > 0 && (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: resultOpacity }}>
          <div style={{ textAlign: "center", transform: `scale(${resultScale})` }}>
            <div style={{ color: orange, fontSize: 180, fontWeight: "bold", fontFamily: fontMono, lineHeight: 1, textShadow: `0 0 60px ${orange}80` }}>
              37x
            </div>
            <div style={{ color: white, fontSize: 48, fontWeight: "bold", fontFamily: fontSans, marginTop: 20 }}>
              ۱٪ بهتر هر روز = ۳۷ برابر در سال
            </div>
            <div style={{ color: gray, fontSize: 28, fontFamily: fontMono, marginTop: 20 }}>
              Your journey starts now
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};