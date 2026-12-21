import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  byId,
  CITY,
  DEFAULT_FILTERS,
  searchFilters,
  SLOTS,
  type CityKey,
  type Filters,
} from './data';
import type { PhotoSlug } from './photos';
import { DARK, F, LIGHT, SUMMER_AC, type Theme } from './theme';

export type Stop = { t: string; l: string; img?: PhotoSlug; id?: number };

const KEY = 'explore-maroc-v2';

const INITIAL_SAVED = [2, 10];

const INITIAL_TRIP: Stop[][] = [
  [
    { t: '10:00', l: 'Bahia Palace & Souk Walk', img: 'bahia', id: 1 },
    { t: '13:00', l: 'Lunch in the medina' },
    { t: '15:00', l: 'Medina walk' },
    { t: '18:30', l: 'Sunset Quad Biking', img: 'quad', id: 2 },
  ],
  [],
  [],
];

export function tripCities(trip: Stop[][]): CityKey[] {
  const cs: CityKey[] = [];
  trip.flat().forEach((i) => {
    if (i.id) {
      const x = byId(i.id);
      if (x && !cs.includes(x.c)) cs.push(x.c);
    }
  });
  return cs;
}

export function tripTitle(trip: Stop[][]): string {
  const cs = tripCities(trip);
  const n = trip.length;
  const place =
    !cs.length
      ? 'My trip'
      : cs.length === 1
        ? CITY[cs[0]].name
        : cs.length === 2
          ? `${CITY[cs[0]].name} & ${CITY[cs[1]].name}`
          : 'Morocco';
  return `${place}, ${n} day${n === 1 ? '' : 's'}`;
}

function parseSaved(raw: unknown): number[] | null {
  if (!Array.isArray(raw)) return null;
  return raw.filter(
    (id): id is number => typeof id === 'number' && !!byId(id),
  );
}

function parseTrip(raw: unknown): Stop[][] | null {
  if (!Array.isArray(raw) || !raw.length || !raw.every(Array.isArray)) return null;
  return raw.map((day) =>
    (day as unknown[]).filter((i): i is Stop => {
      if (!i || typeof i !== 'object') return false;
      const st = i as Stop;
      if (typeof st.t !== 'string' || typeof st.l !== 'string') return false;
      return st.id === undefined || !!byId(st.id);
    }),
  );
}

type Ctx = {
  t: Theme;
  summer: boolean;
  setSummer: (v: boolean) => void;
  saved: Set<number>;
  toggleSave: (id: number) => void;
  trip: Stop[][];
  day: number;
  setDay: (d: number) => void;
  addToTrip: (id: number) => void;
  addDay: () => void;
  removeDay: () => void;
  removeStop: (n: number) => void;
  inDay: (id: number) => boolean;
  filters: Filters;
  setFilter: <K extends keyof Filters>(k: K, v: Filters[K]) => void;
  fx: (o?: Partial<Filters>) => void;
  goSearch: (v: string) => void;
  toast: (msg: string) => void;
};

const C = createContext<Ctx | null>(null);

