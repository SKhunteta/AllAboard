import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';

import { stationLinesForEra } from '@/data';
import type { Era, Station } from '@/data';
import { colors } from '@/theme/colors';
import { ArrivalsPanel } from './ArrivalsPanel';
import { LineBadge } from './LineBadge';
import { StatusBadge } from './StatusBadge';

interface Props {
  station: Station | null;
  era: Era;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}

export function StationSheet({
  station,
  era,
  onClose,
  onPrev,
  onNext,
  canPrev,
  canNext,
}: Props) {
  const sheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['55%', '90%'], []);

  // Open when a station is selected; close when cleared.
  useEffect(() => {
    if (station) sheetRef.current?.snapToIndex(0);
    else sheetRef.current?.close();
  }, [station]);

  const handleChange = useCallback(
    (index: number) => {
      if (index === -1 && station) onClose();
    },
    [onClose, station],
  );

  const lines = station ? stationLinesForEra(station, era) : [];

  return (
    <BottomSheet
      ref={sheetRef}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      onChange={handleChange}
      backgroundStyle={styles.sheetBg}
      handleIndicatorStyle={styles.handle}
    >
      {station && (
        <BottomSheetScrollView contentContainerStyle={styles.content}>
          <View style={styles.headerRow}>
            <View style={styles.headerText}>
              <Text style={styles.name}>{station.name}</Text>
              <Text style={styles.neighborhood}>{station.neighborhood}</Text>
            </View>
            <StatusBadge station={station} />
          </View>

          {lines.length > 0 && (
            <View style={styles.lineRow}>
              {lines.map((id) => (
                <LineBadge key={id} lineId={id} />
              ))}
            </View>
          )}

          <Text style={styles.blurb}>{station.blurb}</Text>

          {station.notableFact ? (
            <View style={styles.factCard}>
              <Text style={styles.factTitle}>Did you know?</Text>
              <Text style={styles.factText}>{station.notableFact}</Text>
            </View>
          ) : null}

          {station.status === 'open' && (
            <View style={styles.arrivalsSection}>
              <Text style={styles.sectionTitle}>Live arrivals</Text>
              <ArrivalsPanel station={station} />
            </View>
          )}

          <View style={styles.navRow}>
            <Pressable
              onPress={onPrev}
              disabled={!canPrev}
              style={[styles.navButton, !canPrev && styles.navButtonDisabled]}
              accessibilityRole="button"
            >
              <Text style={[styles.navLabel, !canPrev && styles.navLabelDisabled]}>‹ Previous</Text>
            </Pressable>
            <Pressable
              onPress={onNext}
              disabled={!canNext}
              style={[styles.navButton, !canNext && styles.navButtonDisabled]}
              accessibilityRole="button"
            >
              <Text style={[styles.navLabel, !canNext && styles.navLabelDisabled]}>Next ›</Text>
            </Pressable>
          </View>
        </BottomSheetScrollView>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheetBg: { backgroundColor: colors.surface },
  handle: { backgroundColor: colors.border, width: 44 },
  content: { paddingHorizontal: 20, paddingBottom: 40, gap: 14 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  headerText: { flex: 1 },
  name: { fontSize: 22, fontWeight: '800', color: colors.text },
  neighborhood: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  lineRow: { flexDirection: 'row', gap: 8 },
  blurb: { fontSize: 15, lineHeight: 22, color: colors.text },
  factCard: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  factTitle: { fontSize: 13, fontWeight: '800', color: colors.accent, textTransform: 'uppercase' },
  factText: { fontSize: 14, lineHeight: 20, color: colors.text },
  arrivalsSection: { gap: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  navRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  navButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
  },
  navButtonDisabled: { opacity: 0.4 },
  navLabel: { fontWeight: '700', color: colors.text, fontSize: 15 },
  navLabelDisabled: { color: colors.textMuted },
});
