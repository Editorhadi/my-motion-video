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

export const MyComp = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: bgDark, direction: "rtl" }}>
      {/* پس‌زمینه گرادیانت */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 30% 20%, ${bgPurple} 0%, ${bgDark} 70%)`,
        }}
      />

      {/* ذرات نورانی متحرک */}
      <Particles />

      {/* صحنه ۱: تیتر (۰ تا ۱۵ ثانیه = ۴۵۰ فریم) */}
      <Sequence from={0} durationInFrames={450}>
        <Scene1 />
      </Sequence>

      {/* صحنه ۲: متن توضیحی + نمودار (۱۵ تا ۳۵ ثانیه = ۶۰۰ فریم) */}
      <Sequence from={450} durationInFrames={600}>
        <Scene2 />
      </Sequence>

      {/* صحنه ۳: متن پایانی (۳۵ تا ۴۵ ثانیه = ۳۰۰ فریم) */}
      <Sequence from={1050} durationInFrames={300}>
        <Scene3 />
      </Sequence>

      {/* گذار محو بین صحنه‌ها */}
      <Transitions />
    </AbsoluteFill>
  );
};

/* ========== ذرات نورانی ========== */
const Particles = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = Array.from({ length: 18 }).map((_, i) => {
    const seed = i * 137;
    const x = (seed * 97) % width;
    const baseY = (seed * 53) % height;
    const speed = 0.3 + (i % 5) * 0.2;
    const y = (baseY - frame * speed + height * 2) % height;
    const size = 3 + (i % 4) * 2;
    const opacity = 0.15 + (i % 3) * 0.1;
    return { x, y, size, opacity };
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

/* ========== صحنه ۱: تیتر ========== */
const Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const lineWidth = interpolate(frame, [20, 60], [0, 380], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // محو شدن در پایان صحنه
  const fadeOut = interpolate(frame, [410, 450], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          transform: `translateY(${(1 - enter) * 80}px)`,
          opacity: enter,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: "bold",
            color: white,
            lineHeight: 1.4,
            fontFamily: "sans-serif",
          }}
        >
          آینده از همین‌جا
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: "bold",
            color: purple,
            lineHeight: 1.4,
            fontFamily: "sans-serif",
            textShadow: `0 0 40px ${purple}80`,
          }}
        >
          شروع می‌شه
        </div>

        {/* خط تأکید متحرک */}
        <div
          style={{
            height: 4,
            width: lineWidth,
            backgroundColor: lightPurple,
            margin: "40px auto 0",
            borderRadius: 2,
            boxShadow: `0 0 20px ${lightPurple}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۲: توضیح + نمودار ========== */
const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textEnter = spring({
    frame,
    fps,
    config: { damping: 16 },
  });

  const fadeIn = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const fadeOut = interpolate(frame, [560, 600], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // نمودار میله‌ای
  const bars = [
    { label: "داده", width: 180, delay: 80, color: lightPurple },
    { label: "یادگیری", width: 300, delay: 140, color: purple },
    { label: "خروجی", width: 420, delay: 200, color: "#a78bfa" },
  ];

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        opacity: fadeIn * fadeOut,
      }}
    >
      <div style={{ textAlign: "center", width: "100%" }}>
        <div
          style={{
            fontSize: 52,
            fontWeight: "500",
            color: white,
            lineHeight: 1.9,
            opacity: textEnter,
            transform: `scale(${0.9 + textEnter * 0.1})`,
          }}
        >
          تو کد می‌نویسی،
          <br />
          <span style={{ color: lightPurple }}>GitHub</span> اونو به موشن
          <br />
          تبدیل می‌کنه...
        </div>

        {/* نمودار میله‌ای متحرک */}
        <div
          style={{
            marginTop: 60,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            alignItems: "flex-end",
          }}
        >
          {bars.map((bar, i) => {
            const w = interpolate(frame, [bar.delay, bar.delay + 50], [0, bar.width], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const barOpacity = interpolate(frame, [bar.delay, bar.delay + 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: barOpacity,
                }}
              >
                <span style={{ color: lightPurple, fontSize: 28 }}>{bar.label}</span>
                <div
                  style={{
                    width: w,
                    height: 24,
                    backgroundColor: bar.color,
                    borderRadius: 12,
                    boxShadow: `0 0 20px ${bar.color}60`,
                  }}
                />
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 60,
            fontSize: 40,
            color: "#a5b4fc",
            lineHeight: 1.8,
            opacity: interpolate(frame, [280, 340], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          اما باید کدت واضح باشه
          <br />
          تا خروجی خوبی بگیری
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ========== صحنه ۳: پایان ========== */
const Scene3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 12, stiffness: 80 } });
  const lineWidth = interpolate(frame, [40, 90], [0, 300], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          textAlign: "center",
          transform: `scale(${0.8 + enter * 0.2})`,
          opacity: enter,
        }}
      >
        <div style={{ fontSize: 78, fontWeight: "bold", color: white, lineHeight: 1.5 }}>
          دنیا در حال
        </div>
        <div
          style={{
            fontSize: 78,
            fontWeight: "bold",
            color: purple,
            lineHeight: 1.5,
            textShadow: `0 0 40px ${purple}80`,
          }}
        >
          پیشرفته
        </div>
        <div
          style={{
            fontSize: 56,
            color: lightPurple,
            marginTop: 20,
            lineHeight: 1.5,
          }}
        >
          پس جا نمون!
        </div>
        <div
          style={{
            height: 4,
            width: lineWidth,
            backgroundColor: purple,
            margin: "40px auto 0",
            borderRadius: 2,
            boxShadow: `0 0 20px ${purple}`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ========== گذارها ========== */
const Transitions = () => {
  const frame = useCurrentFrame();

  const flash1 = interpolate(frame, [430, 450, 470], [0, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash2 = interpolate(frame, [1030, 1050, 1070], [0, 0.35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const flash = Math.max(flash1, flash2);

  if (flash <= 0.001) return null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: lightPurple,
        opacity: flash,
        pointerEvents: "none",
      }}
    />
  );
};