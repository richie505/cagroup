import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, interpolate, Sequence, staticFile, Track, useCurrentFrame, useVideoConfig } from "remotion";
import { S1Intro, S2Maritime } from "./scenesA";
import { S3Exports, S4Ports } from "./scenesB";
import { S5Process, S6Conclusion } from "./scenesC";

/** Short dip at each scene edge so cuts read as deliberate. */
const Edge: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = interpolate(frame, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const SEAPORTS_SECONDS = 223;

export const Documentary: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Track name="Scenes">
        <Sequence name="1 Introduction" from={0} durationInFrames={30 * fps}>
          <Edge><S1Intro /></Edge>
        </Sequence>
        <Sequence name="2 Maritime trade" from={30 * fps} durationInFrames={39 * fps}>
          <Edge><S2Maritime /></Edge>
        </Sequence>
        <Sequence name="3 Exports" from={69 * fps} durationInFrames={44 * fps}>
          <Edge><S3Exports /></Edge>
        </Sequence>
        <Sequence name="4 Seaports" from={113 * fps} durationInFrames={43.5 * fps}>
          <Edge><S4Ports /></Edge>
        </Sequence>
        <Sequence name="5 Export process" from={156.5 * fps} durationInFrames={31 * fps}>
          <Edge><S5Process /></Edge>
        </Sequence>
        <Sequence name="6 Conclusion" from={187.5 * fps} durationInFrames={35.5 * fps}>
          <Edge><S6Conclusion /></Edge>
        </Sequence>
      </Track>
      <Track name="Narration">
        <Audio name="VO 1" src={staticFile("seaports/vo/s1.mp3")} from={1.5 * fps} />
        <Audio name="VO 2" src={staticFile("seaports/vo/s2.mp3")} from={30.5 * fps} />
        <Audio name="VO 3" src={staticFile("seaports/vo/s3.mp3")} from={69.5 * fps} />
        <Audio name="VO 4" src={staticFile("seaports/vo/s4.mp3")} from={113.5 * fps} />
        <Audio name="VO 5" src={staticFile("seaports/vo/s5.mp3")} from={157 * fps} />
        <Audio name="VO 6" src={staticFile("seaports/vo/s6.mp3")} from={188 * fps} />
      </Track>
    </AbsoluteFill>
  );
};
