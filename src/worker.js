import { betterAuth } from "better-auth";
import { and, eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/d1";
import {
  customType,
  integer,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";
import { Hono } from "hono";

const nullableText = customType({
  dataType: () => "text",
  toDriver: (value) => (value === "" ? null : value),
});

const materialsTable = sqliteTable("materials", {
  courseCode: text().notNull(),
  courseWeek: integer().notNull(),
  doneMinutes: integer().notNull(),
  durationMinutes: integer().notNull(),
  identifier: integer().primaryKey({ autoIncrement: true }),
  isOptional: integer({ mode: "boolean" }).notNull(),
  materialAudioLink: nullableText(),
  materialIndex: integer().notNull(),
  materialLink: nullableText(),
  materialName: text().notNull(),
  userIdentifier: text(),
});

const worker = new Hono();

worker.all("/api/auth/*", (context) =>
  createAuthentication(context.env).handler(context.req.raw),
);

worker.use("/api/materials/*", prepareMaterialsContext);
worker.get("/api/materials", getMaterials);
worker.post("/api/materials", createMaterial);
worker.patch("/api/materials/:identifier", updateMaterial);
worker.delete("/api/materials/:identifier", deleteMaterial);

export default worker;

function createAuthentication(environment) {
  return betterAuth({
    baseURL: environment.BETTER_AUTH_URL,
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

async function createMaterial(context) {
  const material = await context.req.json();

  await context
    .get("database")
    .insert(materialsTable)
    .values({
      ...material,
      doneMinutes: 0,
      userIdentifier: context.get("userIdentifier"),
    });

  return context.body(null, 201);
}

async function deleteMaterial(context) {
  await context
    .get("database")
    .delete(materialsTable)
    .where(matchMaterial(context));

  return context.body(null, 204);
}

async function getMaterials(context) {
  const results = await context
    .get("database")
    .select()
    .from(materialsTable)
    .where(eq(materialsTable.userIdentifier, context.get("userIdentifier")))
    .orderBy(
      sql`${materialsTable.courseCode} collate nocase`,
      materialsTable.courseWeek,
      materialsTable.materialIndex,
      sql`${materialsTable.materialName} collate nocase`,
    );

  return context.json(results);
}

function matchMaterial(context) {
  const identifier = Number(context.req.param("identifier"));
  const userIdentifier = context.get("userIdentifier");

  return and(
    eq(materialsTable.identifier, identifier),
    eq(materialsTable.userIdentifier, userIdentifier),
  );
}

async function prepareMaterialsContext(context, next) {
  const session = await createAuthentication(context.env).api.getSession({
    headers: context.req.raw.headers,
  });

  if (!session) {
    return context.body(null, 401);
  }

  context.set(
    "database",
    drizzle(context.env.DATABASE, { casing: "snake_case" }),
  );
  context.set("userIdentifier", session.user.id);

  return next();
}

async function updateMaterial(context) {
  const changes = await context.req.json();

  delete changes.identifier;
  delete changes.userIdentifier;

  await context
    .get("database")
    .update(materialsTable)
    .set({
      ...changes,
      ...("durationMinutes" in changes && {
        doneMinutes: sql`min(${materialsTable.doneMinutes}, ${changes.durationMinutes})`,
      }),
    })
    .where(matchMaterial(context));

  return context.body(null, 204);
}
