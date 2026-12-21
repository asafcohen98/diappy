// Generated from design/logo. Edit the SVG first, then copy it here. The only app file allowed to hold raw colors.
import type { ReactNode } from "react";
import { View } from "react-native";
import Svg, { Circle, Ellipse, G, Path } from "react-native-svg";

// prettier-ignore
const MOODS = {
  calmOnDark: <><Circle cx="28" cy="25" r="19" fill="#AB94EE" /><Circle cx="28" cy="25" r="9" fill="#E6DCFD" /><Circle cx="132" cy="25" r="19" fill="#AB94EE" /><Circle cx="132" cy="25" r="9" fill="#E6DCFD" /><Circle cx="80" cy="80" r="71.5" fill="#AB94EE" /><Path d="M8.06 82.87Q80 107.13 151.94 82.87A72 72 0 0 1 144.48 112.04A27 27 0 0 0 116.2 142.24A72 72 0 0 1 43.8 142.24A27 27 0 0 0 15.52 112.04A72 72 0 0 1 8.06 82.87Z" fill="#FFFFFF" /><Ellipse cx="52" cy="59" rx="8.5" ry="10" fill="#17131F" /><Circle cx="54.8" cy="55" r="3.2" fill="#FFFFFF" /><Circle cx="49.4" cy="63" r="1.6" fill="#FFFFFF" /><Ellipse cx="108" cy="59" rx="8.5" ry="10" fill="#17131F" /><Circle cx="110.8" cy="55" r="3.2" fill="#FFFFFF" /><Circle cx="105.4" cy="63" r="1.6" fill="#FFFFFF" /><Ellipse cx="36" cy="75" rx="9" ry="6" fill="#C6B2F7" /><Ellipse cx="124" cy="75" rx="9" ry="6" fill="#C6B2F7" /><Path d="M73.5 74Q80 81.5 86.5 74" fill="none" stroke="#17131F" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></>,
  calmOnLilac: <><Circle cx="28" cy="25" r="19" fill="#17131F" /><Circle cx="28" cy="25" r="9" fill="#8E73DC" /><Circle cx="132" cy="25" r="19" fill="#17131F" /><Circle cx="132" cy="25" r="9" fill="#8E73DC" /><Circle cx="80" cy="80" r="71.5" fill="#17131F" /><Path d="M8.06 82.87Q80 107.13 151.94 82.87A72 72 0 0 1 144.48 112.04A27 27 0 0 0 116.2 142.24A72 72 0 0 1 43.8 142.24A27 27 0 0 0 15.52 112.04A72 72 0 0 1 8.06 82.87Z" fill="#FFFFFF" /><Circle cx="55" cy="58" r="14" fill="#FFFFFF" /><Circle cx="56.5" cy="58" r="10" fill="#17131F" /><Circle cx="60" cy="54" r="3.4" fill="#FFFFFF" /><Circle cx="105" cy="58" r="14" fill="#FFFFFF" /><Circle cx="103.5" cy="58" r="10" fill="#17131F" /><Circle cx="107" cy="54" r="3.4" fill="#FFFFFF" /><Ellipse cx="33" cy="75" rx="9" ry="6" fill="#4B3E66" /><Ellipse cx="127" cy="75" rx="9" ry="6" fill="#4B3E66" /><Path d="M73.5 74Q80 81.5 86.5 74" fill="none" stroke="#FFFFFF" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></>,
  alert: <><Circle cx="28" cy="25" r="19" fill="#17131F" /><Circle cx="28" cy="25" r="9" fill="#8E73DC" /><Circle cx="132" cy="25" r="19" fill="#17131F" /><Circle cx="132" cy="25" r="9" fill="#8E73DC" /><Circle cx="80" cy="80" r="71.5" fill="#17131F" /><Path d="M8.06 82.87Q80 107.13 151.94 82.87A72 72 0 0 1 144.48 112.04A27 27 0 0 0 116.2 142.24A72 72 0 0 1 43.8 142.24A27 27 0 0 0 15.52 112.04A72 72 0 0 1 8.06 82.87Z" fill="#FFFFFF" /><Circle cx="54" cy="54" r="16" fill="#FFFFFF" /><Circle cx="54" cy="54" r="9.5" fill="#17131F" /><Circle cx="57.5" cy="50" r="3.2" fill="#FFFFFF" /><Ellipse cx="34" cy="76" rx="9" ry="6" fill="#4B3E66" /><Circle cx="106" cy="54" r="16" fill="#FFFFFF" /><Circle cx="106" cy="54" r="9.5" fill="#17131F" /><Circle cx="109.5" cy="50" r="3.2" fill="#FFFFFF" /><Ellipse cx="126" cy="76" rx="9" ry="6" fill="#4B3E66" /><Ellipse cx="81" cy="80" rx="4.2" ry="5" fill="#FFFFFF" /></>,
  asleep: <><Circle cx="28" cy="25" r="19" fill="#AB94EE" /><Circle cx="28" cy="25" r="9" fill="#E6DCFD" /><Circle cx="132" cy="25" r="19" fill="#AB94EE" /><Circle cx="132" cy="25" r="9" fill="#E6DCFD" /><Circle cx="80" cy="80" r="71.5" fill="#AB94EE" /><Path d="M8.06 82.87Q80 107.13 151.94 82.87A72 72 0 0 1 144.48 112.04A27 27 0 0 0 116.2 142.24A72 72 0 0 1 43.8 142.24A27 27 0 0 0 15.52 112.04A72 72 0 0 1 8.06 82.87Z" fill="#DFD3FC" /><Path d="M46 54A13 13 0 0 0 70 54" fill="none" stroke="#17131F" strokeWidth="5" strokeLinecap="round" /><Path d="M90 54A13 13 0 0 0 114 54" fill="none" stroke="#17131F" strokeWidth="5" strokeLinecap="round" /><Path d="M75 78Q80 82 85 78" fill="none" stroke="#17131F" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /></>,
} satisfies Record<string, ReactNode>;

export type Mood = keyof typeof MOODS;

export function Character({ mood, size }: { mood: Mood; size: number }) {
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Svg viewBox="6 4 148 148" width={size} height={size}>
        {MOODS[mood]}
      </Svg>
    </View>
  );
}

export function Wordmark({ width = 96, color = "#FFFFFF" }: { width?: number; color?: string }) {
  return (
    <View accessible accessibilityRole="image" accessibilityLabel="Diappy">
      <Svg viewBox="4 18 492 164" width={width} height={width / 3}>
        <G fill="none" stroke={color} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round">
          <Circle cx="45" cy="100" r="33" />
          <Path d="M78 28V133" />
          <Path d="M113 67V133" />
          <Circle cx="176" cy="100" r="33" />
          <Path d="M209 67V133" />
          <Path d="M246 67V173" />
          <Circle cx="279" cy="100" r="33" />
          <Path d="M341 67V173" />
          <Circle cx="374" cy="100" r="33" />
          <Path d="M432 67L460 131M488 67L442 173" />
        </G>
        <Circle cx="113" cy="38" r="10.5" fill={color} />
      </Svg>
    </View>
  );
}
