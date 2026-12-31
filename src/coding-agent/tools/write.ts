import { safePath } from ".";
import type { toolsType } from "../../agent/types";

export const writeTool : toolsType = {
    definition : {
        type : "function",
        name : "write",
        description : "Write to the file",
        parameters : {
            type : "object",
            properties : { 
                path : { type : "string"},
                contents : { type : "string"}
            },
            required : ["path", "string"]
        }
    },
    run : async ({path, contents} : { path : string, contents : string}) =>{
        try
        {
            await Bun.write(safePath(path), contents);
            return `Wrote to &{path}`
        }
        catch(error)
        {
            return String(error);
        }
    }
}