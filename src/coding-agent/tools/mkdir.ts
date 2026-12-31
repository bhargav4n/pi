import { safePath } from ".";
import { mkdir } from "fs/promises";
import type { toolsType } from "../../agent/types";

export const mkdirTool: toolsType = {
  definition: {
    type: "function",
    name: "mkdir",
    description: "Create an empty folder",
    parameters: { type: "object", properties: { path: { type: "string" } }, required: ["path"] },
  },
  run: async ({ path }: { path: string }) => {
    await mkdir(safePath(path), { recursive: true });
    return `Created folder ${path}`;
  },
};