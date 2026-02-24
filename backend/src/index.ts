import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";

import { tokenize } from "./lexer";
import { parse } from "./parser";
import { generate } from "./generator";
import { analyze } from "./semantic";

const app = new Hono();

app.use("*", cors());

app.get("/", (c) => {
  return c.text("Compiler Backend Running 🚀");
});

app.post("/compile", async (c) => {
  try {
    const body = await c.req.json();
    const input: string = body?.input || "";

    if (!input.trim()) {
      return c.json(
        {
          success: false,
          error: "Input is empty",
        },
        400
      );
    }

    const tokens = tokenize(input);
    const ast = parse(tokens);
    const astJSON = ast.toJSON();

    const semantic = analyze(astJSON);
    const code = generate(astJSON);
    console.log("SEMANTIC:", semantic);

    return c.json({
      success: true,
      tokens,
      ast: astJSON,
      semantic,
      code,
    });
  } catch (err: any) {
    return c.json({
      success: false,
      error: err?.message || "Compiler Error",
    });
  }
});

serve({
  fetch: app.fetch,
  port: 4000,
});

console.log("🚀 Backend running on http://localhost:4000");