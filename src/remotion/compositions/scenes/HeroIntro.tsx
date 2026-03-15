import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Img,
  Easing,
} from "remotion";
import { TextAnimation } from "../../library/components/text/TextAnimation";
import { LiquidShape } from "../../library/components/effects/LiquidShape";

const BRAND = {
  teal: "#034F46",
  purple: "#F0D7FF",
  cream: "#FFFFEB",
  dark: "#1A1A1A",
};

const LOGO_URL =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/wispr-flow/1773579912492_9s5h522o347_wispr_logo.png";

export const HeroIntro: React.FC<{
  headingFont: string;
  bodyFont: string;
}> = ({ headingFont, bodyFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance
  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 5 });
  const logoOpacity = interpolate(frame, [5, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Title entrance
  const titleY = interpolate(frame, [20, 40], [40, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Subtitle entrance
  const subOpacity = interpolate(frame, [40, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const subY = interpolate(frame, [40, 55], [20, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Soundwave bars animation
  const barsOpacity = interpolate(frame, [50, 65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      {/* Floating blobs */}
      <div
        style={{
          position: "absolute",
          top: -80,
          right: -60,
          opacity: interpolate(frame, [0, 30], [0, 0.3], { extrapolateRight: "clamp" }),
        }}
      >
        <LiquidShape
          color={BRAND.purple}
          colorEnd="#E0B8F5"
          size={400}
          speed={0.5}
          seed="hero-blob-1"
          preset="blob"
        />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: -80,
          opacity: interpolate(frame, [10, 40], [0, 0.2], { extrapolateRight: "clamp" }),
        }}
      >
        <LiquidShape
          color={BRAND.teal}
          colorEnd="#056B5C"
          size={350}
          speed={0.4}
          seed="hero-blob-2"
          preset="organic"
        />
      </div>

      {/* Main content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Logo */}
        <div
          style={{
            transform: `scale(${logoScale})`,
            opacity: logoOpacity,
            marginBottom: 30,
          }}
        >
          <Img
            src={LOGO_URL}
            style={{ width: 120, height: 120, borderRadius: 24 }}
          />
        </div>

        {/* Title */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <TextAnimation
            startFrom={22}
            createTimeline={({ textRef, tl, SplitText }) => {
              const split = new SplitText(textRef.current, { type: "chars" });
              tl.from(split.chars, {
                opacity: 0,
                y: 30,
                scale: 0.8,
                duration: 0.5,
                stagger: 0.03,
                ease: "back.out(1.7)",
              });
              return tl;
            }}
          >
            <h1
              style={{
                fontFamily: headingFont,
                fontSize: 90,
                fontWeight: 700,
                color: BRAND.dark,
                textAlign: "center",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ color: BRAND.teal }}>Wispr</span>{" "}
              <span style={{ color: BRAND.dark }}>Flow</span>
            </h1>
          </TextAnimation>
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
            marginTop: 16,
          }}
        >
          <TextAnimation
            startFrom={42}
            createTimeline={({ textRef, tl, SplitText }) => {
              const split = new SplitText(textRef.current, { type: "words" });
              tl.from(split.words, {
                opacity: 0,
                y: 15,
                duration: 0.5,
                stagger: 0.08,
                ease: "power2.out",
              });
              return tl;
            }}
          >
            <p
              style={{
                fontFamily: bodyFont,
                fontSize: 32,
                fontWeight: 400,
                color: BRAND.dark,
                opacity: 0.7,
                textAlign: "center",
                letterSpacing: "0.01em",
              }}
            >
              Your voice, perfected into text.
            </p>
          </TextAnimation>
        </div>

        {/* Animated soundwave bars */}
        <div
          style={{
            display: "flex",
            gap: 6,
            marginTop: 40,
            opacity: barsOpacity,
            alignItems: "center",
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const barPhase = (frame / fps) * 3 + i * 0.4;
            const barHeight = 8 + Math.abs(Math.sin(barPhase)) * 28;
            const barDelay = interpolate(frame, [55 + i * 2, 65 + i * 2], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{
                  width: 5,
                  height: barHeight,
                  borderRadius: 3,
                  backgroundColor: BRAND.teal,
                  opacity: 0.4 + barDelay * 0.6,
                  transform: `scaleY(${barDelay})`,
                }}
              />
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
