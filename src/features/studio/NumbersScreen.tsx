import { useLocalSearchParams } from 'expo-router';
import { useNow } from '../../hooks/useNow';
import { useEventStats, useEventStatsDaily, useStudioRefresh } from './hooks';
import { numbersOf, topics, type Topic } from './numbers';
import { NumbersView } from './NumbersView';
import { goBack } from './routes';
import { useStudio } from './StudioContext';
import { Empty, ErrorNote, Skeleton, StudioPage } from './ui';

/** /studio/numbers/[topic]: eine Unterseite von „Zahlen“ für das dort gewählte Event. */
export default function NumbersScreen() {
  const { topic: param } = useLocalSearchParams<{ topic: string }>();
  const topic = param in topics ? param as Topic : null;
  const { organizer, events, numbersEvent, setNumbersEvent } = useStudio();
  const now = useNow();
  const stats = useEventStats(organizer?.id, events);
  const daily = useEventStatsDaily(organizer?.id, events);
  const refresh = useStudioRefresh();
  const error = stats.error ?? daily.error;
  if (topic && stats.rows?.length && daily.rows) {
    return <NumbersView topic={topic} numbers={numbersOf({ events, rows: stats.rows, daily: daily.rows, now, choice: numbersEvent })} daily={daily.rows} error={error} refresh={refresh}
      onBack={goBack} onChoose={(id) => { setNumbersEvent(id); goBack(); }} />;
  }
  return <StudioPage title={topic ? topics[topic] : 'Zahlen'} onBack={goBack} onRefresh={refresh.onRefresh} refreshing={refresh.refreshing}>
    {error ? <ErrorNote message={error} onRetry={refresh.onRefresh} busy={refresh.refreshing} />
      : !topic || stats.rows?.length === 0 ? <Empty icon="chart" title="Noch keine Zahlen" /> : <><Skeleton height={180} /><Skeleton height={220} /></>}
  </StudioPage>;
}
