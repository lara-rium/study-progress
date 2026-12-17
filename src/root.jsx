import App from "./app.jsx";
import authenticationClient from "./authentication-client.js";
import LandingPage from "./landing-page.jsx";

// Kept in its own module so React Fast Refresh can reload it cleanly (lint: react-refresh/only-export-components).
// eslint-disable-next-line sonarjs/function-name
export default function Root() {
  const { data: session, isPending } = authenticationClient.useSession();

  if (isPending) {
    return null;
  }

  return session ? <App /> : <LandingPage />;
}
