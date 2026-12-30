import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, gutter, radius, space, squircle, type } from '../constants/theme';
import type { SpotEvent } from '../types/events';
import { eventDayLabel } from '../utils/events';
import { PressableScale } from './ui/PressableScale';

type Props = { events: SpotEvent[]; today: string; onOpen: (id: string) => void };

/** Past events of an organizer as one row to swipe sideways, in the look of „Gehypt in …“. */
export function PastEventsRow({ events, today, onOpen }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {events.map((event) => (
        <PressableScale key={event.id} accessibilityRole="link" accessibilityLabel={`${event.title}, ${eventDayLabel(event.startsAt, today)}, öffnen`} onPress={() => onOpen(event.id)} style={styles.item}>
          <View style={styles.image}>
            <Image source={event.image} resizeMode="cover" style={StyleSheet.absoluteFill} accessibilityLabel={event.imageIsPlaceholder ? 'Symbolfoto einer Veranstaltung' : `Eventbild: ${event.title}`} />
          </View>
          <Text numberOfLines={1} style={styles.title}>{event.title}</Text>
          <Text numberOfLines={1} style={styles.meta}>{eventDayLabel(event.startsAt, today)} · {event.location}</Text>
        </PressableScale>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: space.md, paddingHorizontal: gutter },
  item: { width: 136, gap: 2 },
  image: { width: 136, height: 136, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.surface, marginBottom: space.xs, ...squircle },
  title: { ...type.label, fontSize: 14, color: colors.text },
  meta: { ...type.footnote, fontSize: 12, color: colors.faint },
});
