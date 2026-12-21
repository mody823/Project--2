import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import {
  ACTIVITIES,
  CAT,
  CITY,
  unit,
  type Activity,
  type CityKey,
} from './data';
import { Icon, type IconName } from './icons';
import { photo, type PhotoSlug } from './photos';
import { useApp } from './store';
import { F } from './theme';

// ---------- Hero ----------

export function Hero({
  image,
  plain,
  kicker,
  title,
  subtitle,
  children,
}: {
  image?: PhotoSlug;
  plain?: boolean;
  kicker: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <View style={[s.hero, { backgroundColor: plain ? '#201F1C' : '#2A2622' }]}>
      {image && !plain ? (
        <>
          <Image
            source={photo(image)}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
          <LinearGradient
            colors={[
              'rgba(18,15,12,.44)',
              'rgba(18,15,12,.54)',
              'rgba(18,15,12,.84)',
            ]}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />
        </>
      ) : null}
      <Text style={s.kicker}>{kicker}</Text>
      <Text style={s.heroTitle}>{title}</Text>
      <Text style={s.heroSub}>{subtitle}</Text>
      {children}
    </View>
  );
}

// ---------- Search ----------

export function SearchBar({
  value,
  placeholder,
  onSubmit,
}: {
  value?: string;
  placeholder: string;
  onSubmit: (v: string) => void;
}) {
  const { t } = useApp();
  const prop = value ?? '';
  const [text, setText] = useState(prop);
  const [last, setLast] = useState(prop);
  if (prop !== last) {
    setLast(prop);
    setText(prop);
  }
  return (
    <View style={[s.sb, { backgroundColor: t.sf }]}>
      <Icon name="search" size={17} color={t.mu} />
      <TextInput
        style={[s.sbInput, { color: t.ink }]}
        value={text}
        onChangeText={setText}
        placeholder={placeholder}
        placeholderTextColor={t.mu}
        returnKeyType="search"
        enterKeyHint="search"
        onSubmitEditing={() => onSubmit(text)}
        autoCorrect={false}
        autoCapitalize="none"
        accessibilityLabel="Search"
      />
    </View>
  );
}

// ---------- Chips & rows ----------

export function Chip({
  label,
  active,
  onPress,
  icon,
}: {
  label: string;
  active?: boolean;
  onPress: () => void;
  icon?: IconName;
}) {
  const { t } = useApp();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!active }}
      style={[
        s.chip,
        {
          backgroundColor: active ? t.ink : t.sf,
          borderColor: active ? t.ink : t.ln,
        },
      ]}
    >
      {icon ? (
        <Icon name={icon} size={13} color={active ? t.bg : t.ink2} strokeWidth={1.9} />
      ) : null}
      <Text style={[s.chipTxt, { color: active ? t.bg : t.ink2 }]}>{label}</Text>
    </Pressable>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.row}
    >
      {children}
    </ScrollView>
  );
}

