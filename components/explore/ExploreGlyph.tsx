import Svg, { Circle, Path } from 'react-native-svg';

export type GlyphName =
  | 'arrow'
  | 'search'
  | 'close'
  | 'heart'
  | 'people'
  | 'clock'
  | 'check'
  | 'shuffle';

type Props = {
  name: GlyphName;
  size?: number;
  color?: string;
};

export function ExploreGlyph({ name, size = 20, color = 'currentColor' }: Props) {
  const stroke = color === 'currentColor' ? '#e8ebe3' : color;

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      {name === 'arrow' ? (
        <Path
          d="M4 12h16m-6-6 6 6-6 6"
          stroke={stroke}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {name === 'search' ? (
        <>
          <Circle
            cx={10.5}
            cy={10.5}
            r={6.5}
            stroke={stroke}
            strokeWidth={1.6}
          />
          <Path
            d="m16 16 5 5"
            stroke={stroke}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </>
      ) : null}
      {name === 'close' ? (
        <Path
          d="m6 6 12 12M6 18 18 6"
          stroke={stroke}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      ) : null}
      {name === 'heart' ? (
        <Path
          d="M20.8 5.6a5.4 5.4 0 0 0-7.6 0L12 6.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 22l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z"
          stroke={stroke}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {name === 'people' ? (
        <>
          <Circle cx={9} cy={8} r={3} stroke={stroke} strokeWidth={1.6} />
          <Path
            d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m3 10v-3a5 5 0 0 0-3-4"
            stroke={stroke}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}
      {name === 'clock' ? (
        <>
          <Circle cx={12} cy={12} r={9} stroke={stroke} strokeWidth={1.6} />
          <Path
            d="M12 7v5l3 2"
            stroke={stroke}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}
      {name === 'check' ? (
        <Path
          d="m5 12 4 4L19 6"
          stroke={stroke}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      {name === 'shuffle' ? (
        <Path
          d="m3 5 3 0c5 0 7 14 12 14h3m-4-4 4 4-4 4M3 19h3c2 0 3-2 4-4m4-6c1-2 2-4 4-4h3m-4-4 4 4-4 4"
          stroke={stroke}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
    </Svg>
  );
}
