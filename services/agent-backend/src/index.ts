import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { chatRoute } from "./routes/chat.js";
import { healthRoute } from "./routes/health.js";
import { env } from "./env.js";
import type { AppEnv } from "./types.js";

const app = new Hono<AppEnv>();

app.use("*", cors({ origin: env.CORS_ORIGIN }));
app.route("/", healthRoute);
app.route("/", chatRoute);

serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`agent-backend listening on http://localhost:${info.port}`);
});