export function SectionHeader({
  title,
  action,
}: {
  title: string;
  action?: { label: string; onPress: () => void };
}) {
  const { t } = useApp();
  return (
    <View style={s.sh}>
      <Text style={[s.shTitle, { color: t.ink }]}>{title}</Text>
      {action ? (
        <Pressable onPress={action.onPress} hitSlop={8} accessibilityRole="button">
          <Text
            style={[
              s.shLink,
              { color: t.ink2, textDecorationColor: t.ln2 },
            ]}
          >
            {action.label}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// ---------- Small parts ----------

export function HeartButton({
  id,
  plain,
  size = 34,
  style,
}: {
  id: number;
  plain?: boolean;
  size?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const { t, saved, toggleSave } = useApp();
  const on = saved.has(id);
  const color = plain ? (on ? t.ac : t.mu) : '#1B1A18';
  return (
    <Pressable
      onPress={() => toggleSave(id)}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={on ? 'Remove from saved' : 'Save'}
      accessibilityState={{ selected: on }}
      style={[
        s.hb,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: plain ? 'transparent' : 'rgba(255,255,255,.92)',
        },
        style,
      ]}
    >
      <Icon name={on ? 'heart-f' : 'heart'} size={size * 0.5} color={color} />
    </Pressable>
  );
}

export function Rating({ value }: { value: number }) {
  const { t } = useApp();
  return (
    <View style={s.rate}>
      <Icon name="star" size={12} color={t.ink2} />
      <Text style={[s.mt, { color: t.mu }]}>{value}</Text>
    </View>
  );
}

export function Tag({ label }: { label: string }) {
  const { t } = useApp();
  return (
    <View style={[s.tag, { backgroundColor: t.sf2 }]}>
      <Text style={[s.tagTxt, { color: t.ink2 }]}>{label}</Text>
    </View>
  );
}

export function Empty({
  icon,
  text,
  actionLabel,
  onAction,
}: {
  icon: IconName;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const { t } = useApp();
  return (
    <View style={s.empty}>
      <Icon name={icon} size={30} color={t.ln2} strokeWidth={1.4} />
      <Text style={[s.emptyTxt, { color: t.mu }]}>{text}</Text>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} hitSlop={8} accessibilityRole="button">
          <Text
            style={[
              s.emptyLink,
              { color: t.ink, textDecorationColor: t.ln2 },
            ]}
          >
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function MapBox({ label }: { label: string }) {
  const { t } = useApp();
  const vs = [0.2, 0.4, 0.6, 0.8];
  const hs = [0.25, 0.5, 0.75];
  return (
    <View style={[s.map, { borderColor: t.ln, backgroundColor: t.sf2 }]}>
      {vs.map((p) => (
        <View
          key={`v${p}`}
          style={[
            s.mapV,
            { left: `${p * 100}%` as `${number}%`, backgroundColor: t.ln },
          ]}
        />
      ))}
      {hs.map((p) => (
        <View
          key={`h${p}`}
          style={[
            s.mapH,
            { top: `${p * 100}%` as `${number}%`, backgroundColor: t.ln },
          ]}
        />
      ))}
      <View style={[s.mp, { backgroundColor: t.sf, borderColor: t.ln }]}>
        <Icon name="pin" size={14} color={t.ink} />
        <Text style={[s.mpTxt, { color: t.ink }]}>{label}</Text>
      </View>
    </View>
  );
}

export function BigButton({
  label,
  icon,
  onPress,
  style,
}: {
  label: string;
  icon: IconName;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const { t } = useApp();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[s.bigBtn, { backgroundColor: t.ink }, style]}
    >
      <Icon name={icon} size={16} color={t.bg} />
      <Text style={[s.bigBtnTxt, { color: t.bg }]}>{label}</Text>
    </Pressable>
  );
}

// ---------- Cards ----------

export function ActivityCard({ x }: { x: Activity }) {
  const { t } = useApp();
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push(`/activity/${x.id}`)}
      accessibilityRole="button"
      accessibilityLabel={x.n}
      style={[s.bc, { backgroundColor: t.sf, borderColor: t.ln }]}
    >
      <View style={s.bcTh}>
        <Image
          source={photo(x.img)}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
        />
        <HeartButton id={x.id} size={34} style={s.heartOverlay} />
        <View style={s.pl}>
          <Text style={s.plTxt}>{CITY[x.c].name}</Text>
        </View>
      </View>
      <View style={s.bd}>
        <Text style={[s.bcName, { color: t.ink }]} numberOfLines={2}>
          {x.n}
        </Text>
        <View style={s.bcMeta}>
          <Rating value={x.r} />
          <Text style={[s.mt, { color: t.mu }]}> · {x.d}</Text>
        </View>
        <Text style={[s.price, { color: t.ink }]}>
          {x.p} MAD <Text style={[s.unit, { color: t.mu }]}>{unit(x)}</Text>
        </Text>
      </View>
    </Pressable>
  );
}

export function ListCard({ x }: { x: Activity }) {
  const { t, addToTrip } = useApp();
  const router = useRouter();
  return (
    <Pressable
      onPress={() => router.push(`/activity/${x.id}`)}
      accessibilityRole="button"
      accessibilityLabel={x.n}
      style={[s.lc, { backgroundColor: t.sf, borderColor: t.ln }]}
    >
      <Image source={photo(x.img)} style={s.lcTh} resizeMode="cover" />
      <View style={s.lcTx}>
        <Text style={[s.lcName, { color: t.ink }]} numberOfLines={2}>
          {x.n}
        </Text>
        <Text style={[s.mt, { color: t.mu }]} numberOfLines={1}>
          {CITY[x.c].name} · {CAT[x.k].name} · {x.d}
        </Text>
        <View style={s.inline}>
          <Rating value={x.r} />
          <Text style={[s.mt, { color: t.mu }]}> · {x.o.length} sources</Text>
        </View>
        <Text style={[s.price, { color: t.ink }]}>
          From {x.p} MAD <Text style={[s.unit, { color: t.mu }]}>{unit(x)}</Text>
        </Text>
        <View style={[s.src, { backgroundColor: t.sf2, marginRight: 40 }]}>
          <Text style={[s.srcTxt, { color: t.ink2 }]}>
            Best on {x.o[0][0]}
          </Text>
        </View>
      </View>
      <HeartButton id={x.id} plain size={30} style={s.lcHeart} />
      <Pressable
        onPress={() => addToTrip(x.id)}
        hitSlop={4}
        accessibilityRole="button"
        accessibilityLabel={`Add ${x.n} to day`}
        style={[s.lcAdd, { backgroundColor: t.sf, borderColor: t.ln }]}
      >
        <Icon name="plus" size={16} color={t.ink} />
      </Pressable>
    </Pressable>
  );
}

export function CityCard({
  city,
  onPress,
}: {
  city: CityKey;
  onPress: () => void;
}) {
  const count = ACTIVITIES.filter((a) => a.c === city).length;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={s.cc}>
      <Image
        source={photo(CITY[city].photo)}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(15,13,10,.04)', 'rgba(15,13,10,.8)']}
        locations={[0.3, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Text style={s.ccName}>{CITY[city].name}</Text>
      <Text style={s.ccSub}>{count} activities</Text>
    </Pressable>
  );
}

// ---------- Styles ----------

const s = StyleSheet.create({
  hero: {
    overflow: 'hidden',
    borderRadius: 22,
    padding: 22,
  },
  kicker: {
    fontFamily: F.sb,
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: '#FFFFFF',
    opacity: 0.82,
  },
  heroTitle: {
    fontFamily: F.h,
    fontSize: 30,
    lineHeight: 34,
    color: '#FFFFFF',
    marginTop: 8,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  heroSub: {
    fontFamily: F.r,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#FFFFFF',
    opacity: 0.86,
    maxWidth: 270,
  },
  sb: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 13,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginTop: 16,
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  sbInput: {
    flex: 1,
    minWidth: 0,
    fontFamily: F.r,
    fontSize: 14,
    padding: 0,
  },
  row: {
    gap: 8,
    alignItems: 'center',
    paddingVertical: 4,
    paddingRight: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 99,
  },
  chipTxt: {
    fontFamily: F.m,
    fontSize: 12.5,
  },
  sh: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 26,
    marginBottom: 10,
  },
  shTitle: {
    fontFamily: F.h,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
  shLink: {
    fontFamily: F.sb,
    fontSize: 12.5,
    textDecorationLine: 'underline',
  },
  hb: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartOverlay: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 2,
  },
  rate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mt: {
    fontFamily: F.r,
    fontSize: 12.5,
    lineHeight: 18,
  },
  price: {
    fontFamily: F.sb,
    fontSize: 14.5,
    marginTop: 4,
  },
  unit: {
    fontFamily: F.r,
    fontSize: 12,
  },
  // bc: big photo card
  bc: {
    width: 214,
    borderWidth: 1,
    borderRadius: 18,
    overflow: 'hidden',
  },
  bcTh: {
    height: 132,
    backgroundColor: '#2A2622',
  },
  pl: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    backgroundColor: 'rgba(16,14,12,.55)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 99,
  },
  plTxt: {
    color: '#FFFFFF',
    fontFamily: F.sb,
    fontSize: 10.5,
    letterSpacing: 0.4,
  },
  bd: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 14,
  },
  bcName: {
    fontFamily: F.sb,
    fontSize: 14,
    lineHeight: 18,
    height: 37,
  },
  bcMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  // lc: list card
  lc: {
    position: 'relative',
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
  },
  lcTh: {
    width: 92,
    height: 92,
    borderRadius: 12,
    backgroundColor: '#2A2622',
  },
  lcTx: {
    flex: 1,
    minWidth: 0,
    paddingRight: 22,
  },
  lcName: {
    fontFamily: F.sb,
    fontSize: 14.5,
    lineHeight: 19,
    paddingRight: 4,
  },
  lcHeart: {
    position: 'absolute',
    top: 4,
    right: 4,
  },
  lcAdd: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
  // cc: city card
  cc: {
    width: 146,
    height: 196,
    borderRadius: 18,
    overflow: 'hidden',
    padding: 14,
    justifyContent: 'flex-end',
    backgroundColor: '#2A2622',
  },
  ccName: {
    fontFamily: F.h,
    fontSize: 20,
    lineHeight: 23,
    color: '#FFFFFF',
  },
  ccSub: {
    fontFamily: F.r,
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.85,
    marginTop: 2,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagTxt: {
    fontFamily: F.sb,
    fontSize: 10.5,
    letterSpacing: 0.2,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 34,
  },
  emptyTxt: {
    fontFamily: F.r,
    fontSize: 14.5,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 6,
  },
  emptyLink: {
    fontFamily: F.sb,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  bigBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 13,
    paddingVertical: 13,
    paddingHorizontal: 16,
  },
  bigBtnTxt: {
    fontFamily: F.sb,
    fontSize: 14,
  },
  map: {
    height: 136,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mapV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
  },
  mapH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },
  mp: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 99,
  },
  mpTxt: {
    fontFamily: F.sb,
    fontSize: 12.5,
  },
});
