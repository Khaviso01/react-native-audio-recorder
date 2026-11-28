import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, F } from '../theme';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// A styled confirmation popup (replaces the browser's default confirm box).
export default function ConfirmDialog({ visible, title, message, confirmLabel = 'Delete', onConfirm, onCancel }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      {/* Tapping the dark backdrop cancels */}
      <Pressable style={s.back} onPress={onCancel}>
        {/* Inner Pressable stops taps on the card from reaching the backdrop */}
        <Pressable style={s.card} onPress={() => {}}>
          <View style={s.iconWrap}>
            <Ionicons name="trash-outline" size={28} color={C.danger} />
          </View>
          <Text style={s.title}>{title}</Text>
          <Text style={s.msg}>{message}</Text>
          <View style={s.row}>
            <Pressable onPress={onCancel} style={[s.btn, s.cancel]}>
              <Text style={[s.txt, { color: C.navy }]}>Cancel</Text>
            </Pressable>
            <Pressable onPress={onConfirm} style={[s.btn, { backgroundColor: C.danger }]}>
              <Text style={[s.txt, { color: '#fff' }]}>{confirmLabel}</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  back: { flex: 1, backgroundColor: 'rgba(15,25,40,0.5)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 24, width: '100%', maxWidth: 400, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 12 },
  iconWrap: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FCE9EC', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  title: { fontFamily: F.s, fontSize: 20, color: C.ink, textAlign: 'center' },
  msg: { fontFamily: F.r, fontSize: 15, lineHeight: 22, color: C.mute, textAlign: 'center', marginTop: 8 },
  row: { flexDirection: 'row', gap: 12, marginTop: 24, width: '100%' },
  btn: { flex: 1, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  cancel: { backgroundColor: C.tint },
  txt: { fontFamily: F.s, fontSize: 15 },
});