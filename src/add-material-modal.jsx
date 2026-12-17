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
      courseCode: isNotEmpty("required"),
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
            data={courseCodes}
            label="course code"
            required
            {...form.getInputProps("courseCode")}
          />
          <Group align="flex-start" grow>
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
          </Group>
          <TextInput
            label="material name"
            required
            {...form.getInputProps("materialName")}
          />
          <Group align="flex-start">
            <TimePicker
              flex={1}
              hoursInputLabel="hours"
              label="material duration"
              minutesInputLabel="minutes"
              required
              type="duration"
              {...form.getInputProps("duration")}
            />
            <Checkbox
              label="optional"
              mt="xl"
              variant="outline"
              {...form.getInputProps("isOptional", { type: "checkbox" })}
            />
          </Group>
          <TextInput
            label="material link"
            {...form.getInputProps("materialLink")}
          />
          <TextInput
            label="material audio link"
            {...form.getInputProps("materialAudioLink")}
          />
          <Button type="submit" variant="outline">
            save
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
