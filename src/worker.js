export default {
  async fetch(request, environment) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/materials" && request.method === "GET") {
      const { results } = await environment.DATABASE.prepare(
        "select * from materials order by course_name collate nocase, course_week, material_index, material_name collate nocase",
      ).all();

      return Response.json(results);
    }

    if (pathname === "/api/materials" && request.method === "POST") {
      const material = await request.json();

      await environment.DATABASE.prepare(
        "insert into materials (course_name, course_week, done_minutes, duration_minutes, is_listenable, is_optional, material_index, material_link, material_name) values (?, ?, 0, ?, ?, ?, ?, ?, ?)",
      )
        .bind(
          material.courseName,
          material.courseWeek,
          material.durationMinutes,
          Number(material.isListenable),
          Number(material.isOptional),
          material.materialIndex,
          material.materialLink || null,
          material.materialName,
        )
        .run();

      return new Response(null, { status: 201 });
    }

    return new Response(null, { status: 404 });
  },
};
