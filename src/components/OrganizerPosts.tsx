import { useRef, useState, type ComponentRef } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions, type ImageSourcePropType } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, gutter, space, type } from '../constants/theme';
import type { PublicOrganizer, PublicOrganizerPost } from '../types/accounts';
import { OrganizerAvatar } from './GalleryPost';
import { IconButton } from './ui/Button';

export type OrganizerPostItem = { post: PublicOrganizerPost; images: ImageSourcePropType[] };

const postDate = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long' });
/** Instagram posts are 4:5. */
const POST_RATIO = 5 / 4;
const COLUMNS = 3;
const GRID_GAP = 2;

/**
 * One post like in the Instagram feed, directly on the page: author line, the pictures edge to edge
 * (swipe sideways, counter and dots), caption „Name Text“ with „mehr“, date. Text-only posts show their
 * text large on a calm dark field. No likes, comments or followers (Spots is no social network).
 */
function FeedPost({ item, organizer, width }: { item: OrganizerPostItem; organizer: PublicOrganizer; width: number }) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const { post, images } = item;
  return (
    <View>
      <View style={styles.head}>
        <OrganizerAvatar organizer={organizer} size={34} />
        <View style={styles.headCopy}>
          <Text numberOfLines={1} style={styles.name}>{organizer.displayName}</Text>
          <Text style={styles.date}>{postDate.format(new Date(post.createdAt))}</Text>
        </View>
      </View>
      {images.length > 0
        ? <View>
            <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} bounces={false}
              onMomentumScrollEnd={({ nativeEvent }) => setPage(Math.round(nativeEvent.contentOffset.x / width))}>
              {images.map((source, index) => <Image key={index} source={source} resizeMode="cover" style={{ width, height: width * POST_RATIO, backgroundColor: colors.surface }} accessibilityLabel={`Bild ${index + 1} von ${images.length}`} />)}
            </ScrollView>
            {images.length > 1 && <View style={styles.counter}><Text style={styles.counterText}>{page + 1}/{images.length}</Text></View>}
          </View>
        : <View style={[styles.textPost, { width }]}>
            <Text style={styles.quote}>“</Text>
            <Text style={styles.textPostText}>{post.body}</Text>
          </View>}
      {images.length > 1 && <View style={styles.dots}>{images.map((_, index) => <View key={index} style={[styles.dot, index === page && styles.dotActive]} />)}</View>}
      {images.length > 0 && post.body.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel={open ? 'Text einklappen' : 'Ganzen Text anzeigen'} onPress={() => setOpen((value) => !value)} style={styles.foot}>
        <Text numberOfLines={open ? undefined : 2} style={styles.caption}><Text style={styles.captionName}>{organizer.displayName} </Text>{post.body}</Text>
        {!open && post.body.length > 90 && <Text style={styles.captionMore}>mehr</Text>}
      </Pressable>}
    </View>
  );
}

/**
 * The organizer's posts as a grid of small tiles, newest first, like an Instagram profile. A tap opens all posts
 * large, one below the other, starting at the tapped one; „Zurück“ returns to the grid.
 */
export function OrganizerPostGrid({ items, organizer }: { items: OrganizerPostItem[]; organizer: PublicOrganizer }) {
  const { width } = useWindowDimensions();
  const [openId, setOpenId] = useState<string | null>(null);
  const tile = (width - GRID_GAP * (COLUMNS - 1)) / COLUMNS;
  const size = { width: tile, height: tile * POST_RATIO };
  return (
    <>
      <View style={styles.grid}>
        {items.map(({ post, images }) => (
          <Pressable key={post.id} accessibilityRole="button" accessibilityLabel={`Beitrag öffnen: ${post.body.slice(0, 60)}`} onPress={() => setOpenId(post.id)}
            style={({ pressed }) => [styles.tile, size, pressed && styles.pressed]}>
            {images.length > 0
              ? <Image source={images[0]} resizeMode="cover" style={size} />
              : <Text numberOfLines={5} style={styles.tileText}>{post.body}</Text>}
            {images.length > 1 && <View style={styles.tileCount}><Text style={styles.counterText}>1/{images.length}</Text></View>}
          </Pressable>
        ))}
      </View>
      <Modal visible={openId !== null} animationType="slide" onRequestClose={() => setOpenId(null)}>
        {openId !== null && <PostFeed items={items} organizer={organizer} startId={openId} onClose={() => setOpenId(null)} />}
      </Modal>
    </>
  );
}

function PostFeed({ items, organizer, startId, onClose }: { items: OrganizerPostItem[]; organizer: PublicOrganizer; startId: string; onClose: () => void }) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  // Jump to the tapped post once, as soon as its position is known.
  const jumped = useRef(false);
  return (
    <View style={styles.feed}>
      <View style={[styles.feedBar, { paddingTop: insets.top + space.sm }]}>
        <IconButton icon="back" accessibilityLabel="Zurück" onPress={onClose} />
        <Text accessibilityRole="header" style={styles.feedTitle}>Beiträge</Text>
        <View style={styles.feedSpace} />
      </View>
      <ScrollView ref={scroll} contentContainerStyle={[styles.list, { paddingTop: space.md, paddingBottom: insets.bottom + space.xxl }]}>
        {items.map((item) => (
          <View key={item.post.id} onLayout={item.post.id === startId ? ({ nativeEvent }) => {
            if (jumped.current) return;
            jumped.current = true;
            scroll.current?.scrollTo({ y: nativeEvent.layout.y - space.md, animated: false });
          } : undefined}>
            <FeedPost item={item} organizer={organizer} width={width} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: space.xxl },
  head: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingHorizontal: gutter, paddingBottom: space.md },
  headCopy: { flex: 1, minWidth: 0 },
  name: { ...type.label, fontSize: 15, color: colors.text },
  date: { ...type.footnote, fontSize: 12, color: colors.faint, marginTop: 1 },
  counter: { position: 'absolute', top: space.md, right: space.md, paddingHorizontal: 9, height: 24, justifyContent: 'center', borderRadius: 12, backgroundColor: '#0a090cb3' },
  counterText: { ...type.footnote, fontSize: 12, fontWeight: '600', color: colors.text },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 4, marginTop: space.md },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ffffff40' },
  dotActive: { backgroundColor: colors.pink },
  textPost: { paddingHorizontal: gutter, paddingVertical: space.xxl, gap: space.xs, backgroundColor: colors.surface },
  quote: { fontSize: 52, lineHeight: 56, fontWeight: '800', color: colors.pink },
  textPostText: { fontSize: 21, lineHeight: 29, fontWeight: '700', color: colors.text },
  foot: { paddingHorizontal: gutter, paddingTop: space.md },
  caption: { ...type.callout, lineHeight: 21, color: colors.text },
  captionName: { fontWeight: '700' },
  captionMore: { ...type.callout, color: colors.faint, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GRID_GAP },
  tile: { overflow: 'hidden', justifyContent: 'center', backgroundColor: colors.surface },
  tileText: { ...type.label, fontSize: 13, lineHeight: 18, color: colors.text, textAlign: 'center', paddingHorizontal: space.sm },
  tileCount: { position: 'absolute', top: space.xs, right: space.xs, paddingHorizontal: 7, height: 20, justifyContent: 'center', borderRadius: 10, backgroundColor: '#0a090cb3' },
  feed: { flex: 1, backgroundColor: colors.background },
  feedBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: space.lg, paddingBottom: space.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.separator },
  feedTitle: { ...type.headline, color: colors.text },
  feedSpace: { width: 44, height: 44 },
  pressed: { opacity: 0.85 },
});
