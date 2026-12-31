import { resolveDocumentURI } from "typescript/proto";
import { callModel } from "../ai/client"
import type { Item, toolsType } from "./types";

export const runAgent = async ( messages : Item[], tools : toolsType[])=>{
    while(true)
    {
        const output = await callModel(messages, tools);
        messages.push(...output);

        const calls = output.filter((item : any)=>item.type==="function_call")

        // response has tool calls :
        for(const call of calls)
        {
            const argument = JSON.parse(call.arguments);
            const Fn = tools.find((item : any) => item.definition.name===call.name);
            let result = "Unknown Tool";
            if(Fn)
                result = await Fn.run(argument);
            // use try and catch : send error in reult if tool is Unknown
            messages.push({ type : "function_call_output", call_id : call.call_id, output : result});
        }

        // response has no tool calls : 
        if(calls.length===0)
        {
            const final_message = output.find((item : any)=> item.type==="message");
            const reply = final_message.content[0].text;

            // Added just to keep the terminal clean
            const clean = reply.trim().replace(/\n\s*\n/g, "\n");
            
            console.log(`\nAgent : ${clean}\n`);
            return
        }
    }   
}