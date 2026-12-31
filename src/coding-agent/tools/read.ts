import { safePath } from ".";
import type { toolsType } from "../../agent/types";

export const readTool : toolsType = {
    definition : {
        type : "function",
        name : "read",
        description : "Read the contents of the File",
        parameters : { 
            type : "object", 
            properties : { path : { type : "string" }}, 
            required : ["path"]
        }
    },
    run : async ({path} : {path : string})=>{
        try 
        {
            const file = Bun.file(safePath(path));
            // check if the file exists or not
            // if the file doesn't exist -> Bun.file().text() will throw an error
            if(!await(file.exists()))
                return `Error : file not found : ${path}`
            return await file.text();            
        }
        catch(error)
        {
            return String(error)
        }
    }
}