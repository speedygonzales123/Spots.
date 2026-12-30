import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { EventStats, EventStatsDay } from '../organizer/organizerApi';
import { BarRow, Columns, Curve, dayLabel, Ring, SplitBar } from './Charts';
import { count, dayFormat, share } from './format';
import { Funnel } from './Funnel';
import { salesAsDays, topics, type Numbers, type Topic } from './numbers';
import { openEvent } from './routes';
import { COMMISSION_PERCENT, euro, settle, type EventSales } from './sales';
import { shareEvent } from './share';
import { change, daysBetween, HISTORY_DAYS, historyBars, historyLength, nextStep, pace, periodLabels, periodTotals, runningTotal, usualCurve, viewsByWeekday, type Period } from './stats';
import { studio, studioType } from './theme';
import { Chip, ErrorNote, Pill, SectionTitle, Segmented, StudioButton, StudioPage, studioStyles } from './ui';

const wholeNumber = (value: number) => count.format(Math.round(value));
const paceText = { ahead: 'Mehr Aufrufe als sonst um diese Zeit.', even: 'Etwa so viele Aufrufe wie sonst um diese Zeit.', behind: 'Weniger Aufrufe als sonst um diese Zeit.' } as const;
type PageProps = { numbers: Numbers; daily: EventStatsDay[] };

function Fact({ label, value }: { label: string; value: string }) {
  return <View accessible style={styles.fact}><Text style={styles.factLabel}>{label}</Text><Text style={styles.factValue}>{value}</Text></View>;
}

/** Große Kurve mit Zeitraum. `source` trägt den gezeigten Wert in `views`. */
function CurvePanel({ numbers, source, name, format, usualFrom }: { numbers: Numbers; source: EventStatsDay[]; name: string; format: (value: number) => string; /** Tageswerte aller Events für „Sonst üblich“. */ usualFrom?: EventStatsDay[] }) {
  const [period, setPeriod] = useState<Period>('30');
  const { ended, end, today, selected, planned, past } = numbers;
  if (ended && daysBetween(end, today) + 30 > HISTORY_DAYS) return <Text style={studioStyles.muted}>Den Verlauf gibt es nur für die letzten zwölf Monate.</Text>;
  const length = ended ? 30 : period === 'all' ? historyLength(source, today) : Number(period);
  const bars = historyBars(source, end, length);
  const before = ended || period === 'all' ? null : periodTotals(source, today, length);
  return <>
    <Curve key={length} bars={bars} values={runningTotal(bars.map((bar) => bar.views))} format={format}
      usual={usualFrom && planned && selected ? usualCurve(selected, past, usualFrom, bars, today) : null}
      caption={ended ? `${name} bis zum Tag danach` : `${name} in ${length} Tagen`} endLabel={end === today ? 'Heute' : 'Tag danach'}
      delta={before ? change(before.current.views, before.previous.views) : null} />
    {!ended && <Segmented options={periodLabels} value={period} onChange={setPeriod} />}
  </>;
}

function Revenue({ numbers }: PageProps) {
  const { money, sum } = numbers;
  return <>
    <View style={styles.block}>
      <Text style={studioStyles.muted}>Bleibt für euch</Text>
      <Text numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.2} style={styles.big}>{euro(money.netCents)}</Text>
      <SplitBar share={money.grossCents > 0 ? money.netCents / money.grossCents : 1} />
    </View>
    <View>
      <Fact label="Einnahmen" value={euro(money.grossCents)} />
      <Fact label={`Provision von Spots (${COMMISSION_PERCENT} %)`} value={`−${euro(money.commissionCents)}`} />
      {sum.sold > 0 && <Fact label="Einnahmen pro Ticket" value={euro(Math.round(sum.grossCents / sum.sold))} />}
    </View>
    <SectionTitle>Verlauf</SectionTitle>
    <CurvePanel numbers={numbers} source={salesAsDays(numbers.salesDays, 'grossCents')} name="Einnahmen" format={euro} />
    <Text style={studioStyles.faint}>Vor Steuern. Die Kurve zeigt die Einnahmen vor der Provision.</Text>
  </>;
}

