import {
  Anchor,
  DEFAULT_THEME,
  List,
  MantineProvider,
  Title,
} from "@mantine/core";
import { useFetch } from "@mantine/hooks";

const theme = {
  autoContrast: true,
  black: DEFAULT_THEME.colors.violet[9],
  cursorType: "pointer",
  defaultRadius: "lg",
  primaryColor: "violet",
  respectReducedMotion: true,
  white: DEFAULT_THEME.colors.violet[0],
};

function formatMinutes(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

export default function Application() {
  const { data: materials } = useFetch("/api/materials");

  return (
    <MantineProvider forceColorScheme="light" theme={theme}>
      <Title>study progress</Title>
      <List>
        {materials?.map((material) => (
          <List.Item key={material.identifier}>
            {material.course_name} · week {material.course_week} ·{" "}
            {material.material_link ? (
              <Anchor
                href={material.material_link}
                rel="noreferrer"
                target="_blank"
              >
                {material.material_name}
              </Anchor>
            ) : (
              material.material_name
            )}{" "}
            · {formatMinutes(material.done_minutes)}/
            {formatMinutes(material.duration_minutes)}
          </List.Item>
        ))}
      </List>
    </MantineProvider>
  );
}
