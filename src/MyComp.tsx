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
const gray = "#666666";
const lightGray = "#333333";
const fontMono = "'Courier New', monospace";
const fontSans = "Vazirmatn, sans-serif";

/* ========== نمودار خطی متحرک ========== */
const LineChart = ({ frame }: { frame: number }) => {
  const points = [
    { x: 80, y: 700, label: "" },
    { x: 180, y: 690, label: "" },
    { x: 280, y: 620, label: "" },
    { x: 380, y: 650, label: "" },
    { x: 480, y: 560, label: "" },
    { x: 580, y: 480, label: "44.6" },
    { x: 680, y: 500, label: "" },
    { x: 780, y: 420, label: "" },
    { x: 880, y: 380, label: "" },
    { x: 980, y: 350, label: "" },
    { x: 1080, y: 320, label: "" },
    { x: 1180, y: 280, label: "" },
    { x: 1280, y: 240, label: "" },
    { x: 1380, y: 180, label: "" },
    { x: 1480, y: 140, label: "" },
    { x: 1580, y: 120, label: "" },
  ];

  // پیشرفت خط از چپ به راست
  const progress = interpolate(frame, [20, 220], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const visiblePoints = points.filter((p) => {
    const pointProgress = (p.x - 80) / (1580 - 80);
    return pointProgress <= progress;
  });

  // ساخت path
  const pathData = visiblePoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  // نقطه‌ی انتهایی (نورانی)
  const lastPoint = visiblePoints[visiblePoints.length - 1];
  const dotPulse = 1 + 0.3 * Math.sin(frame * 0.3);

  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {/* خطوط گرید افقی */}
      {[200, 350, 500, 650, 800].map((y, i) => (
        <line key={i} x1={80} y1={y} x2={1840} y2={y} stroke={lightGray} strokeWidth={1} opacity={0.4} />
      ))}

      {/* خط نمودار */}
      {visiblePoints.length > 1 && (
        <path d={pathData} stroke={orange} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 10px ${orange})` }} />
      )}

      {/* نقطه‌های روی خط */}
      {visiblePoints.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={i === visiblePoints.length - 1 ? 8 : 5} fill={i === visiblePoints.length - 1 ? orange : white} />
      ))}

      {/* نقطه‌ی نورانی انتهایی */}
      {lastPoint && (
        <>
          <circle cx={lastPoint.x} cy={lastPoint.y} r={20 * dotPulse} fill={orange} opacity={0.3} />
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

  // ===== انیمیشن‌ها =====
  // عدد اصلی (Hook Score)
  const scoreValue = Math.floor(interpolate(frame, [20, 120], [0, 85], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  const scoreOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // عنوان بالا
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // برچسب STRONG
  const strongOpacity = interpolate(frame, [120, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // آیکون‌های سمت چپ
  const iconsOpacity = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // متن پایین
  const bottomTextOpacity = interpolate(frame, [180, 210], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: bg, direction: "ltr" }}>
      {/* ===== هدر: ترمینال ===== */}
      <div style={{ position: "absolute", top: 40, left: 50, right: 50, display: "flex", justifyContent: "space-between", opacity: titleOpacity }}>
        <div style={{ color: gray, fontSize: 22, fontFamily: fontMono, letterSpacing: 3 }}>
          INSTAGRAM AGENT SKILL
        </div>
        <div style={{ color: gray, fontSize: 22, fontFamily: fontMono, letterSpacing: 3 }}>
          07 / HOOKSCORE.PY
        </div>
      </div>

      {/* ===== خط جداکننده بالا ===== */}
      <div style={{ position: "absolute", top: 80, left: 50, right: 50, height: 1, backgroundColor: lightGray, opacity: titleOpacity }} />

      {/* ===== عنوان: نمره‌ی Hook ===== */}
      <div style={{ position: "absolute", top: 130, right: 80, opacity: titleOpacity }}>
        <div style={{ color: white, fontSize: 60, fontWeight: "bold", fontFamily: fontSans }}>
          نمره‌ی Hook
        </div>
      </div>

      {/* ===== عدد بزرگ ===== */}
      <div style={{ position: "absolute", top: 250, left: 60, display: "flex", alignItems: "flex-start", gap: 20, opacity: scoreOpacity }}>
        <div style={{ color: white, fontSize: 260, fontWeight: "bold", fontFamily: fontMono, lineHeight: 1, letterSpacing: -10 }}>
          {scoreValue}
        </div>
        <div style={{ color: white, fontSize: 260, fontWeight: "bold", fontFamily: fontMono, lineHeight: 1, letterSpacing: -10 }}>
          .6
        </div>
      </div>

      {/* ===== برچسب STRONG ===== */}
      <div style={{ position: "absolute", top: 320, right: 100, display: "flex", alignItems: "center", gap: 15, opacity: strongOpacity }}>
        <div style={{ width: 15, height: 15, borderRadius: "50%", backgroundColor: orange, boxShadow: `0 0 15px ${orange}` }} />
        <div style={{ color: gray, fontSize: 32, fontFamily: fontMono, letterSpacing: 3 }}>STRONG</div>
      </div>

      {/* ===== آیکون‌های سمت چپ ===== */}
      <div style={{ position: "absolute", left: 50, top: 550, display: "flex", flexDirection: "column", gap: 50, opacity: iconsOpacity }}>
        {/* لایک */}
        <div style={{ textAlign: "center" }}>
          <svg width={50} height={50} viewBox="0 0 24 24" fill="none">
            <path d="M7 22V12L12 2L14 4V10H20C21.1 10 22 10.9 22 12L20 20C19.8 21.1 19 22 18 22H7Z" stroke={white} strokeWidth={2} />
          </svg>
          <div style={{ color: white, fontSize: 24, fontFamily: fontMono, marginTop: 5 }}>86</div>
        </div>
        {/* کامنت */}
        <div style={{ textAlign: "center" }}>
          <svg width={50} height={50} viewBox="0 0 24 24" fill="none">
            <path d="M21 15C21 16.1 20.1 17 19 17H7L3 21V5C3 3.9 3.9 3 5 3H19C20.1 3 21 3.9 21 5V15Z" stroke={white} strokeWidth={2} />
          </svg>
          <div style={{ color: white, fontSize: 24, fontFamily: fontMono, marginTop: 5 }}>13</div>
        </div>
        {/* سیو */}
        <div style={{ textAlign: "center" }}>
          <svg width={50} height={50} viewBox="0 0 24 24" fill="none">
            <path d="M19 21L12 16L5 21V5C5 3.9 5.9 3 7 3H17C18.1 3 19 3.9 19 5V21Z" stroke={white} strokeWidth={2} />
          </svg>
          <div style={{ color: white, fontSize: 24, fontFamily: fontMono, marginTop: 5 }}>118</div>
        </div>
      </div>

      {/* ===== نمودار خطی ===== */}
      <LineChart frame={frame} />

      {/* ===== متن پایین ===== */}
      <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center", opacity: bottomTextOpacity }}>
        <div style={{ color: white, fontSize: 48, fontWeight: "bold", fontFamily: fontSans }}>
          از ضبط بهش نمره می‌ده.
        </div>
      </div>
    </AbsoluteFill>
  );
};