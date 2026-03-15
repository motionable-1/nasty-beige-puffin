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

interface PlatformCard {
  name: string;
  icon: string;
  color: string;
  delay: number;
}

const PLATFORMS: PlatformCard[] = [
  {
    name: "Mac",
    icon: "https://api.iconify.design/mdi/apple.svg?color=%23FFFFFF&width=48",
    color: "#333333",
    delay: 25,
  },
  {
    name: "Windows",
    icon: "https://api.iconify.design/mdi/microsoft-windows.svg?color=%23FFFFFF&width=48",
    color: "#0078D4",
    delay: 30,
  },
  {
    name: "iPhone",
    icon: "https://api.iconify.design/mdi/cellphone.svg?color=%23FFFFFF&width=48",
    color: "#1A1A1A",
    delay: 35,
  },
  {
    name: "Android",
    icon: "https://api.iconify.design/mdi/android.svg?color=%23FFFFFF&width=48",
    color: "#3DDC84",
    delay: 40,
  },
];

export const CrossPlatform: React.FC<{
  headingFont: string;
  bodyFont: string;
}> = ({ headingFont, bodyFont }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Badge entrance
  const badgeOpacity = interpolate(frame, [5, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Devices icon
  const devicesScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 20 });

  return (
    <AbsoluteFill>
      {/* Main centered layout */}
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
        {/* Feature badge */}
        <div style={{ opacity: badgeOpacity, marginBottom: 24 }}>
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
            Feature 03
          </span>
        </div>

        {/* Title */}
        <TextAnimation
          startFrom={10}
          createTimeline={({ textRef, tl, SplitText }) => {
            const split = new SplitText(textRef.current, { type: "words" });
            tl.from(split.words, {
              opacity: 0,
              y: 40,
              scale: 0.9,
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
              fontSize: 64,
              fontWeight: 700,
              color: BRAND.dark,
              textAlign: "center",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            Works <span style={{ color: BRAND.teal }}>everywhere</span> you do.
          </h2>
        </TextAnimation>

        {/* Subtitle */}
        <div
          style={{
            opacity: interpolate(frame, [22, 35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(frame, [22, 35], [15, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })}px)`,
            marginTop: 12,
            marginBottom: 50,
          }}
        >
          <TextAnimation
            startFrom={24}
            createTimeline={({ textRef, tl, SplitText }) => {
              const split = new SplitText(textRef.current, { type: "words" });
              tl.from(split.words, {
                opacity: 0,
                y: 10,
                duration: 0.4,
                stagger: 0.05,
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
              One voice, every platform. Seamlessly integrated across all your devices.
            </p>
          </TextAnimation>
        </div>

        {/* Platform cards grid */}
        <div
          style={{
            display: "flex",
            gap: 24,
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${devicesScale})`,
          }}
        >
          {PLATFORMS.map((platform, i) => {
            const cardScale = spring({
              frame,
              fps,
              config: { damping: 11, stiffness: 120 },
              delay: platform.delay,
            });
            const cardOpacity = interpolate(
              frame,
              [platform.delay, platform.delay + 10],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            // Floating effect
            const floatY = Math.sin((frame / fps) * 2 + i * 1.2) * 4;

            return (
              <div
                key={platform.name}
                style={{
                  opacity: cardOpacity,
                  transform: `scale(${cardScale}) translateY(${floatY}px)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 110,
                    height: 110,
                    borderRadius: 24,
                    backgroundColor: platform.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 12px 40px ${platform.color}40`,
                  }}
                >
                  <Img
                    src={platform.icon}
                    style={{ width: 48, height: 48 }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: bodyFont,
                    fontSize: 17,
                    fontWeight: 600,
                    color: BRAND.dark,
                  }}
                >
                  {platform.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
