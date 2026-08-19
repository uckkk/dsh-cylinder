import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "圆柱计算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cylinder",
    description: "圆柱体积与表面积。",
    parameters: {"r":{"type":"number","required":true,"description":"r"},"h":{"type":"number","required":true,"description":"h"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { volume: Math.round(Math.PI * a.r ** 2 * a.h * 1e4) / 1e4, surface: Math.round(2 * Math.PI * a.r * (a.r + a.h) * 1e4) / 1e4 } }))(args),
  }));
}

export { apply, inject, name };
