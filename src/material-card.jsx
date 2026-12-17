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
  PlusIcon,
} from "@phosphor-icons/react";

import formatMinutes from "./format-minutes.js";

// Renders a single study material row with its progress border, duration stepper, and external links.
// Extracted from App so src/app.jsx stays under ESLint's max-lines limit.
// Receives material (row from D1) and onUpdateDoneMinutes (callback to persist delta minutes).
export default function MaterialCard({ material, onUpdateDoneMinutes }) {
  return (
    <Progress.Root h="auto" p="1px 1px 3px">
      <Progress.Section
        aria-hidden
        inset={0}
        pos="absolute"
        value={(material.done_minutes / material.duration_minutes) * 100}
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
                  {formatMinutes(material.done_minutes)} of{" "}
                  {formatMinutes(material.duration_minutes)}
                </Text>
              </ActionIcon.GroupSection>
              <Tooltip.Floating label="+5 minutes">
                <ActionIcon
                  aria-label={`Add 5 minutes to ${material.material_name}`}
                  disabled={material.done_minutes >= material.duration_minutes}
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
              aria-label={`Listen to ${material.material_name}`}
              radius="xl"
              variant="outline"
              {...createLinkProperties(material.material_audio_link)}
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
  );
}

// Builds anchor props when a URL exists, or disables the ActionIcon when empty.
function createLinkProperties(link) {
  return link
    ? { component: "a", href: link, rel: "noreferrer", target: "_blank" }
    : { disabled: true };
}
