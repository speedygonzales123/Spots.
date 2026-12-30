import { LinearGradient as Gradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import type { Bar } from './stats';
import { studio, studioType } from './theme';

// Diagramme des Tabs „Zahlen“. Rosa gehört dem gewählten Event, Grau dem Vergleich. Gerechnet wird in stats.ts und sales.ts.

const shortDay = new Intl.DateTimeFormat('de-DE', { timeZone: 'UTC', day: '2-digit', month: '2-digit' });
export const dayLabel = (day: string) => shortDay.format(new Date(`${day}T12:00:00Z`));

const MINI_WIDTH = 76, MINI_HEIGHT = 32;
/** Kleine Kurve neben einer Zahl. Nur Form, keine Werte; für Screenreader steht die Zahl daneben. */
export function MiniLine({ values }: { values: number[] }) {
  if (values.length < 2 || Math.max(...values) <= 0) return <View style={styles.mini} />;
  const max = Math.max(...values);
  const path = values.map((value, index) => `${index === 0 ? 'M' : 'L'}${(2 + (index / (values.length - 1)) * (MINI_WIDTH - 4)).toFixed(1)} ${(MINI_HEIGHT - 3 - (value / max) * (MINI_HEIGHT - 6)).toFixed(1)}`).join(' ');
  return <Svg width={MINI_WIDTH} height={MINI_HEIGHT}><Path d={path} fill="none" stroke={studio.accent} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" /></Svg>;
}

export function MiniBars({ values }: { values: number[] }) {
  const max = Math.max(0, ...values);
  if (max <= 0) return <View style={styles.mini} />;
  const slot = MINI_WIDTH / values.length;
  return <Svg width={MINI_WIDTH} height={MINI_HEIGHT}>
    {values.map((value, index) => { const height = Math.max(2, (value / max) * MINI_HEIGHT); return <Rect key={index} x={index * slot} y={MINI_HEIGHT - height} width={Math.max(1, slot - 2)} height={height} rx={1.5} fill={studio.accent} />; })}
  </Svg>;
}

/** Ring für einen Anteil, 0 bis 1. Groß mit Text in der Mitte, klein als Zeichen neben einer Zahl. */
export function Ring({ share, size = 180, title, text }: { share: number; size?: number; title?: string; text?: string }) {
  const stroke = size > 60 ? 16 : 5;
  const radius = (size - stroke) / 2;
  const length = 2 * Math.PI * radius;
  const part = Math.max(0, Math.min(1, share));
  return <View accessible={!!title} accessibilityLabel={title ? `${title} ${text ?? ''}` : undefined} style={[styles.ring, { width: size, height: size }]}>
    <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
      <Circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#ffffff1f" strokeWidth={stroke} />
      {part > 0 && <Circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={studio.accent} strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={`${length * part} ${length}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />}
    </Svg>
    {title && <Text maxFontSizeMultiplier={1.2} style={styles.ringTitle}>{title}</Text>}
    {text && <Text maxFontSizeMultiplier={1.2} style={styles.ringText}>{text}</Text>}
  </View>;
}

/** Ein Balken aus zwei Teilen: was euch bleibt und die Provision. */
export function SplitBar({ share }: { share: number }) {
  return <View style={styles.split}>
    <Gradient colors={studio.accentFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[styles.splitPart, { flex: Math.max(0.001, share) }]} />
    <View style={[styles.splitPart, styles.splitRest, { flex: Math.max(0.001, 1 - share) }]} />
  </View>;
}

export type Column = { key: string; /** Unter dem Balken; ohne: nur beim Antippen. */ label?: string; name: string; value: number };
/** Senkrechte Balken, z. B. pro Tag oder Wochentag. Oben steht der höchste, nach dem Antippen der gewählte Wert. */
export function Columns({ items, format, unit }: { items: Column[]; format: (value: number) => string; unit: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const max = Math.max(1, ...items.map((item) => item.value));
  const best = items.reduce<Column | null>((top, item) => item.value > (top?.value ?? 0) ? item : top, null);
  const shown = items.find((item) => item.key === selected) ?? best;
  return <View style={styles.columns}>
    <Text style={styles.columnsRead}>{shown ? <><Text style={styles.strong}>{format(shown.value)}</Text> {unit} · {shown.name}</> : 'Noch keine Werte'}</Text>
    <View style={styles.plotRow}>
      {items.map((item) => <Pressable key={item.key} accessibilityRole="button" accessibilityLabel={`${item.name}: ${format(item.value)} ${unit}`} onPress={() => setSelected(selected === item.key ? null : item.key)} style={styles.slotColumn}>
        <View style={[styles.column, { height: item.value > 0 ? Math.max(4, (item.value / max) * 110) : 2 }, item.key === shown?.key && item.value > 0 && styles.columnOn]} />
      </Pressable>)}
    </View>
    {items.some((item) => item.label) && <View style={styles.labels}>{items.map((item) => <Text key={item.key} numberOfLines={1} maxFontSizeMultiplier={1.2} style={styles.columnLabel}>{item.label ?? ''}</Text>)}</View>}
  </View>;
}

/** Waagerechter Balken mit Name und Wert, für den Vergleich von Events. */
export function BarRow({ label, hint, value, share, strong, onPress }: { label: string; hint?: string; value: string; share: number; strong?: boolean; onPress?: () => void }) {
  return <Pressable accessibilityRole={onPress ? 'button' : 'text'} accessibilityLabel={`${label}: ${value}${hint ? `, ${hint}` : ''}`} disabled={!onPress} onPress={onPress} style={({ pressed }) => [styles.barRow, pressed && styles.pressed]}>
    <View style={styles.barHead}>
      <Text numberOfLines={1} style={styles.barLabel}>{label}</Text>
      <Text style={styles.barValue}>{value}</Text>
    </View>
    <View style={styles.track}><View style={[styles.trackFill, strong && styles.trackOn, { width: `${Math.max(0, Math.min(1, share)) * 100}%` }]} /></View>
    {hint && <Text style={styles.axisLabel}>{hint}</Text>}
  </Pressable>;
}

const HEIGHT = 190;
/** Die Kurve steigt bis zur Summe des Zeitraums. Gestrichelt: was bei früheren Events üblich war. Tippen zeigt den Stand eines Tages. */
export function Curve({ bars, values, usual, format, caption, endLabel, delta }: {
  bars: Bar[]; /** Laufende Summen, eine pro Punkt. */ values: number[]; usual: number[] | null; format: (value: number) => string;
  caption: string; endLabel: string; delta: { label: string; trend: 'up' | 'down' | 'same' } | null;
}) {
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const max = Math.max(1, ...values, ...(usual ?? []));
  const x = (index: number) => values.length > 1 ? 5 + (index / (values.length - 1)) * (width - 10) : width / 2;
  const y = (value: number) => HEIGHT - 4 - (value / max) * (HEIGHT - 16);
  const line = (list: number[]) => list.map((value, index) => `${index === 0 ? 'M' : 'L'}${x(index).toFixed(1)} ${y(value).toFixed(1)}`).join(' ');
  const at = selected ?? values.length - 1;
  const bar = bars[at];
  return <View style={styles.columns}>
    <View style={styles.readout}>
      <Text maxFontSizeMultiplier={1.3} style={styles.readoutValue}>{format(values[at] ?? 0)}</Text>
      <Text style={styles.readoutCaption}>{selected === null || !bar ? caption : `bis ${dayLabel(bar.to)}`}</Text>
      {selected === null && delta && <Text style={[styles.delta, delta.trend === 'up' && styles.up, delta.trend === 'down' && styles.down]}>{delta.label}</Text>}
    </View>
    <View onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)} style={styles.plot}>
      {width > 0 && values.length > 0 && <Svg width={width} height={HEIGHT}>
        <Defs><LinearGradient id="area" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={studio.accent} stopOpacity={0.38} /><Stop offset="1" stopColor={studio.accent} stopOpacity={0} /></LinearGradient></Defs>
        <Path d={`${line(values)} L${x(values.length - 1).toFixed(1)} ${HEIGHT} L${x(0).toFixed(1)} ${HEIGHT} Z`} fill="url(#area)" />
        {usual && <Path d={line(usual)} fill="none" stroke={studio.muted} strokeWidth={1.5} strokeDasharray="4 5" />}
        <Path d={line(values)} fill="none" stroke={studio.accent} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        {selected !== null && <Line x1={x(at)} x2={x(at)} y1={0} y2={HEIGHT} stroke={studio.muted} strokeWidth={1} />}
        <Circle cx={x(at)} cy={y(values[at])} r={5} fill={studio.text} />
      </Svg>}
      <View style={styles.slots}>
        {bars.map((item, index) => <Pressable key={item.from} accessibilityRole="button" accessibilityLabel={`Bis ${dayLabel(item.to)}: ${format(values[index])}`} onPress={() => setSelected(selected === index ? null : index)} style={styles.slot} />)}
      </View>
    </View>
    <View style={styles.axis}>
      <Text style={styles.axisLabel}>{bars[0] ? dayLabel(bars[0].from) : ''}</Text>
      <Text style={styles.axisLabel}>{endLabel}</Text>
    </View>
    {usual && <View style={styles.legend}>
      <View style={styles.legendLine} /><Text style={styles.axisLabel}>Dieses Event</Text>
      <View style={[styles.legendLine, styles.legendUsual]} /><Text style={styles.axisLabel}>Sonst üblich</Text>
    </View>}
  </View>;
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.7 },
  mini: { width: MINI_WIDTH, height: MINI_HEIGHT },
  ring: { alignItems: 'center', justifyContent: 'center' },
  ringTitle: { fontSize: 38, lineHeight: 44, fontWeight: '800', letterSpacing: -1.2, color: studio.text, fontVariant: ['tabular-nums'] },
  ringText: { ...studioType.small, color: studio.muted },
  split: { flexDirection: 'row', gap: 3, height: 14 },
  splitPart: { height: 14, borderRadius: 7 },
  splitRest: { backgroundColor: '#ffffff40' },
  columns: { gap: 8 },
  columnsRead: { ...studioType.small, color: studio.muted },
  strong: { fontSize: 20, fontWeight: '800', color: studio.text },
  plotRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 114 },
  slotColumn: { flex: 1, height: 114, justifyContent: 'flex-end' },
  column: { borderTopLeftRadius: 4, borderTopRightRadius: 4, backgroundColor: '#ff4ab866' },
  columnOn: { backgroundColor: studio.accent },
  labels: { flexDirection: 'row', gap: 3 },
  columnLabel: { ...studioType.small, fontSize: 12, flex: 1, textAlign: 'center', color: studio.faint },
  barRow: { gap: 6, paddingVertical: 8 },
  barHead: { flexDirection: 'row', alignItems: 'baseline', gap: 12 },
  barLabel: { ...studioType.body, flex: 1, fontWeight: '600', color: studio.text },
  barValue: { fontSize: 16, lineHeight: 21, fontWeight: '800', color: studio.text, fontVariant: ['tabular-nums'] },
  track: { height: 10, borderRadius: 5, overflow: 'hidden', backgroundColor: studio.panelHigh },
  trackFill: { height: 10, borderRadius: 5, backgroundColor: '#ff4ab866' },
  trackOn: { backgroundColor: studio.accent },
  readout: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 },
  readoutValue: { ...studioType.number, color: studio.text },
  readoutCaption: { ...studioType.small, color: studio.muted },
  delta: { ...studioType.small, fontWeight: '700', color: studio.muted },
  up: { color: studio.green },
  down: { color: studio.amber },
  plot: { height: HEIGHT },
  slots: { ...StyleSheet.absoluteFill, flexDirection: 'row' },
  slot: { flex: 1 },
  axis: { flexDirection: 'row', justifyContent: 'space-between' },
  axisLabel: { ...studioType.small, fontSize: 12, color: studio.faint },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendLine: { width: 16, height: 3, borderRadius: 2, backgroundColor: studio.accent },
  legendUsual: { height: 0, marginLeft: 8, borderRadius: 0, backgroundColor: 'transparent', borderTopWidth: 1.5, borderStyle: 'dashed', borderColor: studio.muted },
});
