import Svg, { Path } from "react-native-svg";
import { withUniwind } from "uniwind";

/** `back` and `forward` are drawn for right-to-left reading. */
const PATHS = {
  home: "M4 11l8-7 8 7v9H4z",
  box: "M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9",
  samples: "M12 4v16M4 12h16M6.5 6.5l11 11M17.5 6.5l-11 11",
  account: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 20c1-4 4-6 8-6s7 2 8 6",
  forward: "M14 6l-6 6 6 6",
  back: "M10 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  minus: "M6 12h12",
  plus: "M6 12h12M12 6v12",
};
const TONES = {
  default: "accent-foreground",
  muted: "accent-muted",
  inverse: "accent-inverse-foreground",
};

const StyledSvg = withUniwind(Svg);

type Props = {
  name: keyof typeof PATHS;
  size?: number;
  weight?: number;
  tone?: keyof typeof TONES;
};

/** Decorative. The control around it carries the accessible name. */
export function Icon({ name, size = 24, weight = 2, tone = "default" }: Props) {
  return (
    <StyledSvg width={size} height={size} viewBox="0 0 24 24" fill="none" colorClassName={TONES[tone]}>
      <Path d={PATHS[name]} stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" />
    </StyledSvg>
  );
}
