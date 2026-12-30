import { useEventStats, useEventStatsDaily, useStudioRefresh } from './hooks';
import { openNumbers } from './routes';
import { StatsView } from './StatsView';
import { useStudio } from './StudioContext';

/** Tab „Zahlen“: lädt die Summen (SQL 26) und die Tageswerte (SQL 38), gezeigt werden sie in StatsView. */
export default function StatsScreen() {
  const { organizer, events, numbersEvent, setNumbersEvent } = useStudio();
  const stats = useEventStats(organizer?.id, events);
  const daily = useEventStatsDaily(organizer?.id, events);
  const refresh = useStudioRefresh();
  if (!organizer) return null;
  return <StatsView events={events} rows={stats.rows} daily={daily.rows} error={stats.error ?? daily.error} refresh={refresh} choice={numbersEvent} onChoose={setNumbersEvent} onOpen={openNumbers} />;
}
