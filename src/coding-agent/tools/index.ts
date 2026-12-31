import { readTool } from "./read";
import { writeTool } from "./write";
import { mkdirTool } from "./mkdir";
import { replaceTool } from "./replace";
import { relative, resolve, sep } from "node:path";
import type { toolsType } from "../../agent/types";

export const tools : toolsType[] = [readTool, writeTool, mkdirTool, replaceTool];

export const safePath = (input: string) => { 
    const root = import.meta.dir;
    const workspacepath = resolve(root, "../../../workspace");
    const inputedpath = resolve(workspacepath, input);
    const rel = relative(workspacepath,inputedpath);

    // check if the path goes outside the workspace : 
    if(rel===".." || rel.startsWith(`..${sep}`))
        throw new Error(`Path outside workspace`);

    return inputedpath;
}