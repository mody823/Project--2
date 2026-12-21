import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { byId, CITY } from '../../data';
import { Icon } from '../../icons';
import { photo } from '../../photos';
import { tripCities, tripTitle, useApp } from '../../store';
import { F } from '../../theme';
import { BigButton, Chip, Empty, Hero, Row } from '../../ui';

export default function TripsScreen() {
  const { t, trip, day, setDay, addDay, removeDay, removeStop, fx } = useApp();
  const ins = useSafeAreaInsets();
  const stops = trip[day] ?? [];
  const total = trip
    .flat()
    .reduce((a, i) => a + (i.id ? (byId(i.id)?.p ?? 0) : 0), 0);
  const cities = tripCities(trip);
  const allStops = trip.flat().length;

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
        image={cities[0] ? CITY[cities[0]].photo : 'city-marrakech'}
        kicker="Trip planner"
        title={tripTitle(trip)}
        subtitle={`${allStops} stops · activities ≈ ${total} MAD per person`}
      />

      <View style={{ marginTop: 12 }}>
        <Row>
          {trip.map((_, i) => (
            <Chip
              key={i}
              label={`Day ${i + 1}`}
              active={i === day}
              onPress={() => setDay(i)}
            />
          ))}
          <Chip label="Day" icon="plus" onPress={addDay} />
          {trip.length > 1 ? (
            <Chip label={`Remove Day ${day + 1}`} onPress={removeDay} />
          ) : null}
        </Row>
      </View>

      <View style={{ marginTop: 6 }}>
        {stops.length ? (
          stops.map((i, n) => (
            <View
              key={`${n}-${i.t}-${i.l}`}
              style={[s.ti, { backgroundColor: t.sf, borderColor: t.ln }]}
            >
              {i.img ? (
                <Image source={photo(i.img)} style={s.tth} resizeMode="cover" />
              ) : (
                <View style={[s.tth, s.tthPh, { backgroundColor: t.sf2 }]}>
                  <Icon name="pin" size={17} color={t.mu} />
                </View>
              )}
              <Text style={[s.tiTime, { color: t.mu }]}>{i.t}</Text>
              <Text style={[s.tiName, { color: t.ink }]} numberOfLines={1}>
                {i.l}
              </Text>
              <Pressable
                onPress={() => removeStop(n)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={`Remove ${i.l}`}
                style={s.tiX}
              >
                <Icon name="close" size={16} color={t.mu} />
              </Pressable>
            </View>
          ))
        ) : (
          <Empty icon="cal" text="Nothing planned for this day yet." />
        )}
      </View>

      <BigButton
        label="Find activities"
        icon="plus"
        onPress={() => fx({})}
        style={{ marginTop: 6 }}
      />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  ti: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  tth: {
    width: 40,
    height: 40,
    borderRadius: 9,
    backgroundColor: '#2A2622',
  },
  tthPh: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tiTime: {
    fontFamily: F.sb,
    fontSize: 12.5,
    width: 42,
    fontVariant: ['tabular-nums'],
  },
  tiName: {
    flex: 1,
    fontFamily: F.sb,
    fontSize: 14,
  },
  tiX: {
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
