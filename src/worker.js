import { betterAuth } from "better-auth";

export default {
  async fetch(request, environment) {
    const { pathname } = new URL(request.url);

    if (pathname.startsWith("/api/auth/")) {
      return createAuthentication(environment).handler(request);
    }

    const session = await createAuthentication(environment).api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return new Response(null, { status: 401 });
    }

    return handleMaterialsRequest(request, environment, {
      pathname,
      userIdentifier: session.user.id,
    });
  },
};

function createAuthentication(environment) {
  return betterAuth({
    database: environment.DATABASE,
    secret: environment.BETTER_AUTH_SECRET,
    socialProviders: {
      google: {
        clientId: environment.GOOGLE_CLIENT_ID,
        clientSecret: environment.GOOGLE_CLIENT_SECRET,
      },
    },
  });
}

async function createMaterial(request, environment, userIdentifier) {
  const material = await request.json();

  await environment.DATABASE.prepare(
    "insert into materials (course_code, course_week, done_minutes, duration_minutes, is_optional, material_audio_link, material_index, material_link, material_name, user_identifier) values (?, ?, 0, ?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(
      material.courseCode,
      material.courseWeek,
      material.durationMinutes,
      Number(material.isOptional),
      material.materialAudioLink || null,
      material.materialIndex,
      material.materialLink || null,
      material.materialName,
      userIdentifier,
    )
    .run();

  return new Response(null, { status: 201 });
}

async function getMaterials(environment, userIdentifier) {
  const { results } = await environment.DATABASE.prepare(
    "select * from materials where user_identifier = ? order by course_code collate nocase, course_week, material_index, material_name collate nocase",
  )
    .bind(userIdentifier)
    .all();

  return Response.json(results);
}

// Routes authenticated /api/materials requests so fetch stays under ESLint's max-statements limit.
// Receives the request, Worker environment, and an object with pathname and userIdentifier (kept to 3 params for max-params).
function handleMaterialsRequest(
  request,
  environment,
  { pathname, userIdentifier },
) {
  if (pathname === "/api/materials" && request.method === "GET") {
    return getMaterials(environment, userIdentifier);
  }

  if (pathname === "/api/materials" && request.method === "POST") {
    return createMaterial(request, environment, userIdentifier);
  }

  if (pathname.startsWith("/api/materials/") && request.method === "PATCH") {
    const identifier = Number(pathname.split("/").at(-1));

    return updateMaterial(request, environment, { identifier, userIdentifier });
  }

  return new Response(null, { status: 404 });
}

async function updateMaterial(
  request,
  environment,
  { identifier, userIdentifier },
) {
  const { doneMinutes } = await request.json();

  await environment.DATABASE.prepare(
    "update materials set done_minutes = ? where identifier = ? and user_identifier = ?",
  )
    .bind(doneMinutes, identifier, userIdentifier)
    .run();

  return new Response(null, { status: 204 });
}
