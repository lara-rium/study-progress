import App from "./app.jsx";
import authenticationClient from "./authentication-client.js";
import LandingPage from "./landing-page.jsx";

// eslint-disable-next-line sonarjs/function-name
export default function Root() {
  const { data: session, isPending } = authenticationClient.useSession();

  if (isPending) {
    return null;
  }

  return session ? <App /> : <LandingPage />;
}
