// Types : 

// 1. Messages -> 
    // Request user can send : 
    type userMessages = { role : "user", content : string };
    type function_toolcall = { type : "function_call_output", call_id : string, output : string};

    // Response models can send : 
    type modelMessage = { type : "message", role : "assistant", content : { type : string, text : string}[]};
    type toolcall = { type : "function_call", call_id : string, arguements : string, name : string};
    type reasoning = { type : "reasoning"}

    export type Item = userMessages | function_toolcall | modelMessage | toolcall | reasoning ;


// 2. Tools -> 
export type readType = { 
    definition : {
        type : "function",
        name : string,
        description : string,
        parameters : object
    },
    run : ({path} : { path : string }) => Promise<string>;
}

export type writeType = { 
    definition : {
        type : "function",
        name : string,
        description : string,
        parameters : object
    },
    run : ({path , contents} : { path : string, contents : string }) => Promise<string>;
}

export type editTool = { 
    definition : {
        type : "function",
        name : string,
        description : string,
        parameters : object
    },
    run : ({path , oldText, newText, replaceAll} : { path : string, oldText : string, newText : string, replaceAll : boolean}) => Promise<string>;
}

export type toolsType = readType | writeType | editTool;