import {
  ActionIcon,
  darken,
  DEFAULT_THEME,
  lighten,
  Tooltip,
} from "@mantine/core";

const grayBase = darken(DEFAULT_THEME.colors.violet[9], 0.35);

/* eslint-disable perfectionist/sort-arrays */
const grayColors = [
  0.94, 0.88, 0.81, 0.72, 0.62, 0.5, 0.38, 0.24, 0.12, 0.04,
].map((amount) => lighten(grayBase, amount));
/* eslint-enable perfectionist/sort-arrays */

export default {
  autoContrast: true,
  black: darken(grayColors.at(-1), 0.5),
  colors: { gray: grayColors },
  components: {
    ActionIcon: ActionIcon.extend({
      styles: (currentTheme, properties) =>
        properties.disabled && properties.variant === "outline"
          ? {
              root: {
                background: "transparent",
                borderColor: "currentColor",
                boxShadow: createShadow(
                  2,
                  "var(--mantine-color-disabled-border)",
                ),
              },
            }
          : applyShadowExceptTransparent(currentTheme, properties),
    }),
    Tooltip: Tooltip.extend({
      defaultProps: { color: "violet", variant: "white" },
      styles: { tooltip: { boxShadow: "var(--mantine-shadow-xs)" } },
    }),
  },
  cursorType: "pointer",
  defaultRadius: "lg",
  fontFamily: `'Cabin Variable', ${DEFAULT_THEME.fontFamily}`,
  primaryColor: "violet",
  respectReducedMotion: true,
  shadows: {
    lg: createShadow(7),
    md: createShadow(5),
    sm: createShadow(3),
    xl: createShadow(10),
    xs: createShadow(2),
  },
  white: lighten(grayColors[0], 0.5),
};

function applyShadowExceptTransparent(_currentTheme, { variant }) {
  return (
    variant !== "transparent" && {
      root: { boxShadow: "var(--mantine-shadow-xs)" },
    }
  );
}

function createShadow(height, color = "var(--mantine-primary-color-3)") {
  return `0 0 0 1px ${color}, 0 ${height}px 0 0 ${color}`;
}
