import { SvgXml } from 'react-native-svg';

/** Figma Make `/icon.svg` — mint mark with stylized 2 + spark. */
export const BRAND_ICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="30" fill="#c3f180"/><path d="M31 43c4-21 49-27 57-5 9 25-24 39-35 50h34l-4 15H26l3-14c7-16 44-31 44-45 0-12-20-8-24 2Z" fill="#1b2118"/><path d="m100 13 4 13 13 4-13 4-4 13-4-13-13-4 13-4Z" fill="#1b2118"/></svg>';

type BrandIconProps = {
  size?: number;
};

export function BrandIcon({ size = 40 }: BrandIconProps) {
  return (
    <SvgXml
      xml={BRAND_ICON_SVG}
      width={size}
      height={size}
      accessibilityRole="image"
      accessibilityLabel="2GETHER"
    />
  );
}
