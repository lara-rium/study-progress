import "@mantine/core/styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Application from "./application.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Application />
  </StrictMode>,
);
