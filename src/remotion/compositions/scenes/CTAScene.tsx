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
import { Glow } from "../../library/components/effects/Glow";
import { LiquidShape } from "../../library/components/effects/LiquidShape";

const BRAND = {
  teal: "#034F46",
  purple: "#F0D7FF",
  cream: "#FFFFEB",
  dark: "#1A1A1A",
};

const LOGO_URL =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/wispr-flow/1773579912492_9s5h522o347_wispr_logo.png";
const ANDROID_ICON =
  "https://api.iconify.design/mdi/android.svg?color=%233DDC84&width=28";

export const CTAScene: React.FC<{
  headingFont: string;
  bodyFont: string;
}> = ({ headingFont, bodyFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo
  const logoScale = spring({ frame, fps, config: { damping: 10, stiffness: 100 }, delay: 5 });
  const logoOpacity = interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // CTA button
  const btnScale = spring({ frame, fps, config: { damping: 12, stiffness: 120 }, delay: 45 });
  const btnOpacity = interpolate(frame, [45, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Android badge
  const badgeOpacity = interpolate(frame, [60, 72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badgeScale = spring({ frame, fps, config: { damping: 10, stiffness: 120 }, delay: 60 });

  // URL
  const urlOpacity = interpolate(frame, [75, 88], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const urlY = interpolate(frame, [75, 88], [15, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle glow pulse
  const glowPulse = Math.sin((frame / fps) * 2) * 0.3 + 0.7;

  return (
    <AbsoluteFill>
      {/* Floating blobs */}
      <div
        style={{
          position: "absolute",
          top: -60,
          left: -80,
          opacity: 0.2,
        }}
      >
        <LiquidShape
          color={BRAND.purple}
          colorEnd={BRAND.teal}
          size={300}
          speed={0.5}
          seed="cta-blob-1"
          preset="blob"
        />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: -80,
          right: -60,
          opacity: 0.15,
        }}
      >
        <LiquidShape
          color={BRAND.teal}
          colorEnd={BRAND.purple}
          size={350}
          speed={0.4}
          seed="cta-blob-2"
          preset="organic"
        />
      </div>

      {/* Center content */}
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
            marginBottom: 28,
          }}
        >
          <Glow color={BRAND.teal} intensity={15 * glowPulse} layers={2}>
            <Img
              src={LOGO_URL}
              style={{ width: 90, height: 90, borderRadius: 20 }}
            />
          </Glow>
        </div>

        {/* Headline */}
        <TextAnimation
          startFrom={15}
          createTimeline={({ textRef, tl, SplitText }) => {
            const split = new SplitText(textRef.current, { type: "chars" });
            tl.from(split.chars, {
              opacity: 0,
              y: 40,
              scale: 0.8,
              duration: 0.5,
              stagger: 0.025,
              ease: "back.out(1.7)",
            });
            return tl;
          }}
        >
          <h2
            style={{
              fontFamily: headingFont,
              fontSize: 72,
              fontWeight: 700,
              color: BRAND.dark,
              textAlign: "center",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Start writing with{"\n"}
            <span style={{ color: BRAND.teal }}>your voice</span> today.
          </h2>
        </TextAnimation>

        {/* Subtitle */}
        <div
          style={{
            opacity: interpolate(frame, [35, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            marginTop: 16,
            marginBottom: 36,
          }}
        >
          <TextAnimation
            startFrom={37}
            createTimeline={({ textRef, tl, SplitText }) => {
              const split = new SplitText(textRef.current, { type: "words" });
              tl.from(split.words, {
                opacity: 0,
                y: 10,
                duration: 0.4,
                stagger: 0.06,
                ease: "power2.out",
              });
              return tl;
            }}
          >
            <p
              style={{
                fontFamily: bodyFont,
                fontSize: 24,
                color: BRAND.dark,
                opacity: 0.55,
                textAlign: "center",
              }}
            >
              Free & unlimited. No credit card required.
            </p>
          </TextAnimation>
        </div>

        {/* CTA Button */}
        <div
          style={{
            opacity: btnOpacity,
            transform: `scale(${btnScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: BRAND.teal,
              color: "#FFFFFF",
              fontFamily: headingFont,
              fontSize: 22,
              fontWeight: 600,
              padding: "18px 48px",
              borderRadius: 14,
              letterSpacing: "0.01em",
              boxShadow: `0 8px 30px ${BRAND.teal}40`,
            }}
          >
            Try Wispr Flow — It&apos;s Free
          </div>
        </div>

        {/* Android launch badge */}
        <div
          style={{
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
            marginTop: 20,
            display: "flex",
            alignItems: "center",
            gap: 8,
            backgroundColor: `${BRAND.teal}10`,
            padding: "10px 20px",
            borderRadius: 100,
          }}
        >
          <Img src={ANDROID_ICON} style={{ width: 22, height: 22 }} />
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: 15,
              fontWeight: 600,
              color: BRAND.teal,
            }}
          >
            Now available on Android — Free & Unlimited
          </span>
        </div>

        {/* Website URL */}
        <div
          style={{
            opacity: urlOpacity,
            transform: `translateY(${urlY}px)`,
            marginTop: 24,
          }}
        >
          <div
            style={{
              backgroundColor: BRAND.dark,
              padding: "12px 32px",
              borderRadius: 100,
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            }}
          >
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: 19,
                fontWeight: 600,
                color: "#FFFFFF",
                letterSpacing: "0.04em",
              }}
            >
              wisprflow.ai
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
