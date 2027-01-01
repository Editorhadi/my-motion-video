import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

const bg = "#121417";
const bgDark = "#0d0f12";
const white = "#ffffff";
const blue = "#00a8ff";
const gray = "#666666";
const gridColor = "#1e2228";
const fontSans = "Vazirmatn, sans-serif";

/* ========== نمودار خطی ========== */
const LineChart = ({ frame }: { frame: number }) => {
  const chartLeft = 260;
  const chartBottom = 860;
  const chartTop = 240;
  const chartRight = 1660;

  // خط منحنی: از پایین-چپ به بالا-راست
  const pathD = `M ${chartLeft} ${chartBottom} C ${chartLeft + 300} ${chartBottom - 20}, ${chartLeft + 500} ${chartBottom - 100}, ${chartLeft + 700} ${chartBottom - 250} S ${chartRight - 200} ${chartTop + 100}, ${chartRight} ${chartTop}`;

  // طول تقریبی مسیر (برای strokeDashoffset)
  const pathLength = 1800;

  const progress = interpolate(frame, [30, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const dashOffset = pathLength * (1 - progress);

  // نقطه‌ی انتهایی روی مسیر (تقریبی)
  const dotX = interpolate(progress, [0, 1], [chartLeft, chartRight]);
  const dotY = interpolate(progress, [0, 1], [chartBottom, chartTop]);
  const dotPulse = 1 + 0.3 * Math.sin(frame * 0.3);

  // کارت ورودی (پایین-چپ)
  const cardEnter = spring({ frame: frame - 10, fps: 30, config: { damping: 12 } });

  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#005a8c" />
          <stop offset="100%" stopColor={blue} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* گرید افقی */}
      {[240, 400, 560, 720, 860].map((y, i) => (
        <line key={i} x1={chartLeft} y1={y} x2={chartRight} y2={y} stroke={gridColor} strokeWidth={1} />
      ))}

      {/* گرید عمودی */}
      {[260, 540, 820, 1100, 1380, 1660].map((x, i) => (
        <line key={i} x1={x} y1={chartTop} x2={x} y2={chartBottom} stroke={gridColor} strokeWidth={1} />
      ))}

      {/* محور افقی */}
      <line x1={chartLeft} y1={chartBottom} x2={chartRight} y2={chartBottom} stroke={gray} strokeWidth={2} />
      {/* محور عمودی */}
      <line x1={chartLeft} y1={chartBottom} x2={chartLeft} y2={chartTop} stroke={gray} strokeWidth={2} />

      {/* خط منحنی با انیمیشن کشیده شدن */}
      <path
        d={pathD}
        stroke="url(#lineGrad)"
        strokeWidth={6}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={pathLength}
        strokeDashoffset={dashOffset}
        filter="url(#glow)"
      />

      {/* نقطه‌ی انتهایی پالس‌دار */}
      {progress > 0.05 && (
        <>
          <circle cx={dotX} cy={dotY} r={25 * dotPulse} fill={blue} opacity={0.25} />
          <circle cx={dotX} cy={dotY} r={12} fill={white} />
          <circle cx={dotX} cy={dotY} r={7} fill={blue} />
        </>
      )}

      {/* برچسب محورها */}
      <text x={chartLeft} y={chartTop - 30} fill={gray} fontSize={24} fontFamily={fontSans} textAnchor="start">
        کیفیت خروجی
      </text>
      <text x={chartRight} y={chartBottom + 45} fill={gray} fontSize={24} fontFamily={fontSans} textAnchor="end">
        دقت تحلیل
      </text>

      {/* کارت ورودی روی محور */}
      <g transform={`translate(${chartLeft - 45}, ${chartBottom - 45}) scale(${cardEnter})`}>
        <rect x={0} y={0} width={90} height={90} rx={12} fill="#2a2e35" stroke="#444" strokeWidth={2} />
        {/* آیکون داخل کارت: یه نمودار ساده */}
        <rect x={20} y={55} width={10} height={20} fill={gray} />
        <rect x={38} y={45} width={10} height={30} fill={gray} />
        <rect x={56} y={35} width={10} height={40} fill={blue} />
      </g>
    </svg>
  );
};

/* ========== کامپوننت اصلی ========== */
export const MyComp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // عنوان بالا
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: bg, direction: "rtl", fontFamily: fontSans }}>
      {/* پس‌زمینه با گرادیانت */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 20% 80%, #1a2030 0%, ${bg} 60%, ${bgDark} 100%)` }} />

      {/* عنوان بالا */}
      <div style={{ position: "absolute", top: 80, left: 0, right: 0, textAlign: "center", opacity: titleOpacity }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white }}>
          هرچی تحلیل <span style={{ color: blue }}>دقیق‌تر</span>، خروجی <span style={{ color: blue }}>بهتر</span>
        </div>
      </div>

      {/* نمودار */}
      <LineChart frame={frame} />
    </AbsoluteFill>
  );
};