function Tickets({ numbers }: PageProps) {
  const { sum, end } = numbers;
  const days = historyBars(salesAsDays(numbers.salesDays, 'sold'), end, 14);
  return <>
    <View style={styles.center}>
      {sum.capacity !== null && sum.capacity > 0
        ? <Ring share={sum.sold / sum.capacity} title={count.format(sum.sold)} text={`von ${count.format(sum.capacity)}`} />
        : <Text style={styles.big}>{count.format(sum.sold)}</Text>}
    </View>
    <View>
      <Fact label="Verkauft" value={count.format(sum.sold)} />
      {sum.capacity !== null && <Fact label={numbers.ended ? 'Nicht verkauft' : 'Noch frei'} value={count.format(Math.max(0, sum.capacity - sum.sold))} />}
      {sum.capacity !== null && <Fact label="Ausgelastet" value={share(sum.sold, sum.capacity) ?? '–'} />}
    </View>
    <SectionTitle>Verkauft pro Tag</SectionTitle>
    <Columns unit="Tickets" format={wholeNumber} items={days.map((day, index) => ({ key: day.from, name: dayLabel(day.from), value: day.views, label: index % 3 === 1 ? dayLabel(day.from).slice(0, 3) : undefined }))} />
  </>;
}

const attendance = (sale: EventSales) => sale.guests !== null && sale.sold > 0 ? sale.guests / sale.sold : null;
function Guests({ numbers }: PageProps) {
  const { sum, sold, past, allSales, selected } = numbers;
  // Bei „Alle Events“ zählen nur Tickets von Events, bei denen der Einlass schon lief.
  const tickets = sold.filter((sale) => sale.guests !== null).reduce((total, sale) => total + sale.sold, 0);
  const history = past.flatMap((row) => { const sale = allSales?.find((item) => item.eventId === row.eventId); const part = sale ? attendance(sale) : null; return sale && part !== null ? [{ row, sale, part }] : []; }).slice(0, 6);
  return <>
    {sum.guests === null
      ? <View style={styles.center}><Ring share={0} title="–" text="Einlass noch zu" /></View>
      : <>
          <View style={styles.center}><Ring share={tickets > 0 ? sum.guests / tickets : 0} title={share(sum.guests, tickets) ?? '–'} text="sind gekommen" /></View>
          <View>
            <Fact label="Eingelassen" value={count.format(sum.guests)} />
            <Fact label="Tickets verkauft" value={count.format(tickets)} />
            <Fact label={numbers.ended || !selected ? 'Nicht gekommen' : 'Noch nicht da'} value={count.format(Math.max(0, tickets - sum.guests))} />
          </View>
        </>}
    {history.length > 0 && <>
      <SectionTitle>So viele kamen bisher</SectionTitle>
      <View>{history.map(({ row, sale, part }) => <BarRow key={row.eventId} label={row.title} value={share(sale.guests ?? 0, sale.sold) ?? '–'} hint={`${count.format(sale.guests ?? 0)} von ${count.format(sale.sold)}`} share={part} strong={row.eventId === selected?.eventId} />)}</View>
    </>}
  </>;
}

function Views({ numbers, daily }: PageProps) {
  const { selected, event, total, scoped, planned, past, today, ended } = numbers;
  const plan = planned && selected ? pace(selected, past, daily, today) : null;
  const step = event && !ended ? nextStep(event, plan, today) : null;
  const weekdays = viewsByWeekday(scoped);
  return <>
    <CurvePanel numbers={numbers} source={scoped} name="Aufrufe" format={wholeNumber} usualFrom={daily} />
    {plan && <Text style={studioStyles.body}>{paceText[plan.verdict]}</Text>}
    {step && event && <View style={styles.step}>
      <Text style={studioStyles.body}>{step.text}</Text>
      <StudioButton small variant="secondary" label={step.label} onPress={() => step.action.kind === 'share' ? void shareEvent(event) : openEvent(event.id, step.action.kind === 'part' ? step.action.part : undefined)} />
    </View>}
    {weekdays && <>
      <SectionTitle>Wann Gäste schauen</SectionTitle>
      <Columns unit="Aufrufe" format={wholeNumber} items={weekdays.map((day) => ({ key: day.label, name: day.label, label: day.label, value: day.value }))} />
    </>}
    <SectionTitle>Was danach passiert</SectionTitle>
    <Funnel views={total.views} saves={total.saves} ticketClicks={total.ticketClicks} />
    <View><Fact label="Shots von Gästen" value={count.format(total.snaps)} /></View>
    <Text style={studioStyles.faint}>Aufrufe und Ticket-Klicks zählen pro Gerät höchstens einmal am Tag. „Gemerkt“ zählt Merklisten mit Konto. Über einzelne Personen speichern wir nichts.</Text>
  </>;
}

