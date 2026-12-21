import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ACTIVITIES, byId, cap, CAT, CITY, CREDITS } from '../../data';
import { Icon, type IconName } from '../../icons';
import { photo } from '../../photos';
import { useApp } from '../../store';
import { F } from '../../theme';
import {
  ActivityCard,
  Empty,
  HeartButton,
  MapBox,
  Row,
  SectionHeader,
  Tag,
} from '../../ui';

export default function ActivityScreen() {
  const params = useLocalSearchParams<{ id?: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const x = byId(id ?? '');
  const router = useRouter();
  const ins = useSafeAreaInsets();
  const { t, saved, toggleSave, addToTrip, inDay, day, toast } = useApp();

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace('/');

  if (!x) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: t.bg,
          paddingTop: ins.top + 16,
          paddingHorizontal: 16,
        }}
      >
        <Empty
          icon="compass"
          text="This activity was not found."
          actionLabel="Back"
          onAction={goBack}
        />
      </View>
    );
  }

  const cr = CREDITS[x.img];
  const similar = ACTIVITIES.filter(
    (a) => a.id !== x.id && (a.c === x.c || a.k === x.k),
  ).slice(0, 5);
  const on = saved.has(x.id);
  const added = inDay(x.id);

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={s.dh}>
          <Image
            source={photo(x.img)}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(12,10,8,.42)', 'rgba(12,10,8,0)']}
            locations={[0, 0.32]}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          <Pressable
            onPress={goBack}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={[s.bk, { top: ins.top + 10 }]}
          >
            <Icon name="back" size={18} color="#1B1A18" />
          </Pressable>
          <HeartButton id={x.id} size={34} style={[s.dhHeart, { top: ins.top + 10 }]} />
        </View>

        <View style={{ paddingHorizontal: 16 }}>
          {cr ? (
            <Text style={[s.pc, { color: t.mu }]}>
              Photo: {cr.a} · Wikimedia Commons · {cr.l}
            </Text>
          ) : null}

          <View style={s.tags}>
            <Tag label={CITY[x.c].name} />
            <Tag label={CAT[x.k].name} />
          </View>
          <Text style={[s.title, { color: t.ink }]}>{x.n}</Text>
          <View style={s.rateRow}>
            <Icon name="star" size={12} color={t.ink2} />
            <Text style={[s.mt, { color: t.mu }]}>
              {' '}
              {x.r} · {x.o.length} sources compared
            </Text>
          </View>
          <Text style={[s.desc, { color: t.ink2 }]}>{x.x}</Text>

          <View style={s.fg}>
            <Fact icon="tag" label="Budget" value={`From ${x.p} MAD`} />
            <Fact icon="clock" label="Duration" value={x.d} />
            <Fact icon="sun" label="Ideal season" value={x.s} />
            <Fact
              icon="users"
              label="Best for"
              value={x.g.split(' ').map(cap).join(', ')}
            />
          </View>

          <SectionHeader title="Compare prices" />
          {x.o.map((o, i) => (
            <View
              key={o[0]}
              style={[s.cp, { backgroundColor: t.sf, borderColor: t.ln }]}
            >
              <View style={s.cpNameWrap}>
                <Text style={[s.cpName, { color: t.ink }]}>{o[0]}</Text>
                {i === 0 ? (
                  <View style={[s.bs, { backgroundColor: t.ink }]}>
                    <Text style={[s.bsTxt, { color: t.bg }]}>Best price</Text>
                  </View>
                ) : null}
              </View>
              <Text style={[s.cpPrice, { color: t.ink }]}>{o[1]} MAD</Text>
              <Pressable
                onPress={() => toast(`Opens on ${o[0]} in the full app`)}
                accessibilityRole="button"
                accessibilityLabel={`View on ${o[0]}`}
                style={[s.bt, { backgroundColor: t.sf2, borderColor: t.ln }]}
              >
                <Text style={[s.btTxt, { color: t.ink }]}>View</Text>
                <Icon name="ext" size={13} color={t.ink} />
              </Pressable>
            </View>
          ))}
          <Text style={[s.mt, { color: t.mu, marginTop: 2 }]}>
            Collected 2 min ago · prices may change on the source site
          </Text>

          <SectionHeader title="Location" />
          <MapBox label={`${CITY[x.c].name}, Morocco`} />
          <SectionHeader title="Similar activities" />
        </View>

        <View style={{ paddingLeft: 16 }}>
          <Row>
            {similar.map((a) => (
              <ActivityCard key={a.id} x={a} />
            ))}
          </Row>
        </View>
      </ScrollView>

      <View
        style={[
          s.bar,
          {
            backgroundColor: t.bg,
            borderTopColor: t.ln,
            paddingBottom: ins.bottom + 8,
          },
        ]}
      >
        <Pressable
          onPress={() => toggleSave(x.id)}
          accessibilityRole="button"
          style={[s.bnAlt, { backgroundColor: t.sf, borderColor: t.ln }]}
        >
          <Icon name={on ? 'heart-f' : 'heart'} size={16} color={t.ink} />
          <Text style={[s.bnTxt, { color: t.ink }]}>{on ? 'Saved' : 'Save'}</Text>
        </Pressable>
        {added ? (
          <Pressable
            onPress={() => router.navigate('/trips')}
            accessibilityRole="button"
            style={[s.bn, { backgroundColor: t.ink }]}
          >
            <Icon name="check" size={16} color={t.bg} />
            <Text style={[s.bnTxt, { color: t.bg }]}>
              In Day {day + 1} · View
            </Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => addToTrip(x.id)}
            accessibilityRole="button"
            style={[s.bn, { backgroundColor: t.ink }]}
          >
            <Icon name="plus" size={16} color={t.bg} />
            <Text style={[s.bnTxt, { color: t.bg }]}>Add to trip</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: IconName;
  label: string;
  value: string;
}) {
  const { t } = useApp();
  return (
    <View style={[s.fc, { backgroundColor: t.sf, borderColor: t.ln }]}>
      <View style={s.fcLabelRow}>
        <Icon name={icon} size={13} color={t.mu} strokeWidth={1.8} />
        <Text style={[s.fcLabel, { color: t.mu }]}>{label}</Text>
      </View>
      <Text style={[s.fcVal, { color: t.ink }]}>{value}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  dh: {
    height: 300,
    backgroundColor: '#2A2622',
    overflow: 'hidden',
  },
  bk: {
    position: 'absolute',
    left: 14,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,.92)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  dhHeart: {
    position: 'absolute',
    right: 14,
    zIndex: 2,
  },
  pc: {
    fontFamily: F.r,
    fontSize: 10.5,
    textAlign: 'right',
    marginTop: 8,
  },
  tags: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  title: {
    fontFamily: F.h,
    fontSize: 28,
    lineHeight: 32,
    letterSpacing: -0.3,
    marginTop: 10,
    marginBottom: 6,
  },
  rateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mt: {
    fontFamily: F.r,
    fontSize: 12.5,
    lineHeight: 18,
  },
  desc: {
    fontFamily: F.r,
    fontSize: 14.5,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 16,
  },
  fg: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  fc: {
    flexGrow: 1,
    flexBasis: '45%',
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
  },
  fcLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  fcLabel: {
    fontFamily: F.sb,
    fontSize: 10.5,
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  fcVal: {
    fontFamily: F.sb,
    fontSize: 14,
    marginTop: 5,
  },
  cp: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  cpNameWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  cpName: {
    fontFamily: F.m,
    fontSize: 13.5,
  },
  bs: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 5,
  },
  bsTxt: {
    fontFamily: F.b,
    fontSize: 9.5,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  cpPrice: {
    fontFamily: F.sb,
    fontSize: 14,
  },
  bt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 9,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  btTxt: {
    fontFamily: F.sb,
    fontSize: 12,
  },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 8,
    paddingTop: 8,
    paddingHorizontal: 12,
    borderTopWidth: 1,
  },
  bnAlt: {
    width: '36%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 13,
    borderWidth: 1,
    paddingVertical: 13,
  },
  bn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 13,
    paddingVertical: 13,
  },
  bnTxt: {
    fontFamily: F.sb,
    fontSize: 14,
  },
});
