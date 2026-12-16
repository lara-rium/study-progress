export default {
  fetch(request, environment) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/materials" && request.method === "GET") {
      return getMaterials(environment);
    }

    if (pathname === "/api/materials" && request.method === "POST") {
      return createMaterial(request, environment);
    }

    if (pathname.startsWith("/api/materials/") && request.method === "PATCH") {
      const identifier = Number(pathname.split("/").at(-1));

      return updateMaterial(request, environment, identifier);
    }

    return new Response(null, { status: 404 });
  },
};

async function createMaterial(request, environment) {
  const material = await request.json();

  await environment.DATABASE.prepare(
    "insert into materials (course_name, course_week, done_minutes, duration_minutes, is_optional, material_audio_link, material_index, material_link, material_name) values (?, ?, 0, ?, ?, ?, ?, ?, ?)",
  )
    .bind(
      material.courseName,
      material.courseWeek,
      material.durationMinutes,
      Number(material.isOptional),
      material.materialAudioLink || null,
      material.materialIndex,
      material.materialLink || null,
      material.materialName,
    )
    .run();

  return new Response(null, { status: 201 });
}

async function getMaterials(environment) {
  const { results } = await environment.DATABASE.prepare(
    "select * from materials order by course_name collate nocase, course_week, material_index, material_name collate nocase",
  ).all();

  return Response.json(results);
}

async function updateMaterial(request, environment, identifier) {
  const { doneMinutes } = await request.json();

  await environment.DATABASE.prepare(
    "update materials set done_minutes = ? where identifier = ?",
  )
    .bind(doneMinutes, identifier)
    .run();

  return new Response(null, { status: 204 });
}
