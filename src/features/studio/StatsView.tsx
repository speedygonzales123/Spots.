import { LinearGradient } from 'expo-linear-gradient';
import { useState, type ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '../../components/Icon';
import { squircle } from '../../constants/theme';
import { useNow } from '../../hooks/useNow';
import type { EventStats, EventStatsDay, OrganizerEvent } from '../organizer/organizerApi';
import { MiniBars, MiniLine, Ring, SplitBar } from './Charts';
import { count, countdown, dayFormat, whenLine } from './format';
import { numbersOf, salesAsDays, type Numbers, type Topic } from './numbers';
import { euro, settle } from './sales';
import { historyBars, runningTotal } from './stats';
import { studio, studioType } from './theme';
import { Empty, ErrorNote, MenuRow, Pill, Skeleton, StudioPage, StudioSheet, studioStyles } from './ui';

const MINI_DAYS = 14;

/** Kopf der Seite: der Flyer groß dahinter, damit sofort klar ist, zu welchem Event die Zahlen gehören. Tippen wechselt das Event. */
function EventHeader({ numbers, now, onPress }: { numbers: Numbers; now: number; onPress: () => void }) {
  const { selected, event, live } = numbers;
  const state = !selected ? null : event?.status === 'cancelled' ? 'Abgesagt' : !selected.isPublished ? 'Entwurf' : countdown({ startsAt: selected.startsAt, endsAt: event?.endsAt ?? null }, now).label;
  const title = selected ? selected.title : 'Alle Events';
  return <Pressable accessibilityRole="button" accessibilityLabel={`${title}. Anderes Event wählen`} onPress={onPress} style={({ pressed }) => [styles.head, pressed && styles.pressed]}>
    {event?.imageUrl
      ? <><Image source={{ uri: event.imageUrl }} resizeMode="cover" style={StyleSheet.absoluteFill} /><LinearGradient colors={['#0a090c59', '#0a090c40', '#0a090cf2']} locations={[0, 0.35, 1]} style={StyleSheet.absoluteFill} /></>
      : <LinearGradient colors={studio.accentFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />}
    <View style={styles.headTop}>
      {state ? <View style={styles.tag}><Text maxFontSizeMultiplier={1.3} style={styles.tagText}>{state}</Text></View> : <View />}
      <View style={styles.tag}><Text maxFontSizeMultiplier={1.3} style={styles.tagText}>Wechseln</Text><Icon name="down" size={14} color={studio.text} /></View>
    </View>
    <View style={styles.headCopy}>
      <Text numberOfLines={2} maxFontSizeMultiplier={1.3} style={styles.headTitle}>{title}</Text>
      <Text numberOfLines={1} style={styles.headMeta}>{selected ? whenLine({ startsAt: selected.startsAt, endsAt: event?.endsAt ?? null }) : `${count.format(live.length)} Events zusammen`}</Text>
    </View>
  </Pressable>;
}

/** Eine Kennzahl als Zeile: Name, kleines Diagramm, Zahl. Tippen öffnet die Unterseite. */
function MetricRow({ label, hint, value, chart, last, onPress }: { label: string; hint?: string; value?: string; chart: ReactNode; last?: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={`${label}${value ? `: ${value}` : ''}${hint ? `, ${hint}` : ''}`} onPress={onPress} style={({ pressed }) => [styles.row, !last && styles.rowLine, pressed && styles.pressed]}>
    <View style={styles.rowCopy}>
      <Text numberOfLines={1} style={styles.rowLabel}>{label}</Text>
      {hint && <Text numberOfLines={1} style={studioStyles.faint}>{hint}</Text>}
    </View>
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={styles.rowChart}>{chart}</View>
    {value !== undefined && <Text numberOfLines={1} maxFontSizeMultiplier={1.3} style={styles.rowValue}>{value}</Text>}
    <Icon name="chevron" size={15} color={studio.faint} />
  </Pressable>;
}

type Props = {
  events: OrganizerEvent[];
  /** null = lädt. */
  rows: EventStats[] | null; daily: EventStatsDay[] | null;
  error: string | null;
  refresh: { refreshing: boolean; onRefresh: () => void };
  choice: string | null; onChoose: (id: string) => void; onOpen: (topic: Topic) => void;
};

/**
 * Tab „Zahlen“: auf einen Blick. Oben groß das Event, darunter was übrig bleibt, dann drei Kennzahlen mit kleinem
 * Diagramm und der Weg zum Vergleich. Alles Weitere steht auf den Unterseiten (NumbersScreen.tsx).
 */
export function StatsView({ events, rows, daily, error, refresh, choice, onChoose, onOpen }: Props) {
  const now = useNow();
  const [picking, setPicking] = useState(false);
  const numbers = numbersOf({ events, rows: rows ?? [], daily, now, choice });
  const { sum, money, hasSales, total, selected, eventOf } = numbers;
  const stateOf = (row: EventStats) => eventOf(row.eventId)?.status === 'cancelled' ? ' · Abgesagt' : row.isPublished ? '' : ' · Entwurf';
  const choose = (id: string) => { onChoose(id); setPicking(false); };
  const line = (key: 'views' | 'saves' | 'ticketClicks') => runningTotal(historyBars(numbers.scoped, numbers.end, MINI_DAYS).map((bar) => bar[key]));
  const perDay = historyBars(salesAsDays(numbers.salesDays, 'sold'), numbers.end, MINI_DAYS).map((bar) => bar.views);
  // Kleiner Vergleich: die letzten Events, älteste links.
  const compare = numbers.past.slice(0, 7).reverse().map((row) => { const own = numbers.allSales?.find((item) => item.eventId === row.eventId); return own ? settle([own]).netCents : row.views; });

  return <StudioPage title="Zahlen" onRefresh={refresh.onRefresh} refreshing={refresh.refreshing}>
    {error && <ErrorNote message={error} onRetry={refresh.onRefresh} busy={refresh.refreshing} />}
    {rows === null && !error && <>
      <Skeleton height={176} radius={24} />
      <Skeleton height={130} />
      <Skeleton height={210} />
    </>}
    {rows?.length === 0 && <Empty icon="chart" title="Noch keine Zahlen" text="Sobald ihr ein Event veröffentlicht habt, seht ihr hier, wie es ankommt." />}

    {!!rows?.length && <>
      <EventHeader numbers={numbers} now={now} onPress={() => setPicking(true)} />
      {hasSales && numbers.test && <Pill tone="amber" label="TEST · Verkauf und Gäste sind Beispiele" />}

      <Pressable accessibilityRole="button" onPress={() => onOpen(hasSales ? 'revenue' : 'views')} style={({ pressed }) => [styles.hero, pressed && styles.pressed]}
        accessibilityLabel={hasSales ? `Bleibt für euch: ${euro(money.netCents)}. Einnahmen ansehen` : `Aufrufe: ${count.format(total.views)}. Mehr ansehen`}>
        <View style={styles.heroHead}><Text style={styles.heroLabel}>{hasSales ? 'Bleibt für euch' : 'Aufrufe'}</Text><Icon name="chevron" size={16} color={studio.faint} /></View>
        <Text numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.2} style={styles.heroValue}>{hasSales ? euro(money.netCents) : count.format(total.views)}</Text>
        {hasSales && <>
          <SplitBar share={money.grossCents > 0 ? money.netCents / money.grossCents : 1} />
          <View style={styles.heroHead}>
            <Text style={studioStyles.muted}>{euro(money.grossCents)} Einnahmen</Text>
            <Text style={studioStyles.muted}>{euro(money.commissionCents)} Provision</Text>
          </View>
        </>}
      </Pressable>

      <View>
        {hasSales ? <>
          <MetricRow label="Tickets" hint={sum.capacity !== null ? `von ${count.format(sum.capacity)}` : 'verkauft'} value={count.format(sum.sold)} chart={<MiniBars values={perDay} />} onPress={() => onOpen('tickets')} />
          <MetricRow label="Gäste" hint={sum.guests === null ? 'Einlass noch zu' : 'eingelassen'} value={sum.guests === null ? '–' : count.format(sum.guests)} chart={<Ring size={36} share={sum.guests !== null && sum.sold > 0 ? sum.guests / sum.sold : 0} />} onPress={() => onOpen('guests')} />
          <MetricRow label="Aufrufe" hint="in Spots" value={count.format(total.views)} chart={<MiniLine values={line('views')} />} onPress={() => onOpen('views')} />
        </> : <>
          <MetricRow label="Gemerkt" value={count.format(total.saves)} chart={<MiniLine values={line('saves')} />} onPress={() => onOpen('views')} />
          <MetricRow label="Ticket-Klicks" value={count.format(total.ticketClicks)} chart={<MiniLine values={line('ticketClicks')} />} onPress={() => onOpen('views')} />
        </>}
        {numbers.live.length > 1 && <MetricRow last label="Events vergleichen" chart={<MiniBars values={compare} />} onPress={() => onOpen('compare')} />}
      </View>
      {!hasSales && <Text style={studioStyles.faint}>Einnahmen, Tickets und Gäste erscheinen hier, sobald ihr Tickets über Spots verkauft.</Text>}
    </>}

    <StudioSheet visible={picking} title="Event wählen" onClose={() => setPicking(false)}>
      <MenuRow icon="chart" title="Alle Events" hint="Alles zusammen" onPress={() => choose('all')} />
      {numbers.rows.map((row) => <MenuRow key={row.eventId} icon={row.eventId === selected?.eventId ? 'check' : 'calendar'} title={row.title} hint={`${dayFormat.format(new Date(row.startsAt))}${stateOf(row)}`} onPress={() => choose(row.eventId)} />)}
    </StudioSheet>
  </StudioPage>;
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.8 },
  head: { height: 176, borderRadius: 24, overflow: 'hidden', padding: 16, justifyContent: 'space-between', backgroundColor: studio.panelHigh, ...squircle },
  headTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, minHeight: 30, borderRadius: 15, backgroundColor: '#0a090cb3' },
  tagText: { ...studioType.small, fontWeight: '700', color: studio.text },
  headCopy: { gap: 2 },
  headTitle: { fontSize: 28, lineHeight: 33, fontWeight: '800', letterSpacing: -0.6, color: studio.text },
  headMeta: { ...studioType.body, fontWeight: '600', color: '#ffffffd9' },
  hero: { gap: 8, paddingVertical: 8 },
  heroHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  heroLabel: { ...studioType.body, fontWeight: '600', color: studio.muted },
  heroValue: { fontSize: 56, lineHeight: 62, fontWeight: '800', letterSpacing: -2, color: studio.text, fontVariant: ['tabular-nums'] },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 74, paddingVertical: 12 },
  rowLine: { borderBottomWidth: 1, borderBottomColor: studio.line },
  rowCopy: { flex: 1, gap: 2 },
  rowLabel: { ...studioType.heading, fontSize: 17, color: studio.text },
  rowChart: { width: 76, alignItems: 'center' },
  rowValue: { minWidth: 62, textAlign: 'right', fontSize: 24, lineHeight: 29, fontWeight: '800', letterSpacing: -0.6, color: studio.text, fontVariant: ['tabular-nums'] },
});
