import {
  ActionIcon,
  AppShell,
  Badge,
  Box,
  Button,
  Center,
  Chip,
  Combobox,
  ComboboxPopover,
  Container,
  darken,
  DEFAULT_THEME,
  Divider,
  Group,
  lighten,
  MantineProvider,
  Paper,
  Progress,
  Stack,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure, useFetch } from "@mantine/hooks";
import { LinkSimpleIcon, PlusIcon } from "@phosphor-icons/react";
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
    Badge: Badge.extend({
      defaultProps: { tt: "none" },
      styles: applyShadowExceptTransparent,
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

// eslint-disable-next-line max-statements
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
  const { doneMinutes, progress, remainingMinutes, totalMinutes } =
    calculateProgress(filteredMaterials);

  return (
    <MantineProvider forceColorScheme="light" theme={theme}>
      <AppShell footer={{ height: 76 }}>
        <AppShell.Main>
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
              <Stack>
                {filteredMaterials?.map((material) => (
                  <Paper key={material.identifier} p="md" shadow="sm">
                    <Group>
                      <Badge variant="outline">
                        {material.course_name} {material.course_week}.
                        {material.material_index}
                      </Badge>
                      <Text>{material.material_name}</Text>
                      <Group gap="xs" ml="auto">
                        {Boolean(material.is_optional) && (
                          <Badge variant="transparent">optional</Badge>
                        )}
                        {Boolean(material.is_listenable) && (
                          <Badge variant="transparent">listenable</Badge>
                        )}
                        <Badge pos="relative" variant="outline">
                          <Box aria-hidden component="span" opacity={0}>
                            00:00 of 00:00
                          </Box>
                          <Center component="span" inset={0} pos="absolute">
                            {formatMinutes(material.done_minutes)} of{" "}
                            {formatMinutes(material.duration_minutes)}
                          </Center>
                        </Badge>
                        <ActionIcon
                          aria-label={`open ${material.material_name}`}
                          radius="xl"
                          variant="outline"
                          {...(material.material_link
                            ? {
                                component: "a",
                                href: material.material_link,
                                rel: "noreferrer",
                                target: "_blank",
                              }
                            : { disabled: true })}
                        >
                          <LinkSimpleIcon aria-hidden />
                        </ActionIcon>
                      </Group>
                    </Group>
                  </Paper>
                ))}
              </Stack>
              <Button
                leftSection={
                  <PlusIcon aria-hidden size="1.25em" weight="bold" />
                }
                onClick={open}
                variant="light"
                w="fit-content"
              >
                add material
              </Button>
            </Stack>
          </Container>
        </AppShell.Main>
        <AppShell.Footer py="md">
          <Container>
            <Stack gap="xs">
              <Progress aria-label="study progress" value={progress} />
              <Group justify="space-between">
                <Text>
                  {formatMinutes(doneMinutes)}/{formatMinutes(totalMinutes)}{" "}
                  done
                </Text>
                <Text>{formatMinutes(remainingMinutes)} remaining</Text>
              </Group>
            </Stack>
          </Container>
        </AppShell.Footer>
      </AppShell>
      <AddMaterialModal isOpened={isModalOpened} onClose={close} />
    </MantineProvider>
  );
}

function applyShadowExceptTransparent(_currentTheme, { variant }) {
  return (
    variant !== "transparent" && {
      root: { boxShadow: "var(--mantine-shadow-xs)" },
    }
  );
}

function calculateProgress(materials) {
  let doneMinutes = 0;
  let totalMinutes = 0;

  if (materials) {
    for (const material of materials) {
      doneMinutes += material.done_minutes;
      totalMinutes += material.duration_minutes;
    }
  }

  return {
    doneMinutes,
    progress: (doneMinutes / totalMinutes) * 100,
    remainingMinutes: totalMinutes - doneMinutes,
    totalMinutes,
  };
}

function createShadow(height, color = "var(--mantine-primary-color-3)") {
  return `0 0 0 1px ${color}, 0 ${height}px 0 0 ${color}`;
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
