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
import { ClockIcon } from "@phosphor-icons/react";

import { createBorder } from "./theme.js";

export default function AddMaterialModal({ courseNames, isOpened, onClose }) {
  const form = useForm({
    initialValues: {
      courseName: "",
      courseWeek: "",
      duration: "",
      isListenable: false,
      isOptional: false,
      materialIndex: "",
      materialLink: "",
      materialName: "",
    },
    validate: {
      courseName: isNotEmpty("required"),
      courseWeek: isNotEmpty("required"),
      duration: isNotEmpty("required"),
      materialIndex: isNotEmpty("required"),
      materialName: isNotEmpty("required"),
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
      title="add material"
    >
      <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <Autocomplete
            data={courseNames}
            label="course name"
            required
            {...form.getInputProps("courseName")}
          />
          <NumberInput
            allowDecimal={false}
            allowNegative={false}
            label="course week"
            required
            {...form.getInputProps("courseWeek")}
          />
          <NumberInput
            allowDecimal={false}
            allowNegative={false}
            label="material index"
            required
            {...form.getInputProps("materialIndex")}
          />
          <TextInput
            label="material name"
            required
            {...form.getInputProps("materialName")}
          />
          <TextInput
            label="material link"
            {...form.getInputProps("materialLink")}
          />
          <Group>
            <TimePicker
              flex={1}
              hoursInputLabel="hours"
              leftSection={<ClockIcon aria-hidden />}
              minutesInputLabel="minutes"
              type="duration"
              {...form.getInputProps("duration")}
            />
            <Checkbox
              label="listenable"
              variant="outline"
              {...form.getInputProps("isListenable", { type: "checkbox" })}
            />
            <Checkbox
              label="optional"
              variant="outline"
              {...form.getInputProps("isOptional", { type: "checkbox" })}
            />
          </Group>
          <Button type="submit" variant="outline">
            save
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
