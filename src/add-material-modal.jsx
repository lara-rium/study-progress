import {
  Autocomplete,
  Button,
  Checkbox,
  Group,
  Modal,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { TimePicker } from "@mantine/dates";
import { isNotEmpty, useForm } from "@mantine/form";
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
} from "@phosphor-icons/react";

import { createBorder } from "./theme.js";

export default function AddMaterialModal({ courseCodes, isOpened, onClose }) {
  const form = useForm({
    initialValues: {
      courseCode: "",
      courseWeek: "",
      duration: "",
      isOptional: false,
      materialAudioLink: "",
      materialIndex: "",
      materialLink: "",
      materialName: "",
    },
    validate: {
      courseCode: isNotEmpty("Required"),
      courseWeek: isNotEmpty("Required"),
      duration: isNotEmpty("Required"),
      materialIndex: isNotEmpty("Required"),
      materialName: isNotEmpty("Required"),
    },
  });

  async function handleSubmit({ duration, ...otherFields }) {
    const [durationHours, durationMinutes] = duration.split(":").map(Number);

    await fetch("/api/materials", {
      body: JSON.stringify({
        ...otherFields,
        durationMinutes: durationHours * 60 + durationMinutes,
      }),
      headers: { "Content-Type": "application/json" },
      method: "POST",
    });

    form.reset();
    onClose();
  }

  return (
    <Modal
      onClose={onClose}
      opened={isOpened}
      styles={{ content: createBorder() }}
      title="Add material"
    >
      <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <Autocomplete
            data={courseCodes}
            label="Course code"
            leftSection={<BooksIcon aria-hidden />}
            required
            {...form.getInputProps("courseCode")}
          />
          <Group align="flex-start" grow>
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
          <Button
            leftSection={<CheckIcon aria-hidden size="1.25em" weight="bold" />}
            type="submit"
            variant="outline"
          >
            Save
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
