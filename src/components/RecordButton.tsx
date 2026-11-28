import React from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, F } from '../theme';

export default function RecordButton({ onPress }: { onPress: () => void }) {
  const { width } = useWindowDimensions();
  // Scale factor: smaller on small phones, larger on tablets and wide browsers
  const k = width >= 600 ? 1.15 : Math.min(1, Math.max(0.8, width / 390));
  const r = (n: number) => Math.round(n * k);

  return (
    <View>
      <Text style={[s.prompt, { fontSize: r(24), lineHeight: r(32) }]}>Tap the button to{'\n'}start recording</Text>
      <Pressable onPress={onPress} style={[s.wrap, { height: r(250) }]} accessibilityLabel="Start recording">
        <View style={[s.ring, { width: r(230), height: r(230), backgroundColor: '#F2F7FD' }]} />
        <View style={[s.ring, { width: r(188), height: r(188), backgroundColor: C.tint }]} />
        <View style={[s.mic, { width: r(140), height: r(140), borderRadius: r(70) }]}>
          <Ionicons name="mic" size={r(52)} color="#fff" />
        </View>
      </Pressable>
    </View>
  );
}
const s = StyleSheet.create({
  prompt: { fontFamily: F.r, textAlign: 'center', color: C.ink, marginTop: 24 },
  wrap: { alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  ring: { position: 'absolute', borderRadius: 999 },
  mic: { backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center',
    shadowColor: C.navy, shadowOpacity: 0.35, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 10 },
});