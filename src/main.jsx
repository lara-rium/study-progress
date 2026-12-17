import "@fontsource-variable/cabin";
import "@fontsource-variable/cascadia-mono";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import { ModalsProvider } from "@mantine/modals";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Root from "./root.jsx";
import theme, { createBorder } from "./theme.js";

createRoot(document.querySelector("#root")).render(
  <StrictMode>
    <MantineProvider forceColorScheme="light" theme={theme}>
      <ModalsProvider modalProps={{ styles: { content: createBorder() } }}>
        <Root />
      </ModalsProvider>
    </MantineProvider>
  </StrictMode>,
);
