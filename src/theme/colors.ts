// App chrome colors. Line colors live in the data layer (LINES[*].color).
export const colors = {
  background: '#0B1F33',
  surface: '#FFFFFF',
  surfaceMuted: '#F2F4F7',
  text: '#0B1F33',
  textMuted: '#5B6B7B',
  textOnDark: '#FFFFFF',
  border: '#D9DEE5',
  accent: '#00A0DF',
  statusOpen: '#1A8F3C',
  statusConstruction: '#C77700',
  statusPlanned: '#6B7280',
};

export type StationStatus = 'open' | 'construction' | 'planned';

export const statusLabel: Record<StationStatus, string> = {
  open: 'Open',
  construction: 'Under Construction',
  planned: 'Planned',
};

export const statusColor: Record<StationStatus, string> = {
  open: colors.statusOpen,
  construction: colors.statusConstruction,
  planned: colors.statusPlanned,
};
