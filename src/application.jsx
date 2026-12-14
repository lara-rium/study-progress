import { DEFAULT_THEME, MantineProvider } from "@mantine/core";

const theme = {
  autoContrast: true,
  black: DEFAULT_THEME.colors.violet[9],
  cursorType: "pointer",
  defaultRadius: "lg",
  primaryColor: "violet",
  respectReducedMotion: true,
  white: DEFAULT_THEME.colors.violet[0],
};

export default function Application() {
  return (
    <MantineProvider forceColorScheme="light" theme={theme}>
      study progress
    </MantineProvider>
  );
}
