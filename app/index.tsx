import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EraSegmentedControl } from '@/components/EraSegmentedControl';
import { LineFilterChips } from '@/components/LineFilterChips';
import { LinkMap } from '@/components/LinkMap';
import { StationSheet } from '@/components/StationSheet';
import { useTrackerState } from '@/state/useTrackerState';
import { colors } from '@/theme/colors';

export default function MapScreen() {
  const insets = useSafeAreaInsets();
  const {
    system,
    era,
    setEra,
    activeLines,
    toggleLineFilter,
    selectedStation,
    selectStation,
    clearSelection,
    navigateStation,
    canNavigatePrev,
    canNavigateNext,
    mapRef,
  } = useTrackerState();

  return (
    <View style={styles.container}>
      <LinkMap
        system={system}
        era={era}
        activeLines={activeLines}
        selectedStationId={selectedStation?.id ?? null}
        onSelectStation={selectStation}
        mapRef={mapRef}
      />

      {/* Top overlay: title + controls. */}
      <View style={[styles.overlay, { paddingTop: insets.top + 8 }]} pointerEvents="box-none">
        <View style={styles.headerRow}>
          <Text style={styles.title}>AllAboard</Text>
          <Link href="/about" asChild>
            <Pressable style={styles.aboutButton} accessibilityRole="button">
              <Text style={styles.aboutLabel}>About</Text>
            </Pressable>
          </Link>
        </View>
        <View style={styles.controls}>
          <EraSegmentedControl era={era} onChange={setEra} />
          <LineFilterChips era={era} activeLines={activeLines} onToggle={toggleLineFilter} />
        </View>
      </View>

      <StationSheet
        station={selectedStation}
        era={era}
        onClose={clearSelection}
        onPrev={() => navigateStation(-1)}
        onNext={() => navigateStation(1)}
        canPrev={canNavigatePrev}
        canNext={canNavigateNext}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surfaceMuted },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.text,
    textShadowColor: 'rgba(255,255,255,0.8)',
    textShadowRadius: 6,
  },
  aboutButton: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  aboutLabel: { fontWeight: '700', color: colors.text },
  controls: { gap: 10 },
});
