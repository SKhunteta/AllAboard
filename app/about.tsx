import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>AllAboard</Text>
      <Text style={styles.body}>
        AllAboard is an interactive map of the Seattle region’s Sound Transit Link light rail
        network. Explore stations across the present and future (ST3) network, filter by line,
        and check live arrivals at open stations.
      </Text>

      <View style={styles.disclaimerCard}>
        <Text style={styles.disclaimerTitle}>Not affiliated with Sound Transit</Text>
        <Text style={styles.disclaimerBody}>
          AllAboard is an independent project and is not affiliated with, endorsed by, or
          sponsored by Sound Transit or any transit agency. Line names, colors, and station
          data are based on publicly available information. Service information is provided for
          convenience and may not be accurate — always confirm with official sources before
          traveling.
        </Text>
      </View>

      <Text style={styles.h2}>Live arrivals</Text>
      <Text style={styles.body}>
        Arrival times are powered by the OneBusAway real-time feed and refresh roughly every 30
        seconds while a station is open on screen. When data isn’t available, the app shows a
        graceful “unavailable” state rather than an error.
      </Text>

      <Text style={styles.footer}>Made by Shrey · builtbyshrey.com</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  content: { padding: 20, gap: 14 },
  h1: { fontSize: 26, fontWeight: '900', color: colors.text },
  h2: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 6 },
  body: { fontSize: 15, lineHeight: 22, color: colors.text },
  disclaimerCard: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 12,
    padding: 16,
    gap: 6,
    borderLeftWidth: 4,
    borderLeftColor: colors.statusConstruction,
  },
  disclaimerTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
  disclaimerBody: { fontSize: 14, lineHeight: 20, color: colors.textMuted },
  footer: { fontSize: 13, color: colors.textMuted, marginTop: 10 },
});
