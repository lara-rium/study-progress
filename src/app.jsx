/* eslint-disable max-lines */
import {
  ActionIcon,
  AppShell,
  Button,
  Checkbox,
  Chip,
  Combobox,
  ComboboxPopover,
  Container,
  Group,
  Paper,
  Progress,
  ScrollArea,
  Stack,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { clamp, useDisclosure, useFetch } from "@mantine/hooks";
import {
  AsteriskIcon,
  BooksIcon,
  CalendarBlankIcon,
  ClockCountdownIcon,
  HeadphonesIcon,
  LinkSimpleIcon,
  MinusIcon,
  PlusIcon,
  SignOutIcon,
} from "@phosphor-icons/react";
import { useState } from "react";

import AddMaterialModal from "./add-material-modal.jsx";
import authenticationClient from "./authentication-client.js";

// eslint-disable-next-line max-statements
export default function App() {
  const [isModalOpened, { close, open }] = useDisclosure();
  const { data: materials, refetch } = useFetch("/api/materials");
  const [onlyListenable, { toggle: toggleListenable }] = useDisclosure();
  const [onlyRequired, { toggle: toggleRequired }] = useDisclosure();
  const [onlyUnfinished, { toggle: toggleUnfinished }] = useDisclosure();
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [selectedWeeks, setSelectedWeeks] = useState([]);

  const courseCodes = [
    ...new Set(materials?.map((material) => material.course_code)),
  ];
  const courseWeeks = [
    ...new Set(materials?.map((material) => material.course_week)),
  ].toSorted((firstWeek, secondWeek) => firstWeek - secondWeek);
  const filteredMaterials = materials?.filter((material) =>
    matchesFilters(material, {
      onlyListenable,
      onlyRequired,
      onlyUnfinished,
      selectedCourses,
      selectedWeeks,
    }),
  );
  const { doneMinutes, progress, remainingMinutes, totalMinutes } =
    calculateProgress(filteredMaterials);

  async function updateDoneMinutes(material, deltaMinutes) {
    const updatedDoneMinutes = clamp(
      material.done_minutes + deltaMinutes,
      0,
      material.duration_minutes,
    );

    await fetch(`/api/materials/${material.identifier}`, {
      body: JSON.stringify({ doneMinutes: updatedDoneMinutes }),
      headers: { "Content-Type": "application/json" },
      method: "PATCH",
    });

    await refetch();
  }

  return (
    <>
      <AppShell footer={{ height: 76 }} header={{ height: 76 }}>
        <AppShell.Header>
          <Container h="100%">
            <Group h="100%" justify="space-between">
              <Title>Study Progress</Title>
              <Button
                leftSection={
                  <SignOutIcon aria-hidden size="1.25em" weight="bold" />
                }
                onClick={() => authenticationClient.signOut()}
                size="xs"
                variant="outline"
              >
                Sign out
              </Button>
            </Group>
          </Container>
        </AppShell.Header>
        <AppShell.Main h="100dvh">
          <ScrollArea h="100%">
            <Container py="xl">
              <Stack gap="xl">
                <Stack gap="sm">
                  <Group>
                    <ComboboxPopover
                      data={courseCodes}
                      multiple
                      onChange={setSelectedCourses}
                      value={selectedCourses}
                    >
                      <ComboboxPopover.Target>
                        <Button
                          flex={1}
                          leftSection={<BooksIcon aria-hidden />}
                          rightSection={
                            <Combobox.Chevron color="currentColor" />
                          }
                          styles={{ label: { marginInlineEnd: "auto" } }}
                          variant={
                            selectedCourses.length > 0 ? "outline" : "default"
                          }
                        >
                          Courses
                        </Button>
                      </ComboboxPopover.Target>
                    </ComboboxPopover>
                    <Group>
                      <Checkbox
                        checked={onlyRequired}
                        icon={AsteriskIcon}
                        label="Required"
                        onChange={toggleRequired}
                        variant="outline"
                      />
                      <Checkbox
                        checked={onlyListenable}
                        icon={HeadphonesIcon}
                        label="Listenable"
                        onChange={toggleListenable}
                        variant="outline"
                      />
                      <Checkbox
                        checked={onlyUnfinished}
                        icon={ClockCountdownIcon}
                        label="Unfinished"
                        onChange={toggleUnfinished}
                        variant="outline"
                      />
                    </Group>
                  </Group>
                  <Group gap="xs">
                    <Group gap={4}>
                      <CalendarBlankIcon aria-hidden />
                      <Text>Week</Text>
                    </Group>
                    <Chip.Group
                      multiple
                      onChange={setSelectedWeeks}
                      value={selectedWeeks}
                    >
                      {courseWeeks.map((courseWeek) => (
                        <Chip
                          key={courseWeek}
                          value={String(courseWeek)}
                          variant="outline"
                        >
                          {courseWeek}
                        </Chip>
                      ))}
                    </Chip.Group>
                  </Group>
                </Stack>
                <Stack>
                  {filteredMaterials?.map((material) => (
                    <Progress.Root
                      h="auto"
                      key={material.identifier}
                      p="1px 1px 3px"
                    >
                      <Progress.Section
                        aria-hidden
                        inset={0}
                        pos="absolute"
                        value={
                          (material.done_minutes / material.duration_minutes) *
                          100
                        }
                        withAria={false}
                      />
                      <Paper
                        flex={1}
                        p="md"
                        pos="relative"
                        radius="calc(var(--mantine-radius-default) - 1px)"
                      >
                        <Group>
                          <Text c="dimmed" size="sm">
                            {material.course_code} {material.course_week}.
                            {material.material_index}
                          </Text>
                          <Group gap="xs">
                            <Text>{material.material_name}</Text>
                            {!material.is_optional && (
                              <Tooltip.Floating label="Required">
                                <AsteriskIcon
                                  aria-label="Required"
                                  color="var(--mantine-color-dimmed)"
                                />
                              </Tooltip.Floating>
                            )}
                          </Group>
                          <Group gap="xs" ml="auto">
                            <ActionIcon.Group>
                              <Tooltip.Floating label="-5 minutes">
                                <ActionIcon
                                  aria-label={`Subtract 5 minutes from ${material.material_name}`}
                                  disabled={material.done_minutes <= 0}
                                  miw="auto"
                                  onClick={() =>
                                    updateDoneMinutes(material, -5)
                                  }
                                  pl={6}
                                  pr={2}
                                  variant="outline"
                                  w="auto"
                                >
                                  <MinusIcon aria-hidden />
                                </ActionIcon>
                              </Tooltip.Floating>
                              <ActionIcon.GroupSection
                                px={5}
                                size="md"
                                variant="outline"
                              >
                                <Text ff="monospace" size="sm">
                                  {formatMinutes(material.done_minutes)} of{" "}
                                  {formatMinutes(material.duration_minutes)}
                                </Text>
                              </ActionIcon.GroupSection>
                              <Tooltip.Floating label="+5 minutes">
                                <ActionIcon
                                  aria-label={`Add 5 minutes to ${material.material_name}`}
                                  disabled={
                                    material.done_minutes >=
                                    material.duration_minutes
                                  }
                                  miw="auto"
                                  onClick={() => updateDoneMinutes(material, 5)}
                                  pl={2}
                                  pr={6}
                                  variant="outline"
                                  w="auto"
                                >
                                  <PlusIcon aria-hidden />
                                </ActionIcon>
                              </Tooltip.Floating>
                            </ActionIcon.Group>
                            <ActionIcon
                              aria-label={`Listen to ${material.material_name}`}
                              radius="xl"
                              variant="outline"
                              {...createLinkProperties(
                                material.material_audio_link,
                              )}
                            >
                              <HeadphonesIcon aria-hidden />
                            </ActionIcon>
                            <ActionIcon
                              aria-label={`Open ${material.material_name}`}
                              radius="xl"
                              variant="outline"
                              {...createLinkProperties(material.material_link)}
                            >
                              <LinkSimpleIcon aria-hidden />
                            </ActionIcon>
                          </Group>
                        </Group>
                      </Paper>
                    </Progress.Root>
                  ))}
                </Stack>
                <Button
                  leftSection={
                    <PlusIcon aria-hidden size="1.25em" weight="bold" />
                  }
                  onClick={open}
                  variant="outline"
                  w="fit-content"
                >
                  Add material
                </Button>
              </Stack>
            </Container>
          </ScrollArea>
        </AppShell.Main>
        <AppShell.Footer py="md">
          <Container>
            <Stack gap="xs">
              <Progress aria-label="Study progress" value={progress} />
              <Group justify="space-between">
                <Text>
                  {formatMinutes(doneMinutes)} of {formatMinutes(totalMinutes)}{" "}
                  done
                </Text>
                <Text>{formatMinutes(remainingMinutes)} remaining</Text>
              </Group>
            </Stack>
          </Container>
        </AppShell.Footer>
      </AppShell>
      <AddMaterialModal
        courseCodes={courseCodes}
        isOpened={isModalOpened}
        onClose={close}
      />
    </>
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

function createLinkProperties(link) {
  return link
    ? { component: "a", href: link, rel: "noreferrer", target: "_blank" }
    : { disabled: true };
}

function formatMinutes(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

// eslint-disable-next-line max-statements, sonarjs/cyclomatic-complexity
function matchesFilters(
  material,
  {
    onlyListenable,
    onlyRequired,
    onlyUnfinished,
    selectedCourses,
    selectedWeeks,
  },
) {
  if (
    selectedCourses.length > 0 &&
    !selectedCourses.includes(material.course_code)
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

  if (onlyListenable && !material.material_audio_link) {
    return false;
  }

  if (onlyUnfinished && material.done_minutes >= material.duration_minutes) {
    return false;
  }

  return true;
}
