import {
  Button,
  Checkbox,
  Group,
  Modal,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { isNotEmpty, useForm } from "@mantine/form";

export default function AddMaterialModal({ isOpened, onClose }) {
  const form = useForm({
    initialValues: {
      courseName: "",
      courseWeek: "",
      durationHours: 0,
      durationMinutes: 0,
      isListenable: false,
      isOptional: false,
      materialIndex: "",
      materialLink: "",
      materialName: "",
    },
    validate: {
      courseName: isNotEmpty("required"),
      courseWeek: isNotEmpty("required"),
      durationHours: isNotEmpty("required"),
      durationMinutes: isNotEmpty("required"),
      materialIndex: isNotEmpty("required"),
      materialName: isNotEmpty("required"),
    },
  });

  async function handleSubmit({
    durationHours,
    durationMinutes,
    ...otherFields
  }) {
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
    <Modal onClose={onClose} opened={isOpened} title="add material">
      <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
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
          <Group grow>
            <NumberInput
              allowDecimal={false}
              allowNegative={false}
              label="hours"
              required
              {...form.getInputProps("durationHours")}
            />
            <NumberInput
              allowDecimal={false}
              allowNegative={false}
              label="minutes"
              max={59}
              min={0}
              required
              {...form.getInputProps("durationMinutes")}
            />
          </Group>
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
          <Button type="submit">save</Button>
        </Stack>
      </form>
    </Modal>
  );
}
