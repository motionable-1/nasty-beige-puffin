import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Artifact,
  interpolate,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

import { Noise } from "../library/components/effects/Noise";
import { LiquidShape } from "../library/components/effects/LiquidShape";

import { HeroIntro } from "./scenes/HeroIntro";
import { VoiceDictation } from "./scenes/VoiceDictation";
import { AIRefinement } from "./scenes/AIRefinement";
import { CrossPlatform } from "./scenes/CrossPlatform";
import { CTAScene } from "./scenes/CTAScene";

import { blurDissolve } from "../library/components/layout/transitions/presentations/blurDissolve";
import { morph } from "../library/components/layout/transitions/presentations/morph";

// Brand colors
const BRAND = {
  teal: "#034F46",
  purple: "#F0D7FF",
  cream: "#FFFFEB",
  dark: "#1A1A1A",
};

// Audio URLs
const BGM_URL =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/music/1773579928275_ey9ert54kxf_music_Upbeat_modern_corpor.mp3";
const SFX_WHOOSH =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1773579901416_dw16j2v6qpp_sfx_subtle_modern_UI_whoosh_transi.mp3";
const SFX_SHIMMER =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1773579903859_bbr5dc8gafo_sfx_magical_shimmer_sparkle_sound_.mp3";
const SFX_POP =
  "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1773579906519_0xaq8p6h0m4k_sfx_soft_satisfying_pop_notificati.mp3";

// Load fonts
const { fontFamily: headingFont } = loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});
const { fontFamily: bodyFont } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

// Scene durations (in frames at 30fps)
const HERO_DUR = 150; // 5s
const VOICE_DUR = 180; // 6s
const AI_DUR = 180; // 6s
const CROSS_DUR = 150; // 5s
const CTA_DUR = 180; // 6s
const TRANSITION_DUR = 15; // 0.5s transitions

// Ambient floating background elements
const AmbientBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  // Slow gradient shift
  const gradientAngle = 135 + Math.sin(time * 0.3) * 15;
  const gradientShift = Math.sin(time * 0.2) * 5;

  return (
    <AbsoluteFill>
      {/* Base cream background with subtle gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(${gradientAngle}deg, ${BRAND.cream} 0%, #FFF8E0 ${50 + gradientShift}%, ${BRAND.cream} 100%)`,
        }}
      />

      {/* Floating teal blob top-right */}
      <div
        style={{
          position: "absolute",
          top: -120 + Math.sin(time * 0.4) * 20,
          right: -100 + Math.cos(time * 0.3) * 15,
          opacity: 0.06,
        }}
      >
        <LiquidShape
          color={BRAND.teal}
          size={500}
          speed={0.3}
          seed="ambient-1"
          preset="blob"
        />
      </div>

      {/* Floating purple blob bottom-left */}
      <div
        style={{
          position: "absolute",
          bottom: -140 + Math.cos(time * 0.35) * 25,
          left: -120 + Math.sin(time * 0.25) * 20,
          opacity: 0.08,
        }}
      >
        <LiquidShape
          color={BRAND.purple}
          colorEnd="#D4A0F0"
          size={450}
          speed={0.25}
          seed="ambient-2"
          preset="organic"
        />
      </div>

      {/* Floating small accent shapes */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 200 + i * 300 + Math.sin(time * (0.3 + i * 0.1)) * 40;
        const y = 150 + i * 150 + Math.cos(time * (0.25 + i * 0.08)) * 30;
        const size = 6 + i * 2;
        const opacity = 0.08 + Math.sin(time * (0.5 + i * 0.15)) * 0.04;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: i % 2 === 0 ? BRAND.teal : BRAND.purple,
              opacity,
            }}
          />
        );
      })}

      {/* Film grain */}
      <Noise type="subtle" intensity={0.15} speed={0.8} opacity={0.3} blend="overlay" />
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Fade to dark teal at the very end
  const endFadeOverlay = interpolate(
    frame,
    [durationInFrames - 35, durationInFrames - 1],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <>
      {/* Thumbnail */}
      {frame === 0 && (
        <Artifact content={Artifact.Thumbnail} filename="thumbnail.jpeg" />
      )}

      <AbsoluteFill>
        {/* Persistent ambient background */}
        <AmbientBackground />

        {/* Scene transitions */}
        <TransitionSeries>
          {/* Scene 1: Hero Intro */}
          <TransitionSeries.Sequence durationInFrames={HERO_DUR}>
            <HeroIntro headingFont={headingFont} bodyFont={bodyFont} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={blurDissolve()}
            timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
          />

          {/* Scene 2: Voice Dictation */}
          <TransitionSeries.Sequence durationInFrames={VOICE_DUR}>
            <VoiceDictation headingFont={headingFont} bodyFont={bodyFont} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={morph({ shape: "rounded" })}
            timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
          />

          {/* Scene 3: AI Refinement */}
          <TransitionSeries.Sequence durationInFrames={AI_DUR}>
            <AIRefinement headingFont={headingFont} bodyFont={bodyFont} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={blurDissolve()}
            timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
          />

          {/* Scene 4: Cross Platform */}
          <TransitionSeries.Sequence durationInFrames={CROSS_DUR}>
            <CrossPlatform headingFont={headingFont} bodyFont={bodyFont} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={morph({ shape: "circle" })}
            timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
          />

          {/* Scene 5: CTA */}
          <TransitionSeries.Sequence durationInFrames={CTA_DUR}>
            <CTAScene headingFont={headingFont} bodyFont={bodyFont} />
          </TransitionSeries.Sequence>
        </TransitionSeries>

        {/* Fade to dark teal at the very end */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: BRAND.teal,
            opacity: endFadeOverlay,
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      {/* Background music */}
      <Audio
        src={BGM_URL}
        volume={(f) => {
          const fadeIn = interpolate(f, [0, 45], [0, 0.25], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const fadeOut = interpolate(
            f,
            [durationInFrames - 60, durationInFrames],
            [0.25, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          return Math.min(fadeIn, fadeOut > 0 ? fadeOut : fadeIn);
        }}
      />

      {/* SFX: whoosh on transitions */}
      <Sequence from={HERO_DUR - 8}>
        <Audio src={SFX_WHOOSH} volume={0.3} />
      </Sequence>
      <Sequence from={HERO_DUR + VOICE_DUR - TRANSITION_DUR - 8}>
        <Audio src={SFX_WHOOSH} volume={0.25} />
      </Sequence>
      <Sequence from={HERO_DUR + VOICE_DUR + AI_DUR - 2 * TRANSITION_DUR - 8}>
        <Audio src={SFX_WHOOSH} volume={0.25} />
      </Sequence>
      <Sequence from={HERO_DUR + VOICE_DUR + AI_DUR + CROSS_DUR - 3 * TRANSITION_DUR - 8}>
        <Audio src={SFX_WHOOSH} volume={0.3} />
      </Sequence>

      {/* SFX: shimmer on AI refinement */}
      <Sequence from={HERO_DUR + VOICE_DUR - TRANSITION_DUR + 55}>
        <Audio src={SFX_SHIMMER} volume={0.25} />
      </Sequence>

      {/* SFX: pop on CTA button */}
      <Sequence from={HERO_DUR + VOICE_DUR + AI_DUR + CROSS_DUR - 3 * TRANSITION_DUR + 45}>
        <Audio src={SFX_POP} volume={0.35} />
      </Sequence>
    </>
  );
};
