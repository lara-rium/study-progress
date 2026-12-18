import {
  Autocomplete,
  Button,
  Checkbox,
  Group,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { TimePicker } from "@mantine/dates";
import { isNotEmpty, useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import {
  BookOpenTextIcon,
  BooksIcon,
  CalendarBlankIcon,
  CheckIcon,
  ClockIcon,
  HeadphonesIcon,
  LinkSimpleIcon,
  ListNumbersIcon,
  QuestionMarkIcon,
  TrashIcon,
} from "@phosphor-icons/react";

import formatMinutes from "./format-minutes.js";

export default function AddMaterialModal({ courseCodes, material, onSaved }) {
  const form = useForm({
    initialValues: createInitialValues(material),
    validate: {
      courseCode: isNotEmpty("Required"),
      courseWeek: isNotEmpty("Required"),
      duration: isNotEmpty("Required"),
      materialIndex: isNotEmpty("Required"),
      materialName: isNotEmpty("Required"),
    },
  });

  async function handleDelete() {
    await fetch(`/api/materials/${material.identifier}`, { method: "DELETE" });

    await onSaved();
    modals.closeAll();
  }

  async function handleSubmit({ duration, ...otherFields }) {
    const [durationHours, durationMinutes] = duration.split(":").map(Number);
    const endpoint = material
      ? `/api/materials/${material.identifier}`
      : "/api/materials";
    const method = material ? "PATCH" : "POST";

    await fetch(endpoint, {
      body: JSON.stringify({
        ...otherFields,
        durationMinutes: durationHours * 60 + durationMinutes,
      }),
      headers: { "Content-Type": "application/json" },
      method,
    });

    await onSaved();
    modals.closeAll();
  }

  return (
    <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Group align="flex-start" grow>
          <Autocomplete
            data={courseCodes}
            label="Course code"
            leftSection={<BooksIcon aria-hidden />}
            required
            {...form.getInputProps("courseCode")}
          />
          <NumberInput
            allowDecimal={false}
            allowNegative={false}
            label="Course week"
            leftSection={<CalendarBlankIcon aria-hidden />}
            required
            {...form.getInputProps("courseWeek")}
          />
          <NumberInput
            allowDecimal={false}
            allowNegative={false}
            label="Material number"
            leftSection={<ListNumbersIcon aria-hidden />}
            required
            {...form.getInputProps("materialIndex")}
          />
        </Group>
        <TextInput
          label="Material name"
          leftSection={<BookOpenTextIcon aria-hidden />}
          required
          {...form.getInputProps("materialName")}
        />
        <Group align="flex-start">
          <TimePicker
            flex={1}
            hoursInputLabel="Hours"
            label="Material duration"
            leftSection={<ClockIcon aria-hidden />}
            minutesInputLabel="Minutes"
            required
            type="duration"
            {...form.getInputProps("duration")}
          />
          <Checkbox
            icon={QuestionMarkIcon}
            label="Optional"
            mt="xl"
            variant="outline"
            {...form.getInputProps("isOptional", { type: "checkbox" })}
          />
        </Group>
        <TextInput
          label="Material link"
          leftSection={<LinkSimpleIcon aria-hidden />}
          {...form.getInputProps("materialLink")}
        />
        <TextInput
          label="Material audio link"
          leftSection={<HeadphonesIcon aria-hidden />}
          {...form.getInputProps("materialAudioLink")}
        />
        <Group grow>
          {material && (
            <Button
              color="red"
              leftSection={
                <TrashIcon aria-hidden size="1.25em" weight="bold" />
              }
              onClick={handleDelete}
              variant="outline"
            >
              Delete
            </Button>
          )}
          <Button
            leftSection={<CheckIcon aria-hidden size="1.25em" weight="bold" />}
            type="submit"
            variant="outline"
          >
            Save
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

function createInitialValues(material) {
  if (!material) {
    return {
      courseCode: "",
      courseWeek: "",
      duration: "",
      isOptional: false,
      materialAudioLink: "",
      materialIndex: "",
      materialLink: "",
      materialName: "",
    };
  }

  return {
    ...material,
    duration: formatMinutes(material.durationMinutes),
    materialAudioLink: material.materialAudioLink ?? "",
    materialLink: material.materialLink ?? "",
  };
}
