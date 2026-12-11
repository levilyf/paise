// PATH: src/components/Sheet.js
// Bottom sheet with real glass blur. Render sheets in App.js OUTSIDE <BlurTargetView>.
// Usage: <Sheet visible={open} onClose={() => setOpen(false)} heightPct={0.9}>...content...</Sheet>
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassBlur } from './Glass';
import { useTheme, radius } from '../theme';

export default function Sheet({ visible, onClose, children, heightPct = 0.9 }) {
  const { c } = useTheme();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const h = Math.round(height * heightPct);
  const y = useRef(new Animated.Value(h + 60)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.parallel([
        Animated.spring(y, { toValue: 0, damping: 20, stiffness: 220, mass: 1, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    } else if (mounted) {
      Animated.parallel([
        Animated.timing(y, { toValue: h + 60, duration: 260, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]).start(() => setMounted(false));
    }
  }, [visible]);

  if (!mounted) return null;
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: c.scrim, opacity: fade }]}>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>
      <Animated.View style={{ position: 'absolute', left: 0, right: 0, bottom: -40, height: h + 40, transform: [{ translateY: y }] }}>
        <GlassBlur radiusSize={radius.sheet} style={{ flex: 1 }}>
          <View style={{ alignItems: 'center', paddingTop: 10 }}>
            <View style={{ width: 40, height: 5, borderRadius: 3, backgroundColor: c.track }} />
          </View>
          <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40 + insets.bottom }}>{children}</View>
        </GlassBlur>
      </Animated.View>
    </View>
  );
}
