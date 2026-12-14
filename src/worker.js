export default {
  async fetch(request, environment) {
    const { pathname } = new URL(request.url);

    if (request.method === "GET" && pathname === "/api/materials") {
      const { results } = await environment.DATABASE.prepare(
        "select * from materials",
      ).all();

      return Response.json(results);
    }

    return new Response("", { status: 404 });
  },
};
