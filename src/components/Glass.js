// PATH: src/components/Glass.js
// Two glass surfaces:
//  GlassCard = translucent white + glossy edge (NO blur). Use for every card inside screens.
//  GlassBlur = REAL blur. Use ONLY for the tab bar and bottom sheets. It must be rendered OUTSIDE <BlurTargetView> (see App.js).
import React, { createContext, useContext } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme, radius, glass, shadows } from '../theme';

export const BlurTargetContext = createContext(null);

export function GlassCard({ children, style, radiusSize = radius.card, padding = 20 }) {
  const { c } = useTheme();
  return (
    <View style={[shadows(c).card, { borderRadius: radiusSize }, style]}>
      <View style={{ borderRadius: radiusSize, backgroundColor: c.glassFill, borderWidth: 1, borderColor: c.glassEdge, padding, overflow: 'hidden' }}>
        {children}
      </View>
    </View>
  );
}

export function GlassBlur({ children, style, radiusSize = radius.card }) {
  const { c, scheme } = useTheme();
  const target = useContext(BlurTargetContext);
  const canBlur = Platform.OS !== 'android' || !!target;
  return (
    <View style={[shadows(c).float, { borderRadius: radiusSize }, style]}>
      <View style={{ flex: 1, borderRadius: radiusSize, overflow: 'hidden', borderWidth: 1, borderColor: c.glassEdge }}>
        {canBlur && (
          <BlurView
            blurTarget={target}
            blurMethod="dimezisBlurView"
            blurReductionFactor={glass.blurReduction}
            intensity={glass.intensity}
            tint={scheme === 'dark' ? 'dark' : 'light'}
            style={StyleSheet.absoluteFill}
          />
        )}
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.blurFill }]} />
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: c.vibrancy }]} />
        {children}
      </View>
    </View>
  );
}
