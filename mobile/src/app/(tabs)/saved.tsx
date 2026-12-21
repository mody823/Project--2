import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ACTIVITIES, CITY, PHOTOS_CREDITS } from '../../data';
import { Icon } from '../../icons';
import { photo } from '../../photos';
import { tripCities, tripTitle, useApp } from '../../store';
import { F } from '../../theme';
import { Empty, Hero, ListCard, SectionHeader } from '../../ui';

export default function SavedScreen() {
  const { t, saved, trip } = useApp();
  const router = useRouter();
  const ins = useSafeAreaInsets();
  const [open, setOpen] = useState(false);

  const items = ACTIVITIES.filter((x) => saved.has(x.id));
  const cities = tripCities(trip);
  const stops = trip.flat().length;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: t.bg }}
      contentContainerStyle={{
        paddingTop: ins.top + 16,
        paddingHorizontal: 16,
        paddingBottom: 32,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Hero
        plain
        kicker="Mon Maroc"
        title="Your Morocco"
        subtitle={`${items.length} saved · 1 planned trip`}
      />

      <SectionHeader title="Planned trips" />
      <Pressable
        onPress={() => router.navigate('/trips')}
        accessibilityRole="button"
        accessibilityLabel={`Open planner: ${tripTitle(trip)}`}
        style={[s.lc, { backgroundColor: t.sf, borderColor: t.ln }]}
      >
        <Image
          source={photo(cities[0] ? CITY[cities[0]].photo : 'city-marrakech')}
          style={s.lcTh}
          resizeMode="cover"
        />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={[s.planTitle, { color: t.ink }]}>{tripTitle(trip)}</Text>
          <Text style={[s.mt, { color: t.mu }]}>{stops} stops planned</Text>
          <View style={[s.src, { backgroundColor: t.sf2 }]}>
            <Text style={[s.srcTxt, { color: t.ink2 }]}>Open planner</Text>
          </View>
        </View>
      </Pressable>

      <SectionHeader title="Saved" />
      {items.length ? (
        items.map((x) => <ListCard key={x.id} x={x} />)
      ) : (
        <Empty icon="heart" text="Tap the heart on anything you like." />
      )}

      <View style={[s.cr, { borderTopColor: t.ln }]}>
        <Pressable
          onPress={() => setOpen((o) => !o)}
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          style={s.crHead}
          hitSlop={8}
        >
          <Text style={[s.crSum, { color: t.mu }]}>Photo credits</Text>
          <Icon name={open ? 'close' : 'plus'} size={13} color={t.mu} />
        </Pressable>
        {open ? (
          <View style={{ marginTop: 10, gap: 5 }}>
            {PHOTOS_CREDITS.map((p) => (
              <Text key={p[0]} style={[s.crItem, { color: t.mu }]}>
                {p[3]} — {p[1]}, {p[2]}
              </Text>
            ))}
            <Text style={[s.crItem, { color: t.mu, marginTop: 10 }]}>
              All photos come from Wikimedia Commons and are used under the
              licenses listed above. Full links are in CREDITS.md.
            </Text>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  lc: {
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderRadius: 16,
    padding: 10,
  },
  lcTh: {
    width: 92,
    height: 92,
    borderRadius: 12,
    backgroundColor: '#2A2622',
  },
  planTitle: {
    fontFamily: F.sb,
    fontSize: 14.5,
    lineHeight: 19,
  },
  mt: {
    fontFamily: F.r,
    fontSize: 12.5,
    marginTop: 4,
  },
  src: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  srcTxt: {
    fontFamily: F.sb,
    fontSize: 10.5,
    letterSpacing: 0.2,
  },
  cr: {
    marginTop: 30,
    borderTopWidth: 1,
    paddingTop: 14,
  },
  crHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
  },
  crSum: {
    fontFamily: F.sb,
    fontSize: 11.5,
  },
  crItem: {
    fontFamily: F.r,
    fontSize: 11.5,
    lineHeight: 17,
  },
});
