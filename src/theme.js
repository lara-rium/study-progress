import {
  ActionIcon,
  Checkbox,
  darken,
  DEFAULT_THEME,
  lighten,
  TooltipFloating,
} from "@mantine/core";

const grayBase = darken(DEFAULT_THEME.colors.violet[9], 0.35);

/* eslint-disable perfectionist/sort-arrays */
const grayColors = [
  0.94, 0.88, 0.81, 0.72, 0.62, 0.5, 0.38, 0.24, 0.12, 0.04,
].map((amount) => lighten(grayBase, amount));
/* eslint-enable perfectionist/sort-arrays */

export default {
  black: darken(grayColors.at(-1), 0.5),
  colors: { gray: grayColors },
  components: {
    ActionIcon: ActionIcon.extend({
      styles: (_currentTheme, { disabled, variant }) =>
        disabled &&
        variant === "outline" && {
          root: { background: "transparent", borderColor: "currentColor" },
        },
    }),
    Checkbox: Checkbox.extend({
      styles: (_currentTheme, { checked }) =>
        !checked && {
          icon: {
            color: "var(--mantine-color-dimmed)",
            opacity: 1,
            transform: "none",
          },
        },
    }),
    TooltipFloating: TooltipFloating.extend({
      defaultProps: {
        bd: "1px solid violet.3",
        bg: "white",
        // eslint-disable-next-line id-length
        c: "violet",
        fz: "xs",
        position: "top",
      },
    }),
  },
  cursorType: "pointer",
  defaultRadius: "lg",
  fontFamily: `'Cabin Variable', ${DEFAULT_THEME.fontFamily}`,
  fontFamilyMonospace: `'Cascadia Mono Variable', ${DEFAULT_THEME.fontFamilyMonospace}`,
  primaryColor: "violet",
  respectReducedMotion: true,
  shadows: { lg: "none", md: "none", sm: "none", xl: "none", xs: "none" },
  white: lighten(grayColors[0], 0.5),
};

export function createBorder(color = "var(--mantine-primary-color-3)") {
  return { border: `solid ${color}`, borderWidth: "1px 1px 3px" };
}
