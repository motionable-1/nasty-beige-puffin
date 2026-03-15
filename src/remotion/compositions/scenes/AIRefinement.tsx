import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  Img,
} from "remotion";
import { TextAnimation } from "../../library/components/text/TextAnimation";

const BRAND = {
  teal: "#034F46",
  purple: "#F0D7FF",
  cream: "#FFFFEB",
  dark: "#1A1A1A",
};

const SPARKLES_URL =
  "https://api.iconify.design/heroicons/sparkles-solid.svg?color=%23034F46&width=32";

const RAW_TEXT =
  "Um, so yeah, I wanted to like, tell the team that we should, you know, push the deadline back by um, about two weeks because we haven't really finished the, uh, testing phase yet.";

const REFINED_TEXT =
  "I'd like to inform the team that we should extend the deadline by two weeks, as the testing phase is still in progress.";

export const AIRefinement: React.FC<{
  headingFont: string;
  bodyFont: string;
}> = ({ headingFont, bodyFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Badge entrance
  const badgeOpacity = interpolate(frame, [5, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Cards stagger
  const rawCardOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rawCardScale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 20 });

  const arrowOpacity = interpolate(frame, [45, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const refinedCardOpacity = interpolate(frame, [55, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const refinedCardScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 55 });

  // Sparkle animation for the refined card
  const sparkleRotate = interpolate(frame, [60, 120], [0, 360], { extrapolateRight: "extend" });
  const sparkleScale = spring({ frame, fps, config: { damping: 8, stiffness: 100 }, delay: 65 });

  // Shimmer sweep on refined card
  const shimmerX = interpolate(frame, [65, 90], [-200, 600], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Left side: Feature info */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 0,
          bottom: 0,
          width: "40%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Feature badge */}
        <div style={{ opacity: badgeOpacity, marginBottom: 20 }}>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 16,
              fontWeight: 600,
              color: BRAND.teal,
              backgroundColor: `${BRAND.teal}15`,
              padding: "8px 18px",
              borderRadius: 100,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Feature 02
          </span>
        </div>

        <TextAnimation
          startFrom={10}
          createTimeline={({ textRef, tl, SplitText }) => {
            const split = new SplitText(textRef.current, { type: "words" });
            tl.from(split.words, {
              opacity: 0,
              y: 40,
              duration: 0.6,
              stagger: 0.1,
              ease: "power3.out",
            });
            return tl;
          }}
        >
          <h2
            style={{
              fontFamily: headingFont,
              fontSize: 58,
              fontWeight: 700,
              color: BRAND.dark,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            AI cleans up{"\n"}
            <span style={{ color: BRAND.teal }}>every word.</span>
          </h2>
        </TextAnimation>

        <div
          style={{
            opacity: interpolate(frame, [28, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(frame, [28, 42], [15, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })}px)`,
            marginTop: 20,
          }}
        >
          <TextAnimation
            startFrom={30}
            createTimeline={({ textRef, tl, SplitText }) => {
              const split = new SplitText(textRef.current, { type: "words" });
              tl.from(split.words, {
                opacity: 0,
                y: 10,
                duration: 0.4,
                stagger: 0.04,
                ease: "power2.out",
              });
              return tl;
            }}
          >
            <p
              style={{
                fontFamily: bodyFont,
                fontSize: 22,
                color: BRAND.dark,
                opacity: 0.6,
                lineHeight: 1.6,
                maxWidth: 400,
              }}
            >
              Filler words vanish. Grammar perfects itself. Your thoughts become polished writing automatically.
            </p>
          </TextAnimation>
        </div>
      </div>

      {/* Right side: Before/After cards */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 0,
          bottom: 0,
          width: "48%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        {/* Raw text card */}
        <div
          style={{
            opacity: rawCardOpacity,
            transform: `scale(${rawCardScale})`,
            backgroundColor: "#FFF5F5",
            borderRadius: 16,
            padding: "24px 28px",
            width: 480,
            border: "1px solid #FFD4D4",
          }}
        >
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              fontWeight: 600,
              color: "#CC4444",
              marginBottom: 10,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            🎤 Raw voice input
          </div>
          <p
            style={{
              fontFamily: bodyFont,
              fontSize: 17,
              color: BRAND.dark,
              opacity: 0.7,
              lineHeight: 1.6,
              fontStyle: "italic",
            }}
          >
            "{RAW_TEXT}"
          </p>
        </div>

        {/* Arrow / sparkle transition */}
        <div
          style={{
            opacity: arrowOpacity,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <Img
            src={SPARKLES_URL}
            style={{
              width: 28,
              height: 28,
              transform: `rotate(${sparkleRotate}deg) scale(${sparkleScale})`,
            }}
          />
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 15,
              fontWeight: 600,
              color: BRAND.teal,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            AI Refinement
          </span>
          <Img
            src={SPARKLES_URL}
            style={{
              width: 28,
              height: 28,
              transform: `rotate(${-sparkleRotate}deg) scale(${sparkleScale})`,
            }}
          />
        </div>

        {/* Refined text card */}
        <div
          style={{
            opacity: refinedCardOpacity,
            transform: `scale(${refinedCardScale})`,
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: "24px 28px",
            width: 480,
            border: `2px solid ${BRAND.teal}30`,
            boxShadow: `0 8px 40px ${BRAND.teal}15`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Shimmer effect */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: shimmerX,
              width: 100,
              height: "100%",
              background: `linear-gradient(90deg, transparent, ${BRAND.purple}40, transparent)`,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              fontWeight: 600,
              color: BRAND.teal,
              marginBottom: 10,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Img src={SPARKLES_URL} style={{ width: 16, height: 16 }} />
            Polished output
          </div>
          <p
            style={{
              fontFamily: bodyFont,
              fontSize: 17,
              color: BRAND.dark,
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            "{REFINED_TEXT}"
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
