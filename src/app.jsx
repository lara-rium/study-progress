import {
  Anchor,
  Button,
  Chip,
  Combobox,
  ComboboxPopover,
  Container,
  darken,
  DEFAULT_THEME,
  Divider,
  Group,
  lighten,
  List,
  MantineProvider,
  Stack,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure, useFetch } from "@mantine/hooks";
import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";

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
  const [onlyListenable, { toggle: toggleListenable }] = useDisclosure();
  const [onlyRequired, { toggle: toggleRequired }] = useDisclosure();
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [selectedWeeks, setSelectedWeeks] = useState([]);

  const courseNames = [
    ...new Set(materials?.map((material) => material.course_name)),
  ];
  const courseWeeks = [
    ...new Set(materials?.map((material) => String(material.course_week))),
  ];
  const filteredMaterials = materials?.filter((material) =>
    matchesFilters(material, {
      onlyListenable,
      onlyRequired,
      selectedCourses,
      selectedWeeks,
    }),
  );

  return (
    <MantineProvider forceColorScheme="light" theme={theme}>
      <Container py="xl">
        <Stack gap="xl">
          <Title ta="center">study progress</Title>
          <Divider />
          <Stack gap="sm">
            <Group justify="space-between">
              <ComboboxPopover
                data={courseNames}
                multiple
                onChange={setSelectedCourses}
                value={selectedCourses}
              >
                <ComboboxPopover.Target>
                  <Button
                    color={selectedCourses.length > 0 ? "violet" : "gray.1"}
                    rightSection={<Combobox.Chevron color="currentColor" />}
                  >
                    courses
                  </Button>
                </ComboboxPopover.Target>
              </ComboboxPopover>
              <Group>
                <Switch
                  checked={onlyRequired}
                  label="required"
                  onChange={toggleRequired}
                />
                <Switch
                  checked={onlyListenable}
                  label="listenable"
                  onChange={toggleListenable}
                />
              </Group>
            </Group>
            <Group gap="xs">
              <Text>week</Text>
              <Chip.Group
                multiple
                onChange={setSelectedWeeks}
                value={selectedWeeks}
              >
                {courseWeeks.map((courseWeek) => (
                  <Chip key={courseWeek} value={courseWeek}>
                    {courseWeek}
                  </Chip>
                ))}
              </Chip.Group>
            </Group>
          </Stack>
          <List>
            {filteredMaterials?.map((material) => (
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
          <Button
            leftSection={<PlusIcon aria-hidden size="1.25em" weight="bold" />}
            onClick={open}
            variant="light"
            w="fit-content"
          >
            add material
          </Button>
        </Stack>
      </Container>
      <AddMaterialModal isOpened={isModalOpened} onClose={close} />
    </MantineProvider>
  );
}

function formatMinutes(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function matchesFilters(
  material,
  { onlyListenable, onlyRequired, selectedCourses, selectedWeeks },
) {
  if (
    selectedCourses.length > 0 &&
    !selectedCourses.includes(material.course_name)
  ) {
    return false;
  }

  if (
    selectedWeeks.length > 0 &&
    !selectedWeeks.includes(String(material.course_week))
  ) {
    return false;
  }

  if (onlyRequired && material.is_optional) {
    return false;
  }

  if (onlyListenable && !material.is_listenable) {
    return false;
  }

  return true;
}
