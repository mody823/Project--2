import type { ReactNode } from 'react';
import type { ColorValue } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

// Same line icons as the web prototype (previously an SVG sprite).
export type IconName =
  | 'search' | 'heart' | 'heart-f' | 'star' | 'back' | 'close' | 'plus' | 'check'
  | 'home' | 'compass' | 'cal' | 'beach' | 'medina' | 'nature' | 'dining'
  | 'night' | 'bag' | 'adv' | 'wel' | 'sun' | 'clock' | 'users' | 'pin'
  | 'tag' | 'ext';

const HEART =
  'M12 20.3l-1.4-1.3C5.9 14.7 3 12.1 3 8.9 3 6.2 5.1 4.2 7.7 4.2c1.5 0 2.9.7 3.8 1.8.9-1.1 2.3-1.8 3.8-1.8 2.6 0 4.7 2 4.7 4.7 0 3.2-2.9 5.8-7.6 10.1z';
const STAR =
  'M12 3.4l2.6 5.3 5.9.9-4.3 4.2 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.2 5.9-.9z';

const SHAPES: Record<IconName, ReactNode> = {
  search: (
    <>
      <Circle cx="11" cy="11" r="7" />
      <Path d="M20 20l-3.6-3.6" />
    </>
  ),
  heart: <Path d={HEART} />,
  'heart-f': <Path d={HEART} />,
  star: <Path d={STAR} />,
  back: <Path d="M15 5l-7 7 7 7" />,
  close: <Path d="M6 6l12 12M18 6L6 18" />,
  plus: <Path d="M12 5v14M5 12h14" />,
  check: <Path d="M5 12.5l4.5 4.5L19 7" />,
  home: <Path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />,
  compass: (
    <>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z" />
    </>
  ),
  cal: (
    <>
      <Rect x="4" y="5.5" width="16" height="15" rx="2" />
      <Path d="M4 10h16M8.5 3v4M15.5 3v4" />
    </>
  ),
  beach: (
    <>
      <Path d="M12 4a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8z" />
      <Path d="M12 12v6.5a2.2 2.2 0 0 0 4.4 0" />
      <Path d="M3 21h18" />
    </>
  ),
  medina: (
    <>
      <Path d="M5 21V10.5a7 7 0 0 1 14 0V21" />
      <Path d="M3 21h18" />
      <Path d="M9.5 21v-5.5a2.5 2.5 0 0 1 5 0V21" />
    </>
  ),
  nature: (
    <>
      <Path d="M3 19l6-10 4 6.5 2.2-3 5.8 6.5z" />
      <Circle cx="17.5" cy="6.5" r="2" />
    </>
  ),
  dining: (
    <>
      <Path d="M7 3v6.5a2.2 2.2 0 0 0 4.4 0V3M9.2 3v18" />
      <Path d="M16.5 21V3c2.2 1.6 3.3 4.3 3.3 7.2 0 2.6-1.2 4.3-3.3 4.9" />
    </>
  ),
  night: <Path d="M20 14.6A8.2 8.2 0 0 1 9.4 4 8.4 8.4 0 1 0 20 14.6z" />,
  bag: (
    <>
      <Rect x="5" y="8" width="14" height="12" rx="2" />
      <Path d="M9 8V5.5h6V8M9 12.5v3.5M15 12.5v3.5" />
    </>
  ),
  adv: (
    <>
      <Circle cx="6" cy="18" r="2" />
      <Circle cx="18" cy="6" r="2" />
      <Path d="M8 18h6.5a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6H16" />
    </>
  ),
  wel: (
    <>
      <Path d="M12 20.5c-4.5 0-8-3.2-8-7.3 4.5 0 8 3.2 8 7.3zM12 20.5c4.5 0 8-3.2 8-7.3-4.5 0-8 3.2-8 7.3z" />
      <Path d="M12 20.5c-1.2-2.8-1.2-6.4 0-9.5 1.2 3.1 1.2 6.7 0 9.5z" />
    </>
  ),
  sun: (
    <>
      <Circle cx="12" cy="12" r="4" />
      <Path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" />
    </>
  ),
  clock: (
    <>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M12 7v5.3l3 1.8" />
    </>
  ),
  users: (
    <>
      <Circle cx="9" cy="8" r="3.4" />
      <Path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
      <Path d="M16 4.9a3.4 3.4 0 0 1 0 6.2M17.5 14.6a6 6 0 0 1 3.7 5.4" />
    </>
  ),
  pin: (
    <>
      <Path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <Circle cx="12" cy="10" r="2.5" />
    </>
  ),
  tag: (
    <>
      <Path d="M3.5 12.5V5a1.5 1.5 0 0 1 1.5-1.5h7.5l8 8-9 9z" />
      <Circle cx="8" cy="8" r="1.4" />
    </>
  ),
  ext: <Path d="M7 17L17 7M9.5 7H17v7.5" />,
};

const SOLID: ReadonlySet<IconName> = new Set(['star', 'heart-f']);

type Props = {
  name: IconName;
  size?: number;
  color?: ColorValue;
  strokeWidth?: number;
};

export function Icon({ name, size = 18, color = '#1B1A18', strokeWidth = 1.7 }: Props) {
  const solid = SOLID.has(name);
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {solid ? (
        <Path
          d={name === 'star' ? STAR : HEART}
          fill={color}
          stroke="none"
        />
      ) : (
        SHAPES[name]
      )}
    </Svg>
  );
}
