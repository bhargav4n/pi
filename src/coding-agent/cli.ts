// ai : talks to the model
// agent : runs the loop and types
// coding-agent : makes it a coding agent, tool definitions

import { runAgent } from "../agent/loop";
import type { Item } from "../agent/types";
import { tools } from "./tools";

const messages : Item[] = [];

while(true)
{
    const question = prompt("You :");
    if(!question || question === "exit") break;
    messages.push({role : "user", content : question});
    await runAgent(messages, tools);
}  