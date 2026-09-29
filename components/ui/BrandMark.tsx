import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & {
  /** Petal colour. */
  color?: string;
  /** Flame and base-line colour. */
  accentColor?: string;
};

/**
 * The Vaidhikam mark: a lamp flame held by two lotus petals that together
 * read as a "V". Three solid shapes, so it stays legible down to 16px.
 * The flame's inner cut is transparent, so the mark works on any background.
 */
export default function BrandMark({
  color = "#742F27",
  accentColor = "#B28C57",
  ...props
}: Props) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path
        fill={color}
        d="M30.6 55C17.5 53 9 42 9.5 24C21.5 28.5 29.5 38.5 30.6 55ZM33.4 55C46.5 53 55 42 54.5 24C42.5 28.5 34.5 38.5 33.4 55Z"
      />
      <path
        fill={accentColor}
        fillRule="evenodd"
        d="M32 8C36 15.5 41 21 41 30A9 9 0 0 1 23 30C23 21 28 15.5 32 8ZM32 21.5C33.8 25 35.6 27.4 35.6 30.6A3.6 3.6 0 0 1 28.4 30.6C28.4 27.4 30.2 25 32 21.5Z"
      />
      <path
        d="M22 59.5H42"
        stroke={accentColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
