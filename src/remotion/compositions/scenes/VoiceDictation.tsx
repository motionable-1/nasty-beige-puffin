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
import { Typewriter } from "../../library/components/text/Typewriter";
import { Glow } from "../../library/components/effects/Glow";

const BRAND = {
  teal: "#034F46",
  purple: "#F0D7FF",
  cream: "#FFFFEB",
  dark: "#1A1A1A",
};

const MIC_ICON_URL =
  "https://api.iconify.design/heroicons/microphone-solid.svg?color=%23FFFFFF&width=64";

export const VoiceDictation: React.FC<{
  headingFont: string;
  bodyFont: string;
}> = ({ headingFont, bodyFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Feature label
  const labelOpacity = interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const labelX = interpolate(frame, [5, 18], [-30, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Mic icon
  const micScale = spring({ frame, fps, config: { damping: 10, stiffness: 120 }, delay: 15 });
  const micOpacity = interpolate(frame, [15, 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Soundwave rings
  const ringDelay = (i: number) => 25 + i * 8;

  // Mockup card
  const cardOpacity = interpolate(frame, [35, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardScale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 35 });

  // Pulsing mic glow
  const glowPulse = Math.sin((frame / fps) * 3) * 0.3 + 0.7;

  return (
    <AbsoluteFill>
      {/* Left side: feature info */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 0,
          bottom: 0,
          width: "45%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Feature badge */}
        <div
          style={{
            opacity: labelOpacity,
            transform: `translateX(${labelX}px)`,
            marginBottom: 20,
          }}
        >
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
            Feature 01
          </span>
        </div>

        {/* Title */}
        <TextAnimation
          startFrom={12}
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
            Just speak.{"\n"}
            <span style={{ color: BRAND.teal }}>Wispr types.</span>
          </h2>
        </TextAnimation>

        {/* Description */}
        <div
          style={{
            opacity: interpolate(frame, [30, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(frame, [30, 45], [15, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })}px)`,
            marginTop: 20,
          }}
        >
          <TextAnimation
            startFrom={32}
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
                maxWidth: 440,
              }}
            >
              Eliminate typing completely. Dictate naturally and watch your words flow onto the screen in real time.
            </p>
          </TextAnimation>
        </div>
      </div>

      {/* Right side: Mic & demo */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: 0,
          bottom: 0,
          width: "42%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Animated mic with glow rings */}
        <div style={{ position: "relative", marginBottom: 40 }}>
          {/* Pulse rings */}
          {[0, 1, 2].map((i) => {
            const ringProgress = interpolate(
              frame,
              [ringDelay(i), ringDelay(i) + 30],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const ringScale = 1 + ringProgress * (1.5 + i * 0.5);
            const ringOpacityVal = (1 - ringProgress) * 0.4;
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  border: `2px solid ${BRAND.teal}`,
                  transform: `translate(-50%, -50%) scale(${ringScale})`,
                  opacity: ringOpacityVal,
                }}
              />
            );
          })}

          {/* Mic icon */}
          <Glow color={BRAND.teal} intensity={20 * glowPulse} layers={2}>
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                backgroundColor: BRAND.teal,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${micScale})`,
                opacity: micOpacity,
              }}
            >
              <Img src={MIC_ICON_URL} style={{ width: 48, height: 48 }} />
            </div>
          </Glow>
        </div>

        {/* Typing demo card */}
        <div
          style={{
            opacity: cardOpacity,
            transform: `scale(${cardScale})`,
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: "32px 32px",
            width: "100%",
            maxWidth: 440,
            boxShadow: "0 8px 40px rgba(3,79,70,0.1), 0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 13,
              fontWeight: 600,
              color: BRAND.teal,
              marginBottom: 12,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Live dictation
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: 20,
              color: BRAND.dark,
              lineHeight: 1.6,
            }}
          >
            <Typewriter
              text="Schedule a meeting with the design team for Thursday afternoon to review the Q2 product roadmap..."
              speed={0.035}
              delay={1.6}
              cursor
              cursorChar="|"
              cursorStyle={{ color: BRAND.teal, fontWeight: 300 }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