export function useApp(): Ctx {
  const v = useContext(C);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const scheme = useColorScheme();

  const [saved, setSaved] = useState<Set<number>>(() => new Set(INITIAL_SAVED));
  const [trip, setTrip] = useState<Stop[][]>(INITIAL_TRIP);
  const [day, setDayState] = useState(0);
  const [summer, setSummer] = useState(false);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [loaded, setLoaded] = useState(false);
  const [msg, setMsg] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const base = scheme === 'dark' ? DARK : LIGHT;
  const t = useMemo<Theme>(
    () =>
      summer
        ? { ...base, ac: SUMMER_AC[base.dark ? 'dark' : 'light'] }
        : base,
    [base, summer],
  );

  // Load saved items and trip from the device.
  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (!alive || !raw) return;
        try {
          const d = JSON.parse(raw);
          const ps = parseSaved(d?.saved);
          if (ps) setSaved(new Set(ps));
          const pt = parseTrip(d?.trip);
          if (pt) {
            setTrip(pt);
            if (
              Number.isInteger(d?.day) &&
              d.day >= 0 &&
              d.day < pt.length
            ) {
              setDayState(d.day);
            }
          }
        } catch {
          // Bad data: keep the defaults.
        }
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  // Save on every change, after the first load.
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(
      KEY,
      JSON.stringify({ saved: [...saved], trip, day }),
    ).catch(() => {});
  }, [loaded, saved, trip, day]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const toast = useCallback((m: string) => {
    setMsg(m);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(''), 1800);
  }, []);

  const toggleSave = useCallback(
    (id: number) => {
      const on = !saved.has(id);
      setSaved((prev) => {
        const n = new Set(prev);
        if (n.has(id)) n.delete(id);
        else n.add(id);
        return n;
      });
      toast(on ? 'Saved to Mon Maroc' : 'Removed from saved');
    },
    [saved, toast],
  );

  const addToTrip = useCallback(
    (id: number) => {
      const x = byId(id);
      if (!x) return;
      const d = trip[day] ?? [];
      if (d.some((i) => i.id === id)) {
        toast(`Already in Day ${day + 1}`);
        return;
      }
      const used = new Set(d.map((i) => i.t));
      const slot = SLOTS.find((sl) => !used.has(sl)) ?? '21:30';
      const stop: Stop = { t: slot, l: x.n, img: x.img, id };
      setTrip((prev) => {
        const cur = prev[day] ?? [];
        if (cur.some((i) => i.id === id)) return prev;
        const nd = [...cur, stop].sort((a, b) => a.t.localeCompare(b.t));
        return prev.map((dd, i) => (i === day ? nd : dd));
      });
      toast(`Added to Day ${day + 1}`);
    },
    [trip, day, toast],
  );

  const addDay = useCallback(() => {
    setTrip((prev) => [...prev, []]);
    setDayState(trip.length);
  }, [trip.length]);

  const removeDay = useCallback(() => {
    if (trip.length < 2) return;
    const n = day;
    const next = trip.filter((_, i) => i !== day);
    setTrip(next);
    setDayState(Math.min(day, next.length - 1));
    toast(`Removed Day ${n + 1}`);
  }, [trip, day, toast]);

  const removeStop = useCallback(
    (n: number) => {
      setTrip(trip.map((d, i) => (i === day ? d.filter((_, k) => k !== n) : d)));
    },
    [trip, day],
  );

  const inDay = useCallback(
    (id: number) => (trip[day] ?? []).some((i) => i.id === id),
    [trip, day],
  );

  const setFilter = useCallback(
    <K extends keyof Filters>(k: K, v: Filters[K]) => {
      setFilters((prev) => ({ ...prev, [k]: v }));
    },
    [],
  );

  const fx = useCallback(
    (o?: Partial<Filters>) => {
      setFilters({ ...DEFAULT_FILTERS, ...o });
      router.navigate('/explore');
    },
    [router],
  );

  const goSearch = useCallback(
    (v: string) => {
      const r = searchFilters(v);
      setFilters(r.filters);
      if (r.summer) setSummer(true);
      router.navigate('/explore');
    },
    [router],
  );

  return (
    <C.Provider
      value={{
        t,
        summer,
        setSummer,
        saved,
        toggleSave,
        trip,
        day,
        setDay: setDayState,
        addToTrip,
        addDay,
        removeDay,
        removeStop,
        inDay,
        filters,
        setFilter,
        fx,
        goSearch,
        toast,
      }}
    >
      {children}
      <View pointerEvents="none" style={styles.toastWrap}>
        {msg ? (
          <View style={[styles.toast, { backgroundColor: t.ink }]}>
            <Text style={[styles.toastTxt, { color: t.bg }]}>{msg}</Text>
          </View>
        ) : null}
      </View>
    </C.Provider>
  );
}

const styles = StyleSheet.create({
  toastWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 96,
    alignItems: 'center',
    zIndex: 99,
    elevation: 99,
  },
  toast: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  toastTxt: {
    fontFamily: F.m,
    fontSize: 12.5,
  },
});
