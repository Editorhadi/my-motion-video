/* ========== نمودار خطی ========== */
const LineChart = ({ frame }: { frame: number }) => {
  const chartLeft = 260;
  const chartBottom = 860;
  const chartTop = 240;
  const chartRight = 1660;

  // نقاط کنترل منحنی (Cubic Bezier)
  const p0 = { x: chartLeft, y: chartBottom };
  const p1 = { x: chartLeft + 350, y: chartBottom - 30 };
  const p2 = { x: chartLeft + 700, y: chartBottom - 250 };
  const p3 = { x: chartRight, y: chartTop };

  // تابع محاسبه‌ی نقطه روی منحنی Cubic Bezier
  const getBezierPoint = (t: number) => {
    const x =
      Math.pow(1 - t, 3) * p0.x +
      3 * Math.pow(1 - t, 2) * t * p1.x +
      3 * (1 - t) * Math.pow(t, 2) * p2.x +
      Math.pow(t, 3) * p3.x;
    const y =
      Math.pow(1 - t, 3) * p0.y +
      3 * Math.pow(1 - t, 2) * t * p1.y +
      3 * (1 - t) * Math.pow(t, 2) * p2.y +
      Math.pow(t, 3) * p3.y;
    return { x, y };
  };

  // مسیر SVG
  const pathD = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;

  // طول تقریبی مسیر (برای strokeDashoffset)
  const pathLength = 1600;

  const progress = interpolate(frame, [30, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const dashOffset = pathLength * (1 - progress);

  // نقطه‌ی انتهایی: با getBezierPoint(progress) دقیقاً روی منحنی قرار می‌گیره
  const dotPoint = getBezierPoint(progress);
  const dotPulse = 1 + 0.3 * Math.sin(frame * 0.3);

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

      {/* محورها */}
      <line x1={chartLeft} y1={chartBottom} x2={chartRight} y2={chartBottom} stroke={gray} strokeWidth={2} />
      <line x1={chartLeft} y1={chartBottom} x2={chartLeft} y2={chartTop} stroke={gray} strokeWidth={2} />

      {/* خط منحنی */}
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

      {/* نقطه‌ی انتهایی — دقیقاً روی منحنی */}
      {progress > 0.01 && (
        <>
          <circle cx={dotPoint.x} cy={dotPoint.y} r={25 * dotPulse} fill={blue} opacity={0.25} />
          <circle cx={dotPoint.x} cy={dotPoint.y} r={12} fill={white} />
          <circle cx={dotPoint.x} cy={dotPoint.y} r={7} fill={blue} />
        </>
      )}

      {/* برچسب‌ها */}
      <text x={chartLeft} y={chartTop - 30} fill={gray} fontSize={24} fontFamily={fontSans} textAnchor="start">
        کیفیت خروجی
      </text>
      <text x={chartRight} y={chartBottom + 45} fill={gray} fontSize={24} fontFamily={fontSans} textAnchor="end">
        دقت تحلیل
      </text>

      {/* کارت ورودی */}
      <g transform={`translate(${chartLeft - 45}, ${chartBottom - 45}) scale(${cardEnter})`}>
        <rect x={0} y={0} width={90} height={90} rx={12} fill="#2a2e35" stroke="#444" strokeWidth={2} />
        <rect x={20} y={55} width={10} height={20} fill={gray} />
        <rect x={38} y={45} width={10} height={30} fill={gray} />
        <rect x={56} y={35} width={10} height={40} fill={blue} />
      </g>
    </svg>
  );
};