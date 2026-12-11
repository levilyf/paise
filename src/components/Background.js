// PATH: src/components/Background.js
// Soft saturated violet glows. They give the glass something colourful to sit on. Rendered INSIDE <BlurTargetView>.
import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Circle } from 'react-native-svg';
import { useTheme } from '../theme';

export default function Background() {
  const { c } = useTheme();
  const { width, height } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.bg }]}>
      <Svg width={width} height={height}>
        <Defs>
          {c.blobs.map((col, i) => (
            <RadialGradient key={i} id={`b${i}`} cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor={col} stopOpacity={c.blobOpacity} />
              <Stop offset="100%" stopColor={col} stopOpacity="0" />
            </RadialGradient>
          ))}
        </Defs>
        <Circle cx={width * 0.15} cy={height * 0.1} r={width * 0.8} fill="url(#b0)" />
        <Circle cx={width * 0.95} cy={height * 0.45} r={width * 0.75} fill="url(#b1)" />
        <Circle cx={width * 0.2} cy={height * 0.88} r={width * 0.85} fill="url(#b2)" />
      </Svg>
    </View>
  );
}
