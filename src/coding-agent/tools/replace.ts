import { safePath } from ".";
import type { toolsType } from "../../agent/types";

export const replaceTool : toolsType = {
    definition : 
    {
        type : "function",
        name : "edit",
        description: "Replace exact text in a file. Read the file first. oldText must be copied exactly from the file, without line numbers. It must match only once, so include surrounding text if needed. Set replaceAll to true only to change every match; it also matches inside longer words (city matches electricity). If that is a risk, make separate edits instead.",
        parameters : 
        {
            type : "object",
            properties : { 
                path : { type : "string"},
                oldText : { type : "string"},
                newText : { type : "string"}
            },
            required : ["path", "oldText", "newText"]
        }
    },
    run : async ({path, oldText, newText, replaceAll=false } : { path : string, oldText : string, newText : string, replaceAll : boolean}) => {
        try
        {
            const fullPath = safePath(path);
            const content = await Bun.file(fullPath).text();
            const oldText_count = content.split(oldText).length - 1;

            // No text matching :
            if(oldText_count===0) throw new Error("Error: text not found");
            // count > 1 and replaceAll set to false : 
            if(oldText_count>1 && !replaceAll) throw new Error(`Error: found ${oldText_count} matches. Add more text or set replaceAll to true`);

            // write the replaced context : 
            await Bun.write(fullPath, content.replaceAll(oldText, ()=> newText));
            return `Changed ${oldText_count} match(es) in ${path}`;
        }
        catch(error)
        {
            return String(error);
        }
    }
}