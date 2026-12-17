import { Button, Card, Center, Stack, Text, Title } from "@mantine/core";
import { GoogleLogoIcon } from "@phosphor-icons/react";

import authenticationClient from "./authentication-client.js";
import { createBorder } from "./theme.js";

export default function LandingPage() {
  return (
    <Center mih="100dvh">
      <Card padding="xl" style={createBorder()}>
        <Stack align="center" ta="center">
          <Title>Study Progress</Title>
          <Text>Track remaining time for your study materials.</Text>
          <Button
            leftSection={
              <GoogleLogoIcon aria-hidden size="1.25em" weight="bold" />
            }
            onClick={() =>
              authenticationClient.signIn.social({ provider: "google" })
            }
            variant="outline"
          >
            Sign in with Google
          </Button>
        </Stack>
      </Card>
    </Center>
  );
}
