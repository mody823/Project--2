import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  cap,
  CAT,
  CAT_KEYS,
  CITY,
  CITY_KEYS,
  GROUPS,
  listActivities,
} from '../../data';
import { useApp } from '../../store';
import { Chip, Empty, Hero, ListCard, Row, SearchBar } from '../../ui';

const BUDGETS: [string, 0 | 1 | 2 | 3][] = [
  ['Any budget', 0],
  ['< 200 MAD', 1],
  ['< 500 MAD', 2],
  ['500+ MAD', 3],
];

export default function ExploreScreen() {
  const { t, summer, setSummer, filters, setFilter, fx, goSearch } = useApp();
  const ins = useSafeAreaInsets();
  const results = listActivities(filters, summer);
  const city = filters.city !== 'all' ? CITY[filters.city] : null;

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
        image={city ? city.photo : 'hero'}
        kicker={filters.q ? `Results for “${filters.q}”` : 'City guide'}
        title={city ? city.name : 'All of Morocco'}
        subtitle={`${results.length} ${
          results.length === 1 ? 'activity' : 'activities'
        } · prices compared across sources`}
      >
        <SearchBar
          value={filters.q}
          placeholder="Search anything…"
          onSubmit={goSearch}
        />
      </Hero>

      <View style={{ marginTop: 12 }}>
        <Row>
          <Chip
            label="All Morocco"
            active={filters.city === 'all'}
            onPress={() => setFilter('city', 'all')}
          />
          {CITY_KEYS.map((c) => (
            <Chip
              key={c}
              label={CITY[c].name}
              active={filters.city === c}
              onPress={() => setFilter('city', c)}
            />
          ))}
        </Row>
        <Row>
          <Chip
            label="All"
            active={filters.cat === 'all'}
            onPress={() => setFilter('cat', 'all')}
          />
          {CAT_KEYS.map((k) => (
            <Chip
              key={k}
              label={CAT[k].name}
              active={filters.cat === k}
              onPress={() => setFilter('cat', k)}
            />
          ))}
        </Row>
        <Row>
          {filters.f ? (
            <Chip
              label={filters.f === 'w' ? 'Weekend' : 'Hidden gems'}
              active
              icon="close"
              onPress={() => setFilter('f', '')}
            />
          ) : null}
          {BUDGETS.map(([label, v]) => (
            <Chip
              key={v}
              label={label}
              active={filters.bud === v}
              onPress={() => setFilter('bud', v)}
            />
          ))}
          {GROUPS.map((g) => (
            <Chip
              key={g}
              label={cap(g)}
              active={filters.grp === g}
              onPress={() => setFilter('grp', filters.grp === g ? 'all' : g)}
            />
          ))}
          <Chip
            label="Summer"
            active={summer}
            onPress={() => setSummer(!summer)}
          />
        </Row>
        <Row>
          <Text style={{ fontFamily: 'Inter_400Regular', fontSize: 12.5, color: t.mu }}>
            Sort
          </Text>
          <Chip
            label="Best match"
            active={filters.sort === 'rec'}
            onPress={() => setFilter('sort', 'rec')}
          />
          <Chip
            label="Cheapest"
            active={filters.sort === 'pr'}
            onPress={() => setFilter('sort', 'pr')}
          />
          <Chip
            label="Top rated"
            active={filters.sort === 'rt'}
            onPress={() => setFilter('sort', 'rt')}
          />
        </Row>
      </View>

      <View style={{ marginTop: 10 }}>
        {results.length ? (
          results.map((x) => <ListCard key={x.id} x={x} />)
        ) : (
          <Empty
            icon="compass"
            text="Nothing matches these filters."
            actionLabel="Clear filters"
            onAction={() => fx({})}
          />
        )}
      </View>
    </ScrollView>
  );
}
