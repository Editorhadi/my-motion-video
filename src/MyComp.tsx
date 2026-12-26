import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const MyComp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          color: "#f8fafc",
          fontSize: 120,
          fontWeight: "bold",
          transform: `scale(${scale})`,
        }}
      >
        سلام دنیا!
      </div>
    </AbsoluteFill>
  );
};
