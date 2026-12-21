import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ACTIVITIES,
  CAT,
  CAT_KEYS,
  CITY_KEYS,
  SUM,
  type SummerKey,
} from '../../data';
import { Icon } from '../../icons';
import { useApp } from '../../store';
import { F } from '../../theme';
import {
  ActivityCard,
  CityCard,
  Hero,
  Row,
  SearchBar,
  SectionHeader,
} from '../../ui';

const SUMMER_KEYS: SummerKey[] = ['beach', 'cool', 'road', 'budget'];

export default function HomeScreen() {
  const { t, summer, setSummer, fx, goSearch } = useApp();
  const ins = useSafeAreaInsets();
  const weekend = ACTIVITIES.filter((x) => x.f.includes('w'));
  const gems = ACTIVITIES.filter((x) => x.f.includes('h'));

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: t.bg }}
      contentContainerStyle={{
        paddingTop: ins.top + 16,
        paddingHorizontal: 16,
        paddingBottom: 32,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Hero
        image="hero"
        kicker={summer ? 'Summer in Morocco' : 'Explore Maroc'}
        title="What can I do in Morocco?"
        subtitle={
          summer
            ? 'Beaches, cool escapes and sunset drives, picked for the heat.'
            : 'Beaches, medinas, nature and nights out, all in one place.'
        }
      >
        <SearchBar
          key={summer ? 'summer' : 'normal'}
          placeholder="Try “cheap food for a family”"
          onSubmit={goSearch}
        />
      </Hero>

      <View style={s.live}>
        <View style={s.liveDot} />
        <Text style={[s.liveTxt, { color: t.mu }]}>
          Live prices from Booking.com, Airbnb, GetYourGuide, Viator +6 sites
          {' · '}synced 2 min ago
        </Text>
      </View>

      <View style={[s.sm, { backgroundColor: t.sf, borderColor: t.ln }]}>
        <View style={[s.smIc, { backgroundColor: t.sf2 }]}>
          <Icon name="sun" size={18} color={t.ink2} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[s.smTitle, { color: t.ink }]}>Summer mode</Text>
          <Text style={[s.mt, { color: t.mu }]}>
            Show summer-ready picks first
          </Text>
        </View>
        <Switch
          value={summer}
          onValueChange={setSummer}
          trackColor={{ false: t.ln2, true: t.ac }}
          thumbColor="#FFFFFF"
          ios_backgroundColor={t.ln2}
          accessibilityLabel="Summer mode"
        />
      </View>

      <SectionHeader title="Quick picks" />
      {[0, 1].map((r) => (
        <View key={r} style={s.cgRow}>
          {CAT_KEYS.slice(r * 4, r * 4 + 4).map((k) => (
            <Pressable
              key={k}
              onPress={() => fx({ cat: k })}
              accessibilityRole="button"
              style={[s.ci, { backgroundColor: t.sf, borderColor: t.ln }]}
            >
              <Icon name={CAT[k].icon} size={22} color={t.ink} strokeWidth={1.5} />
              <Text style={[s.ciTxt, { color: t.ink2 }]}>{CAT[k].name}</Text>
            </Pressable>
          ))}
        </View>
      ))}

      {summer ? (
        SUMMER_KEYS.map((k) => (
          <View key={k}>
            <SectionHeader title={SUM[k]} />
            <Row>
              {ACTIVITIES.filter((x) => x.m === k).map((x) => (
                <ActivityCard key={x.id} x={x} />
              ))}
            </Row>
          </View>
        ))
      ) : (
        <>
          <SectionHeader
            title="Weekend getaways"
            action={{ label: 'See all', onPress: () => fx({ f: 'w' }) }}
          />
          <Row>
            {weekend.map((x) => (
              <ActivityCard key={x.id} x={x} />
            ))}
          </Row>
          <SectionHeader
            title="Hidden gems"
            action={{ label: 'See all', onPress: () => fx({ f: 'h' }) }}
          />
          <Row>
            {gems.map((x) => (
              <ActivityCard key={x.id} x={x} />
            ))}
          </Row>
        </>
      )}

      <SectionHeader title="Trending destinations" />
      <Row>
        {CITY_KEYS.map((c) => (
          <CityCard key={c} city={c} onPress={() => fx({ city: c })} />
        ))}
      </Row>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  live: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 14,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6E9A7E',
    marginTop: 6,
  },
  liveTxt: {
    flex: 1,
    fontFamily: F.r,
    fontSize: 12,
    lineHeight: 18,
  },
  sm: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 14,
  },
  smIc: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smTitle: {
    fontFamily: F.sb,
    fontSize: 14.5,
  },
  mt: {
    fontFamily: F.r,
    fontSize: 12.5,
  },
  cgRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  ci: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 2,
    alignItems: 'center',
    gap: 7,
  },
  ciTxt: {
    fontFamily: F.m,
    fontSize: 11,
  },
});
