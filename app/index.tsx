import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useFonts, Geist_400Regular, Geist_500Medium, Geist_600SemiBold } from '@expo-google-fonts/geist';
import HomeScreen from '../src/screens/HomeScreen';
import { C } from '../src/theme';

// expo-router shows this file as the home route.
export default function Index() {
  const [loaded] = useFonts({ Geist_400Regular, Geist_500Medium, Geist_600SemiBold });
  if (!loaded) return null;
  return (
    <View style={s.outer}>
      <View style={s.inner}>
        <HomeScreen />
      </View>
    </View>
  );
}

// Phones: fills the screen. Tablets and browsers: centred, up to 720px wide.
// The outer colour matches the screen colour so there are no visible edges.
const s = StyleSheet.create({
  outer: { flex: 1, backgroundColor: C.bg, alignItems: 'center' },
  inner: { flex: 1, width: '100%', maxWidth: 720, backgroundColor: C.bg },
});