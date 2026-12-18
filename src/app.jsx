import {
  AppShell,
  Button,
  Center,
  Checkbox,
  Chip,
  Combobox,
  ComboboxPopover,
  Container,
  Group,
  Progress,
  ScrollArea,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { clamp, useFetch } from "@mantine/hooks";
import { modals } from "@mantine/modals";
import {
  AsteriskIcon,
  BooksIcon,
  CalendarBlankIcon,
  ClockCountdownIcon,
  HeadphonesIcon,
  PlusIcon,
  SignOutIcon,
} from "@phosphor-icons/react";

import AddMaterialModal from "./add-material-modal.jsx";
import authenticationClient from "./authentication-client.js";
import formatMinutes from "./format-minutes.js";
import MaterialCard from "./material-card.jsx";
import useMaterialFilters from "./use-material-filters.js";

export default function App() {
  const { data: materials, refetch } = useFetch("/api/materials");
  const {
    courseCodes,
    courseWeeks,
    filteredMaterials,
    onlyListenable,
    onlyRequired,
    onlyUnfinished,
    selectedCourses,
    selectedWeeks,
    setSelectedCourses,
    setSelectedWeeks,
    toggleListenable,
    toggleRequired,
    toggleUnfinished,
  } = useMaterialFilters(materials);
  const { doneMinutes, progress, remainingMinutes, totalMinutes } =
    calculateProgress(filteredMaterials);

  function openMaterialModal(material) {
    modals.open({
      children: (
        <AddMaterialModal
          courseCodes={courseCodes}
          material={material}
          onSaved={refetch}
        />
      ),
      title: material ? "Edit material" : "Add material",
    });
  }

  async function updateDoneMinutes(material, deltaMinutes) {
    const updatedDoneMinutes = clamp(
      material.doneMinutes + deltaMinutes,
      0,
      material.durationMinutes,
    );

    await fetch(`/api/materials/${material.identifier}`, {
      body: JSON.stringify({ doneMinutes: updatedDoneMinutes }),
      headers: { "Content-Type": "application/json" },
      method: "PATCH",
    });

    await refetch();
  }

  if (!materials) {
    return null;
  }

  const hasMaterials = materials.length > 0;

  return (
    <AppShell
      footer={hasMaterials ? { height: 76 } : null}
      header={{ height: 76 }}
    >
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
              {hasMaterials ? (
                <>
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
                    {filteredMaterials.map((material) => (
                      <MaterialCard
                        key={material.identifier}
                        material={material}
                        onEdit={openMaterialModal}
                        onUpdateDoneMinutes={updateDoneMinutes}
                      />
                    ))}
                  </Stack>
                </>
              ) : (
                <Text>No materials yet. Add one below to get started.</Text>
              )}
              <Button
                leftSection={
                  <PlusIcon aria-hidden size="1.25em" weight="bold" />
                }
                onClick={() => openMaterialModal()}
                variant="outline"
                w="fit-content"
              >
                Add material
              </Button>
            </Stack>
          </Container>
        </ScrollArea>
      </AppShell.Main>
      {hasMaterials && (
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
      )}
    </AppShell>
  );
}

function calculateProgress(materials) {
  let doneMinutes = 0;
  let totalMinutes = 0;

  if (materials) {
    for (const material of materials) {
      doneMinutes += material.doneMinutes;
      totalMinutes += material.durationMinutes;
    }
  }

  return {
    doneMinutes,
    progress: (doneMinutes / totalMinutes) * 100,
    remainingMinutes: totalMinutes - doneMinutes,
    totalMinutes,
  };
}
