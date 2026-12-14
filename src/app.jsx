import {
  ActionIcon,
  Anchor,
  Container,
  darken,
  DEFAULT_THEME,
  Divider,
  Group,
  lighten,
  List,
  MantineProvider,
  Stack,
  Title,
} from "@mantine/core";
import { useDisclosure, useFetch } from "@mantine/hooks";
import { PlusCircleIcon } from "@phosphor-icons/react";

import AddMaterialModal from "./add-material-modal.jsx";

const grayBase = darken(DEFAULT_THEME.colors.violet[9], 0.35);

/* eslint-disable perfectionist/sort-arrays */
const grayColors = [
  0.94, 0.88, 0.81, 0.72, 0.62, 0.5, 0.38, 0.24, 0.12, 0.04,
].map((amount) => lighten(grayBase, amount));
/* eslint-enable perfectionist/sort-arrays */

const theme = {
  autoContrast: true,
  black: darken(grayColors.at(-1), 0.5),
  colors: { gray: grayColors },
  cursorType: "pointer",
  defaultRadius: "lg",
  fontFamily: `'Cabin Variable', ${DEFAULT_THEME.fontFamily}`,
  primaryColor: "violet",
  respectReducedMotion: true,
  shadows: {
    lg: "0 1px 2px 0 rgba(0, 0, 0, 0.09), 0 2.4px 12px 0 rgba(0, 0, 0, 0.18)",
    md: "0 1px 2px 0 rgba(0, 0, 0, 0.09), 0 1.2px 6px 0 rgba(0, 0, 0, 0.18)",
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.09), 0 0.6px 3px 0 rgba(0, 0, 0, 0.18)",
    xl: "0 1px 3px 0 rgba(0, 0, 0, 0.09), 0 4px 20px 0 rgba(0, 0, 0, 0.18)",
    xs: "0 1px 2px 0 rgba(0, 0, 0, 0.09), 0 0.3px 1.5px 0 rgba(0, 0, 0, 0.18)",
  },
  white: lighten(grayColors[0], 0.5),
};

export default function App() {
  const [isModalOpened, { close, open }] = useDisclosure();
  const { data: materials } = useFetch("/api/materials");

  return (
    <MantineProvider forceColorScheme="light" theme={theme}>
      <Container py="xl">
        <Stack gap="xl">
          <Group justify="center">
            <Title>study progress</Title>
            <ActionIcon
              aria-label="add material"
              onClick={open}
              variant="transparent"
            >
              <PlusCircleIcon aria-hidden size="100%" weight="duotone" />
            </ActionIcon>
          </Group>
          <Divider />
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
        </Stack>
      </Container>
      <AddMaterialModal isOpened={isModalOpened} onClose={close} />
    </MantineProvider>
  );
}

function formatMinutes(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}
