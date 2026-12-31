import axios from "axios";
import type { Item, toolsType } from "../agent/types";

const url = process.env.URL;
const model = process.env.MODEL;
const key = process.env.API_KEY;


export const callModel = async (input: Item[], tools : toolsType[]) => { 
    if (!url || !model || !key) throw new Error("Missing URL, MODEL or API_KEY in .env");
    else
    {
        try
        {
        const revisid_tools = tools.map((item)=>item.definition);
        const response = await axios.post(
            url, 
            { model: model, input, tools : revisid_tools },
            { headers : { Authorization : `Bearer ${key}`}}
        )
        return response.data.output;
        }
        catch(error :any)
        {
            const reason = JSON.stringify(error.response?.data) ?? error.message;
            throw new Error(`${error.response?.status}: ${reason}`);
        }
    }
}