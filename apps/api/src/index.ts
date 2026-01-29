import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { prettyJSON } from "hono/pretty-json";

import { organizationsRoutes } from "./routes/organizations";
import { peopleRoutes } from "./routes/people";
import { familiesRoutes } from "./routes/families";
import { groupsRoutes } from "./routes/groups";

const app = new Hono();

// Middleware
app.use("*", logger());
app.use("*", prettyJSON());
app.use(
  "*",
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);

// Health check
app.get("/", (c) => {
  return c.json({
    status: "ok",
    service: "foss-church-api",
    timestamp: new Date().toISOString(),
  });
});

// API routes
const api = new Hono();
api.route("/organizations", organizationsRoutes);
api.route("/people", peopleRoutes);
api.route("/families", familiesRoutes);
api.route("/groups", groupsRoutes);

app.route("/api", api);

// 404 handler
app.notFound((c) => {
  return c.json({ error: "Not found" }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error("Server error:", err);
  return c.json({ error: "Internal server error" }, 500);
});

const port = parseInt(process.env.API_PORT || "3001", 10);

console.log(`Starting API server on port ${port}`);

serve({
  fetch: app.fetch,
  port,
});
