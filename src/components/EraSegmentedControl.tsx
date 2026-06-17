import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';
import type { Era } from '@/data';

const OPTIONS: { value: Era; label: string }[] = [
  { value: 'current', label: 'Present' },
  { value: 'future', label: 'Future' },
];

export function EraSegmentedControl({
  era,
  onChange,
}: {
  era: Era;
  onChange: (era: Era) => void;
}) {
  return (
    <View style={styles.container}>
      {OPTIONS.map((opt) => {
        const selected = opt.value === era;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[styles.segment, selected && styles.segmentSelected]}
            accessibilityRole="button"
            accessibilityState={{ selected }}
          >
            <Text style={[styles.label, selected && styles.labelSelected]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    borderRadius: 999,
    padding: 3,
  },
  segment: {
    flex: 1,
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  segmentSelected: {
    backgroundColor: colors.surface,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  label: {
    fontWeight: '600',
    color: colors.textMuted,
    fontSize: 14,
  },
  labelSelected: {
    color: colors.text,
  },
});
