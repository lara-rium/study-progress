import {
  ActionIcon,
  Group,
  Paper,
  Progress,
  Text,
  Tooltip,
} from "@mantine/core";
import {
  AsteriskIcon,
  HeadphonesIcon,
  LinkSimpleIcon,
  MinusIcon,
  PencilSimpleIcon,
  PlusIcon,
} from "@phosphor-icons/react";

import formatMinutes from "./format-minutes.js";

// Renders a single study material row with its progress border, duration stepper, and external links.
// Extracted from App so src/app.jsx stays under ESLint's max-lines limit.
// Receives material (row from D1), onEdit (opens the modal prefilled for this material), and onUpdateDoneMinutes (callback to persist delta minutes).
export default function MaterialCard({
  material,
  onEdit,
  onUpdateDoneMinutes,
}) {
  return (
    <Progress.Root h="auto" p="1px 1px 3px">
      <Progress.Section
        aria-hidden
        inset={0}
        pos="absolute"
        value={(material.doneMinutes / material.durationMinutes) * 100}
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
            {material.courseCode} {material.courseWeek}.{material.materialIndex}
          </Text>
          <Group gap="xs">
            <Text>{material.materialName}</Text>
            {!material.isOptional && (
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
                  aria-label={`Subtract 5 minutes from ${material.materialName}`}
                  disabled={material.doneMinutes <= 0}
                  miw="auto"
                  onClick={() => onUpdateDoneMinutes(material, -5)}
                  pl={6}
                  pr={2}
                  variant="outline"
                  w="auto"
                >
                  <MinusIcon aria-hidden />
                </ActionIcon>
              </Tooltip.Floating>
              <ActionIcon.GroupSection px={5} size="md" variant="outline">
                <Text ff="monospace" size="sm">
                  {formatMinutes(material.doneMinutes)} of{" "}
                  {formatMinutes(material.durationMinutes)}
                </Text>
              </ActionIcon.GroupSection>
              <Tooltip.Floating label="+5 minutes">
                <ActionIcon
                  aria-label={`Add 5 minutes to ${material.materialName}`}
                  disabled={material.doneMinutes >= material.durationMinutes}
                  miw="auto"
                  onClick={() => onUpdateDoneMinutes(material, 5)}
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
              aria-label={`Edit ${material.materialName}`}
              onClick={() => onEdit(material)}
              radius="xl"
              variant="outline"
            >
              <PencilSimpleIcon aria-hidden />
            </ActionIcon>
            <ActionIcon
              aria-label={`Listen to ${material.materialName}`}
              radius="xl"
              variant="outline"
              {...createLinkProperties(material.materialAudioLink)}
            >
              <HeadphonesIcon aria-hidden />
            </ActionIcon>
            <ActionIcon
              aria-label={`Open ${material.materialName}`}
              radius="xl"
              variant="outline"
              {...createLinkProperties(material.materialLink)}
            >
              <LinkSimpleIcon aria-hidden />
            </ActionIcon>
          </Group>
        </Group>
      </Paper>
    </Progress.Root>
  );
}

// Builds anchor props when a URL exists, or disables the ActionIcon when empty.
function createLinkProperties(link) {
  return link
    ? { component: "a", href: link, rel: "noreferrer", target: "_blank" }
    : { disabled: true };
}
