import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";

const bgColor = "#0f0a2e";
const purple = "#8b5cf6";
const lightPurple = "#c4b5fd";
const white = "#f8fafc";

export const MyComp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // انیمیشن ورود کلی صحنه‌ها
  const titleScale = spring({ frame, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        fontFamily: "sans-serif",
        direction: "rtl",
      }}
    >
      {/* صحنه ۱: تیتر (۰ تا ۱۵ ثانیه) */}
      <Sequence from={0} durationInFrames={450}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: 80,
          }}
        >
          <div
            style={{
              fontSize: 90,
              fontWeight: "bold",
              color: white,
              textAlign: "center",
              lineHeight: 1.4,
              transform: `scale(${titleScale})`,
              opacity: interpolate(frame, [0, 30], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            آینده از همین‌جا
            <br />
            <span style={{ color: purple }}>شروع می‌شه</span>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* صحنه ۲: متن توضیحی (۱۵ تا ۳۵ ثانیه) */}
      <Sequence from={450} durationInFrames={600}>
        <Scene2 />
      </Sequence>

      {/* صحنه ۳: متن پایانی (۳۵ تا ۴۵ ثانیه) */}
      <Sequence from={1050} durationInFrames={300}>
        <Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = spring({ frame, fps, config: { damping: 16 } });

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
          fontSize: 50,
          fontWeight: "500",
          color: white,
          textAlign: "center",
          lineHeight: 1.9,
          opacity,
          transform: `scale(${scale})`,
          maxWidth: 900,
        }}
      >
        تو کد می‌نویسی،
        <br />
        <span style={{ color: lightPurple }}>GitHub</span> اونو به موشن
        <br />
        تبدیل می‌کنه...
        <br />
        <br />
        <span style={{ fontSize: 42, color: "#a5b4fc" }}>
          اما باید کدت واضح باشه
          <br />
          تا خروجی خوبی بگیری
        </span>
      </div>
    </AbsoluteFill>
  );
};

const Scene3 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80 },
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
          fontSize: 75,
          fontWeight: "bold",
          color: white,
          textAlign: "center",
          lineHeight: 1.6,
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        دنیا در حال
        <br />
        <span style={{ color: purple }}>پیشرفته</span>
        <br />
        <span style={{ fontSize: 55, color: lightPurple }}>
          پس جا نمون!
        </span>
      </div>
    </AbsoluteFill>
  );
};