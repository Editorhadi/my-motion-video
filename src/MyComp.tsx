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
const cyan = "#22d3ee";

const fontFamily = "Vazirmatn, sans-serif";

export const MyComp = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: bgDark, direction: "rtl", fontFamily }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 30% 20%, ${bgPurple} 0%, ${bgDark} 70%)`,
        }}
      />
      <Particles />

      {/* صحنه ۱: تیتر (۵ ثانیه = ۱۵۰ فریم) */}
      <Sequence from={0} durationInFrames={150}>
        <Scene1 />
      </Sequence>

      {/* صحنه ۲: هوش مصنوعی چیه (۵ ثانیه) */}
      <Sequence from={150} durationInFrames={150}>
        <Scene2 />
      </Sequence>

      {/* صحنه ۳: چطور یاد می‌گیره (۵ ثانیه) */}
      <Sequence from={300} durationInFrames={150}>
        <Scene3 />
      </Sequence>

      {/* صحنه ۴: کد → موشن (۵ ثانیه) */}
      <Sequence from={450} durationInFrames={150}>
        <Scene4 />
      </Sequence>

      {/* صحنه ۵: کاربردها (۶ ثانیه) */}
      <Sequence from={600} durationInFrames={180}>
        <Scene5 />
      </Sequence>

      {/* صحنه ۶: چرا مهمه (۵ ثانیه) */}
      <Sequence from={780} durationInFrames={150}>
        <Scene6 />
      </Sequence>

      {/* صحنه ۷: پایان (۴ ثانیه) */}
      <Sequence from={930} durationInFrames={120}>
        <Scene7 />
      </Sequence>

      <Transitions />
    </AbsoluteFill>
  );
};

/* ========== ذرات ========== */
const Particles = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = Array.from({ length: 24 }).map((_, i) => {
    const seed = i * 137;
    const x = (seed * 97) % width;
    const baseY = (seed * 53) % height;
    const speed = 0.3 + (i % 5) * 0.2;
    const y = (baseY - frame * speed + height * 2) % height;
    const size = 3 + (i % 4) * 2;
    const opacity = 0.1 + (i % 3) * 0.1;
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

/* ========== صحنه ۱: تیتر ========== */
const Scene1 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const lineWidth = interpolate(frame, [15, 45], [0, 380], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}
    >
      <div style={{ transform: `translateY(${(1 - enter) * 80}px)`, opacity: enter, textAlign: "center" }}>
        <div style={{ fontSize: 88, fontWeight: "bold", color: white, lineHeight: 1.4 }}>
          آینده از همین‌جا
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: "bold",
            color: purple,
            lineHeight: 1.4,
            textShadow: `0 0 40px ${purple}80`,
          }}
        >
          شروع می‌شه
        </div>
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

/* ========== صحنه ۲: هوش مصنوعی چیه ========== */
const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14 } });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = 1 + 0.08 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}
    >
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 180,
            transform: `scale(${enter * pulse})`,
            opacity: enter,
            marginBottom: 30,
            filter: `drop-shadow(0 0 30px ${purple})`,
          }}
        >
          🧠
        </div>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, lineHeight: 1.7, opacity: enter }}>
          هوش مصنوعی چیه؟
        </div>
        <div
          style={{
            fontSize: 44,
            color: lightPurple,
            lineHeight: 1.8,
            marginTop: 20,
            opacity: interpolate(frame, [30, 60], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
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
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bars = [
    { label: "داده", width: 200, delay: 15, color: lightPurple },
    { label: "یادگیری", width: 330, delay: 45, color: purple },
    { label: "پیش‌بینی", width: 450, delay: 75, color: cyan },
  ];

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeIn * fadeOut }}
    >
      <div style={{ textAlign: "center", width: "100%" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 50 }}>
          چطور یاد می‌گیره؟
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-end" }}>
          {bars.map((bar, i) => {
            const w = interpolate(frame, [bar.delay, bar.delay + 40], [0, bar.width], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            const barOpacity = interpolate(frame, [bar.delay, bar.delay + 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, opacity: barOpacity }}>
                <span style={{ color: lightPurple, fontSize: 32 }}>{bar.label}</span>
                <div
                  style={{
                    width: w,
                    height: 26,
                    backgroundColor: bar.color,
                    borderRadius: 13,
                    boxShadow: `0 0 20px ${bar.color}60`,
                  }}
                />
              </div>
            );
          })}
        </div>
        <div
          style={{
            fontSize: 38,
            color: "#a5b4fc",
            marginTop: 40,
            opacity: interpolate(frame, [100, 125], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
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
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const spin = interpolate(frame, [0, 150], [0, 360], { extrapolateRight: "clamp" });
  const enter = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeIn * fadeOut }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 40, opacity: enter }}>
          کد بنویس، موشن بگیر!
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 40,
            fontSize: 120,
            opacity: enter,
          }}
        >
          <span style={{ filter: `drop-shadow(0 0 25px ${cyan})` }}>💻</span>
          <span style={{ fontSize: 60, color: purple }}>→</span>
          <span
            style={{
              display: "inline-block",
              transform: `rotate(${spin}deg)`,
              filter: `drop-shadow(0 0 25px ${purple})`,
            }}
          >
            ⚙️
          </span>
          <span style={{ fontSize: 60, color: purple }}>→</span>
          <span style={{ filter: `drop-shadow(0 0 25px ${lightPurple})` }}>🎬</span>
        </div>

        <div
          style={{
            fontSize: 40,
            color: lightPurple,
            marginTop: 50,
            lineHeight: 1.8,
            opacity: interpolate(frame, [50, 90], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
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
  const fadeOut = interpolate(frame, [160, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const items = [
    { icon: "🎨", label: "تولید محتوا", delay: 15, color: purple },
    { icon: "📊", label: "تحلیل داده", delay: 45, color: cyan },
    { icon: "🤖", label: "چت‌بات", delay: 75, color: lightPurple },
    { icon: "🎥", label: "ساخت ویدیو", delay: 105, color: purple },
  ];

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", padding: 60, opacity: fadeIn * fadeOut }}
    >
      <div style={{ textAlign: "center", width: "100%" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 50 }}>
          کاربردهای هوش مصنوعی
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 30 }}>
          {items.map((item, i) => {
            const s = spring({ frame: frame - item.delay, fps, config: { damping: 12 } });
            return (
              <div
                key={i}
                style={{
                  width: 340,
                  padding: "30px 20px",
                  backgroundColor: `${item.color}20`,
                  border: `2px solid ${item.color}60`,
                  borderRadius: 24,
                  transform: `scale(${s})`,
                  opacity: s,
                  boxShadow: `0 0 30px ${item.color}40`,
                }}
              >
                <div style={{ fontSize: 90, marginBottom: 10 }}>{item.icon}</div>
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
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = ["سرعت", "دقت", "خلاقیت"];

  return (
    <AbsoluteFill
      style={{ justifyContent: "center", alignItems: "center", padding: 80, opacity: fadeOut }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 52, fontWeight: "bold", color: white, marginBottom: 40, opacity: enter }}>
          چرا مهمه؟
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 25 }}>
          {words.map((w, i) => {
            const s = spring({ frame: frame - i * 25, fps, config: { damping: 12 } });
            return (
              <div
                key={i}
                style={{
                  fontSize: 68,
                  fontWeight: "bold",
                  color: i === 1 ? cyan : i === 2 ? purple : lightPurple,
                  transform: `scale(${s})`,
                  opacity: s,
                  textShadow: `0 0 30px ${i === 1 ? cyan : i === 2 ? purple : lightPurple}80`,
                }}
              >
                {w}
              </div>
            );
          })}
        </div>
        <div
          style={{
            fontSize: 40,
            color: lightPurple,
            marginTop: 40,
            opacity: interpolate(frame, [90, 120], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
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
  const lineWidth = interpolate(frame, [30, 70], [0, 300], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 80 }}>
      <div style={{ textAlign: "center", transform: `scale(${0.8 + enter * 0.2})`, opacity: enter }}>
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
        <div style={{ fontSize: 56, color: lightPurple, marginTop: 20, lineHeight: 1.5 }}>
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

  const flashes = [130, 280, 430, 580, 760, 910];
  let flash = 0;
  for (const f of flashes) {
    const v = interpolate(frame, [f - 12, f, f + 12], [0, 0.3, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    flash = Math.max(flash, v);
  }

  if (flash <= 0.001) return null;

  return (
    <AbsoluteFill style={{ backgroundColor: lightPurple, opacity: flash, pointerEvents: "none" }} />
  );
};