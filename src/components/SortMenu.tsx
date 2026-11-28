import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, F } from '../theme';
import type { SortMode } from '../types';

const OPTIONS: { key: SortMode; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { key: 'newest', label: 'Newest first', icon: 'arrow-down' },
  { key: 'oldest', label: 'Oldest first', icon: 'arrow-up' },
  { key: 'name', label: 'Name (A to Z)', icon: 'text' },
];

interface Props { value: SortMode; onChange: (v: SortMode) => void }

// A small "Sort" button that opens a popup with the sort choices.
export default function SortMenu({ value, onChange }: Props) {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const current = OPTIONS.find((o) => o.key === value) ?? OPTIONS[0];

  return (
    <>
      <Pressable onPress={() => setOpen(true)} style={s.btn} accessibilityLabel="Sort recordings">
        <Ionicons name="swap-vertical" size={15} color={C.blue} />
        <Text style={s.btnTxt}>{current.label}</Text>
        <Ionicons name="chevron-down" size={14} color={C.blue} />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        {/* Tapping the dark backdrop closes the menu */}
        <Pressable style={s.back} onPress={() => setOpen(false)}>
          <Pressable style={[s.sheet, { paddingBottom: insets.bottom + 16 }]} onPress={() => {}}>
            <Text style={s.title}>Sort by</Text>
            {OPTIONS.map((o) => {
              const on = o.key === value;
              return (
                <Pressable key={o.key} style={[s.row, on && s.rowOn]} onPress={() => { onChange(o.key); setOpen(false); }}>
                  <Text style={[s.label, on && { color: C.navy, fontFamily: F.s }]}>{o.label}</Text>
                  {on && <Ionicons name="checkmark" size={20} color={C.navy} />}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  btn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.tint, borderRadius: 16, paddingHorizontal: 12, height: 32 },
  btnTxt: { fontFamily: F.m, fontSize: 13, color: C.blue },
  back: { flex: 1, backgroundColor: 'rgba(15,25,40,0.45)', justifyContent: 'flex-end', alignItems: 'center' },
  sheet: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, width: '100%', maxWidth: 720 },
  title: { fontFamily: F.s, fontSize: 18, color: C.ink, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 12, borderRadius: 12 },
  rowOn: { backgroundColor: C.tint },
  label: { flex: 1, fontFamily: F.m, fontSize: 16, color: C.ink },
});