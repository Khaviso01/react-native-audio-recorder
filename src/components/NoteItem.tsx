import React, { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { C, F } from '../theme';
import { fmt, when } from '../utils/format';
import type { Note } from '../types';
import type { Player } from '../hooks/usePlayer';

interface Props { note: Note; player: Player; onRename: () => void; onDelete: () => void }

export default function NoteItem({ note, player, onRename, onDelete }: Props) {
  const trackW = useRef<number>(1);
  const open = player.activeId === note.id; // true while this note is loaded in the player
  const { pb, rate } = player;
  const dur = open && pb.dur ? pb.dur : note.duration;
  const pct = open && pb.dur ? Math.min(1, pb.pos / pb.dur) : 0;
  const playing = open && pb.playing;

  return (
    <View style={s.item}>
      <View style={s.row}>
        <View style={{ flex: 1 }}>
          <Text style={s.name} numberOfLines={1}>{note.name}</Text>
          <Text style={s.sub}>{when(note.createdAt)}</Text>
        </View>
        <Text style={s.dur}>{fmt(open ? pb.pos : dur)}{open ? ` / ${fmt(dur)}` : ''}</Text>
        {/* Small play button only shows before playback starts */}
        {!open && (
          <Pressable onPress={() => player.play(note)} style={s.play} hitSlop={8} accessibilityLabel="Play">
            <Ionicons name="play" size={16} color={C.blue} style={{ marginLeft: 2 }} />
          </Pressable>
        )}
      </View>

      {open && (
        <View style={{ marginTop: 14 }}>
          {/* Seek bar: tap anywhere to jump */}
          <Pressable style={s.track} onLayout={(e) => (trackW.current = e.nativeEvent.layout.width)}
            onPress={(e) => player.seek((e.nativeEvent.locationX / trackW.current) * pb.dur)}>
            <View pointerEvents="none" style={s.bar} />
            <View pointerEvents="none" style={[s.fill, { width: `${pct * 100}%` }]} />
          </Pressable>

          <View style={s.ctrls}>
            {/* Left slot: speed */}
            <View style={[s.side, { alignItems: 'flex-start' }]}>
              <Pressable onPress={() => player.cycleRate()} style={s.chip}><Text style={s.chipTxt}>{rate}×</Text></Pressable>
            </View>

            {/* Centre: back 10s, play/pause, forward 10s */}
            <View style={s.center}>
              <Pressable onPress={() => player.skip(-10000)} hitSlop={8} style={s.skip} accessibilityLabel="Back 10 seconds">
                <Ionicons name="play-back" size={22} color={C.navy} />
                <Text style={s.skipTxt}>10s</Text>
              </Pressable>
              <Pressable onPress={() => player.play(note)} style={s.main} accessibilityLabel={playing ? 'Pause' : 'Resume'}>
                <Ionicons name={playing ? 'pause' : 'play'} size={26} color="#fff" style={{ marginLeft: playing ? 0 : 3 }} />
              </Pressable>
              <Pressable onPress={() => player.skip(10000)} hitSlop={8} style={s.skip} accessibilityLabel="Forward 10 seconds">
                <Ionicons name="play-forward" size={22} color={C.navy} />
                <Text style={s.skipTxt}>10s</Text>
              </Pressable>
            </View>

            {/* Right slot: stop (same width as the left slot so the centre stays centred) */}
            <View style={[s.side, { alignItems: 'flex-end' }]}>
              <Pressable onPress={player.stop} hitSlop={8}><Ionicons name="stop" size={22} color={C.navy} /></Pressable>
            </View>
          </View>
        </View>
      )}

      <View style={s.actions}>
        <Pressable onPress={onRename} style={s.act}><Ionicons name="pencil" size={14} color={C.mute} /></Pressable>
        <Pressable onPress={onDelete} style={s.act}><Ionicons name="trash-outline" size={15} color={C.danger} /></Pressable>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  item: { backgroundColor: C.card, borderRadius: 14, borderWidth: 1, borderColor: C.line, padding: 14, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  name: { fontFamily: F.s, fontSize: 15, color: C.ink },
  sub: { fontFamily: F.r, fontSize: 13, color: C.mute, marginTop: 3 },
  dur: { fontFamily: F.m, fontSize: 14, color: C.ink },
  play: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.5, borderColor: C.blue, alignItems: 'center', justifyContent: 'center' },
  track: { height: 22, justifyContent: 'center' },
  bar: { height: 4, backgroundColor: C.line, borderRadius: 2 },
  fill: { height: 4, backgroundColor: C.blue, borderRadius: 2, position: 'absolute', left: 0 },
  ctrls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 },
  side: { width: 56 },
  center: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  skip: { alignItems: 'center' },
  skipTxt: { fontFamily: F.m, fontSize: 10, color: C.navy, marginTop: 1 },
  main: { width: 52, height: 52, borderRadius: 26, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center',
    shadowColor: C.navy, shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 5 },
  chip: { backgroundColor: C.tint, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 5 },
  chipTxt: { fontFamily: F.s, fontSize: 13, color: C.navy },
  actions: { flexDirection: 'row', gap: 18, marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: C.line },
  act: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  actTxt: { fontFamily: F.m, fontSize: 13, color: C.mute },
});