type CompareKey = 'net' | 'sold' | 'guests' | 'views';
const compareLabels: Record<CompareKey, string> = { net: 'Übrig', sold: 'Tickets', guests: 'Gäste', views: 'Aufrufe' };
function Compare({ numbers, onChoose }: PageProps & { onChoose: (id: string) => void }) {
  const { live, allSales, past, comes, selected } = numbers;
  const [wanted, setWanted] = useState<CompareKey>('net');
  const key: CompareKey = allSales ? wanted : 'views';
  const valueOf = (row: EventStats): number | null => {
    if (key === 'views') return row.views;
    const sale = allSales?.find((item) => item.eventId === row.eventId);
    return !sale ? null : key === 'net' ? settle([sale]).netCents : key === 'sold' ? sale.sold : sale.guests;
  };
  const format = key === 'net' ? euro : wholeNumber;
  const max = Math.max(1, ...live.map((row) => valueOf(row) ?? 0));
  // Der Schnitt zählt nur vergangene Events: Bei kommenden läuft der Verkauf noch.
  const done = past.map(valueOf).filter((value) => value !== null);
  const average = done.length > 1 ? done.reduce((sum, value) => sum + value, 0) / done.length : null;
  return <>
    {allSales && <View style={styles.chips}>{(Object.keys(compareLabels) as CompareKey[]).map((item) => <Chip key={item} label={compareLabels[item]} selected={key === item} onPress={() => setWanted(item)} />)}</View>}
    {average !== null && <View style={styles.block}>
      <Text style={studioStyles.muted}>Im Schnitt pro vergangenem Event</Text>
      <Text numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.2} style={styles.big}>{format(key === 'net' ? Math.round(average / 100) * 100 : average)}</Text>
    </View>}
    <View>{live.map((row) => { const value = valueOf(row); return <BarRow key={row.eventId} label={row.title} hint={`${dayFormat.format(new Date(row.startsAt))}${comes(row) ? ' · Kommt noch' : ''}`} value={value === null ? '–' : format(value)}
      share={(value ?? 0) / max} strong={row.eventId === selected?.eventId} onPress={() => onChoose(row.eventId)} />; })}</View>
  </>;
}

type Props = PageProps & { topic: Topic; error: string | null; refresh: { refreshing: boolean; onRefresh: () => void }; onBack: () => void; onChoose: (id: string) => void };
/** Unterseiten von „Zahlen“: je ein Thema, ein großes Diagramm, wenige Zeilen. */
export function NumbersView({ topic, numbers, daily, error, refresh, onBack, onChoose }: Props) {
  const { selected, hasSales, test } = numbers;
  const page = { numbers, daily };
  const needsSales = topic === 'revenue' || topic === 'tickets' || topic === 'guests';
  const subtitle = topic === 'compare' ? undefined : selected ? `${selected.title} · ${dayFormat.format(new Date(selected.startsAt))}` : 'Alle Events';
  return <StudioPage title={topics[topic]} subtitle={subtitle} onBack={onBack} bottomInset={32} onRefresh={refresh.onRefresh} refreshing={refresh.refreshing}>
    {error && <ErrorNote message={error} onRetry={refresh.onRefresh} busy={refresh.refreshing} />}
    {test && topic !== 'views' && <Pill tone="amber" label="TEST · Verkauf und Gäste sind Beispiele" />}
    {needsSales && !hasSales ? <Text style={studioStyles.muted}>Zahlen dazu gibt es, sobald ihr Tickets über Spots verkauft.</Text>
      : topic === 'revenue' ? <Revenue {...page} /> : topic === 'tickets' ? <Tickets {...page} /> : topic === 'guests' ? <Guests {...page} />
      : topic === 'views' ? <Views {...page} /> : <Compare {...page} onChoose={onChoose} />}
  </StudioPage>;
}

const styles = StyleSheet.create({
  block: { gap: 6 },
  center: { alignItems: 'center', paddingVertical: 12 },
  big: { fontSize: 48, lineHeight: 54, fontWeight: '800', letterSpacing: -1.6, color: studio.text, fontVariant: ['tabular-nums'] },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 50, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: studio.line },
  factLabel: { ...studioType.body, flex: 1, color: studio.muted },
  factValue: { fontSize: 17, lineHeight: 22, fontWeight: '800', color: studio.text, fontVariant: ['tabular-nums'] },
  step: { gap: 10, paddingLeft: 14, borderLeftWidth: 3, borderLeftColor: studio.accent },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
